require('dotenv').config();
const axios = require('axios');
const { google } = require('googleapis');
const fs = require('fs');
const path = require('path');

// OAuth2 Authentication
if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
  console.warn('WARNING: GOOGLE_CLIENT_ID or GOOGLE_CLIENT_SECRET is missing in .env. Google Drive upload might fail once the token expires.');
}

const oauth2Client = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  'https://developers.google.com/oauthplayground' // Default for tokens from playground
);

oauth2Client.setCredentials({
  refresh_token: process.env.GOOGLE_REFRESH_TOKEN,
  access_token: process.env.GOOGLE_ACCESS_TOKEN,
});

const drive = google.drive({ version: 'v3', auth: oauth2Client });

const extractGoogleDriveFileId = (url) => {
  if (!url || typeof url !== 'string') return null;
  let parsed;
  try {
    parsed = new URL(url.trim());
  } catch {
    return null;
  }

  const hostname = parsed.hostname.toLowerCase();
  if (hostname !== 'drive.google.com' && hostname !== 'docs.google.com') {
    return null;
  }

  if (parsed.pathname.includes('/folders/')) {
    return null;
  }

  const filePathMatch = parsed.pathname.match(
    /\/(?:file|videos)\/d\/([a-zA-Z0-9_-]{10,})/
  );
  if (filePathMatch) {
    return filePathMatch[1];
  }

  if (
    parsed.pathname === '/open' ||
    parsed.pathname === '/uc' ||
    parsed.pathname.startsWith('/file/')
  ) {
    const idParam = parsed.searchParams.get('id');
    if (idParam && /^[a-zA-Z0-9_-]{10,}$/.test(idParam)) {
      return idParam;
    }
  }

  return null;
};

const isGoogleVidsUrl = (url) => {
  try {
    const parsed = new URL(url.trim());
    return (
      parsed.hostname.toLowerCase() === 'docs.google.com' &&
      /\/videos\/d\/[a-zA-Z0-9_-]{10,}/.test(parsed.pathname)
    );
  } catch {
    return false;
  }
};

/**
 * Validates a Google Drive or Google Vids video link, checks video type and sharing permissions,
 * and ensures "anyone" reader access is enabled when manageable by the configured account.
 */
const validateGoogleDriveVideo = async (url) => {
  const fileId = extractGoogleDriveFileId(url);
  if (!fileId) {
    const error = new Error(
      'Invalid Google Drive link. Please paste a valid Google Drive or Google Vids video URL.'
    );
    error.statusCode = 400;
    throw error;
  }

  const isVids = isGoogleVidsUrl(url);
  const embedPath = isVids
    ? `https://docs.google.com/videos/d/${fileId}/play`
    : `https://drive.google.com/file/d/${fileId}/preview`;

  let metadata = {
    fileId,
    originalName: null,
    size: null,
    mimeType: null,
    duration: 0,
    embedPath,
  };

  // Try Drive API first to verify video MIME type, extract duration/size, and enable public access if owned
  try {
    const fileRes = await drive.files.get({
      fileId,
      fields: 'id, name, mimeType, size, permissions, capabilities, videoMediaMetadata',
      supportsAllDrives: true,
    });

    const file = fileRes.data;
    if (file.mimeType === 'application/vnd.google-apps.folder') {
      const err = new Error(
        'Google Drive folder links are not supported. Please paste a video file link.'
      );
      err.statusCode = 400;
      throw err;
    }

    const isSupportedVideoMime =
      !file.mimeType ||
      file.mimeType.startsWith('video/') ||
      file.mimeType === 'application/vnd.google-apps.vid';

    if (!isSupportedVideoMime) {
      const err = new Error(
        'The provided Google Drive link is not a video file.'
      );
      err.statusCode = 400;
      throw err;
    }

    const hasAnyoneReader = Array.isArray(file.permissions)
      ? file.permissions.some((p) => p.type === 'anyone')
      : false;

    if (!hasAnyoneReader && file.capabilities?.canShare) {
      await drive.permissions.create({
        fileId,
        requestBody: {
          role: 'reader',
          type: 'anyone',
        },
        supportsAllDrives: true,
      });
    }

    const isVidsMime = file.mimeType === 'application/vnd.google-apps.vid';
    metadata = {
      fileId,
      originalName: file.name || null,
      size: file.size ? Number(file.size) : null,
      mimeType: file.mimeType || null,
      duration: file.videoMediaMetadata?.durationMillis
        ? Math.round(Number(file.videoMediaMetadata.durationMillis) / 1000)
        : 0,
      embedPath:
        isVids || isVidsMime
          ? `https://docs.google.com/videos/d/${fileId}/play`
          : `https://drive.google.com/file/d/${fileId}/preview`,
    };
  } catch (apiError) {
    if (apiError.statusCode) {
      throw apiError;
    }
    // File may belong to another Drive account or OAuth token may be unavailable;
    // fall through to unauthenticated preview check to verify actual viewer accessibility.
  }

  // Verify unauthenticated preview/play accessibility so authorized LMS users can play it in-app
  try {
    const previewRes = await axios.get(metadata.embedPath, {
      maxRedirects: 0,
      validateStatus: () => true,
      timeout: 10000,
    });

    if (previewRes.status === 404) {
      const err = new Error(
        'Google Drive video not found. Please verify the link and try again.'
      );
      err.statusCode = 400;
      throw err;
    }

    if (previewRes.status === 401 || previewRes.status === 403) {
      const err = new Error(
        "This Google Drive video is restricted. Please set sharing permissions to 'Anyone with the link' (Viewer) and try again."
      );
      err.statusCode = 400;
      throw err;
    }

    if (previewRes.status >= 300 && previewRes.status < 400) {
      const location = previewRes.headers?.location || '';
      if (location.includes('accounts.google.com')) {
        const err = new Error(
          "This Google Drive video is restricted. Please set sharing permissions to 'Anyone with the link' (Viewer) and try again."
        );
        err.statusCode = 400;
        throw err;
      }
    }

    if (previewRes.status === 200 && typeof previewRes.data === 'string') {
      const body = previewRes.data;
      if (
        body.includes('You need access') ||
        body.includes('Request access') ||
        body.includes('accounts.google.com/ServiceLogin')
      ) {
        const err = new Error(
          "This Google Drive video is restricted. Please set sharing permissions to 'Anyone with the link' (Viewer) and try again."
        );
        err.statusCode = 400;
        throw err;
      }

      if (body.includes('Sorry, the file you have requested does not exist')) {
        const err = new Error(
          'Google Drive video not found. Please verify the link and try again.'
        );
        err.statusCode = 400;
        throw err;
      }

      if (body.includes('This file type cannot be previewed')) {
        const err = new Error(
          'This Google Drive file cannot be previewed as a video.'
        );
        err.statusCode = 400;
        throw err;
      }
    }
  } catch (networkError) {
    if (networkError.statusCode) {
      throw networkError;
    }
    const err = new Error(
      "Unable to verify Google Drive video permissions. Please ensure the link is valid and set to 'Anyone with the link' (Viewer)."
    );
    err.statusCode = 400;
    throw err;
  }

  return metadata;
};

