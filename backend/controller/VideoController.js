const VideoModel = require("../model/VideoModel");
const { validateGoogleDriveVideo } = require("../config/googleDrive");
const fs = require("fs/promises");
const path = require("path");

class VideoController {
  static async uploadContent(request, response) {
    const { module_id, content_type, title, content_url } = request.body;

    try {
      if (!module_id || !content_type) {
        return response.status(400).send({
          message: "Missing required fields (module_id, content_type)",
        });
      }

      let contentData;

      switch (content_type) {
        case "google_drive": {
          if (!content_url) {
            return response
              .status(400)
              .send({ message: "Google Drive URL is required" });
          }

          const driveMeta = await validateGoogleDriveVideo(content_url);

          contentData = {
            type: "google_drive",
            fileName: driveMeta.fileId,
            originalname: driveMeta.originalName,
            size: driveMeta.size,
            duration: driveMeta.duration,
            mimetype: driveMeta.mimeType,
            path:
              driveMeta.embedPath ||
              `https://drive.google.com/file/d/${driveMeta.fileId}/preview`,
          };
          break;
        }

        case "youtube":
          if (!content_url) {
            return response
              .status(400)
              .send({ message: "YouTube URL is required" });
          }

          contentData = {
            type: "youtube",
            fileName: null,
            originalname: null,
            size: null,
            mimetype: null,
            path: content_url,
          };
          break;

        default:
          return response.status(400).send({
            message:
              "Invalid content type. Only Google Drive and YouTube links are supported.",
          });
      }

      const contentId = await VideoModel.createContent(
        module_id,
        title,
        contentData,
      );

      return response.status(201).send({
        message: "Content uploaded successfully",
        data: {
          contentId,
          type: content_type,
          path: contentData.path,
        },
      });
    } catch (error) {
      console.error(error);
      const status = error.statusCode || 500;
      return response.status(status).send({
        message:
          status === 400 ? error.message : "Failed to upload content",
        details: error.message,
      });
    }
  }

  static async deleteContent(request, response) {
    const { filename, id } = request.query;
    try {
      if (filename) {
        const filePath = path.join(
          __dirname,
          `../uploads/course-videos/${filename}`,
        );
        try {
          await fs.unlink(filePath);
        } catch (err) {
          if (err.code !== "ENOENT") {
            throw err;
          }
        }
      }
      const result = await VideoModel.deleteContent(id);
      response.status(200).send({
        message: "Content has been deleted",
      });
    } catch (error) {
      response.status(500).send({
        message: "Error deleting content",
        details: error.message,
      });
    }
  }

  static async updateVideoTitle(request, response) {
    const { id, title } = request.body;
    try {
      const result = await VideoModel.updateVideoTitle(id, title);
      return response.status(200).send({
        message: "Video title updated successfully",
        data: result,
      });
    } catch (error) {
      return response.status(500).send({
        message: "Error updating video title",
        details: error.message,
      });
    }
  }

  static async getCourseVideos(request, response) {
    const { course_id, module_id, user_id } = request.query;
    try {
      const videos = await VideoModel.getVideosByCourse(
        course_id,
        module_id,
        user_id,
      );

      return response.status(200).send({
        message: "Videos fetched successfully",
        videos,
      });
    } catch (error) {
      return response.status(500).send({
        message: "Failed to fetch videos",
        details: error.message,
      });
    }
  }

  static async setVideoProgress(request, response) {
    const { user_id, video_id, status } = request.body;
    try {
      const result = await VideoModel.setVideoProgress(
        user_id,
        video_id,
        status,
      );

      return response.status(200).send({
        message: "Video progress updated successfully",
        data: result,
      });
    } catch (error) {
      response.status(500).send({
        message: "Error while updating video progress",
        details: error.message,
      });
    }
  }
}

module.exports = VideoController;