/**
 * Uploads a file to Google Drive
 * @param {string} filePath - Local path to the file to upload
 * @param {string} fileName - Name to give the file on Drive
 * @param {string} folderId - ID of the folder to upload to (optional)
 * @param {string} mimeType - The MIME type of the file (optional, defaults to video/mp4)
 * @returns {Promise<Object>} - Details of the uploaded file
 */
const uploadFileToDrive = async (filePath, fileName, folderId = null, mimeType = 'video/mp4') => {
  try {
    const uploadFolderId = folderId || process.env.GOOGLE_DRIVE_FOLDER_ID;

    console.log('DEBUG: Testing access for Folder ID:', uploadFolderId);

    // 1. Verify access to the folder first
    try {
      const folderCheck = await drive.files.get({
        fileId: uploadFolderId,
        fields: 'id, name, mimeType',
        supportsAllDrives: true,
      });
      console.log('DEBUG: Folder verified successfully:', folderCheck.data.name);
    } catch (checkError) {
      console.error('DEBUG: Access check failed for folderID:', uploadFolderId);
      if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
        throw new Error('Google Drive access expired. You MUST add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to your .env file to allow automatic refresh.');
      }
      throw new Error(`Your Google account cannot see the folder. Make sure your account has permission to view Folder ID: ${uploadFolderId}`);
    }

    const fileMetadata = {
      name: fileName,
      parents: [uploadFolderId],
      copyRequiresWriterPermission: true, // Prevents viewers from downloading/printing/copying
      writersCanShare: false, // Prevents editors from resharing the file
    };

    const media = {
      mimeType: mimeType,
      body: fs.createReadStream(filePath),
    };

    const response = await drive.files.create({
      resource: fileMetadata,
      media: media,
      fields: 'id, webViewLink, webContentLink',
      supportsAllDrives: true,
    });

    console.log('DEBUG: File uploaded successfully ID:', response.data.id);

    // Make the file public
    await drive.permissions.create({
      fileId: response.data.id,
      requestBody: {
        role: 'reader',
        type: 'anyone',
      },
      supportsAllDrives: true,
    });

    return {
      fileId: response.data.id,
      webViewLink: response.data.webViewLink,
      webContentLink: response.data.webContentLink,
    };
  } catch (error) {
    if (error.response) {
      console.error('DEBUG: Google API Error Details:', error.response.data);
    }
    console.error('Error uploading to Google Drive:', error);
    throw error;
  }
};

module.exports = {
  uploadFileToDrive,
  extractGoogleDriveFileId,
  validateGoogleDriveVideo,
};
