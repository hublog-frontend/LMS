const pool = require("../config/config");

const UserModel = {
  updateExperience: async (
    user_id,
    company_name,
    job_title,
    year_of_experience,
    location,
    start_month,
    start_year,
    end_month,
    end_year,
    is_present,
    responsibility,
    created_date,
    experience_id,
  ) => {
    try {
      let affectedRows = 0;
      const insertQuery = `INSERT INTO experiences(
                                user_id,
                                company_name,
                                job_title,
                                years_of_experience,
                                location,
                                start_month,
                                start_year,
                                end_month,
                                end_year,
                                responsibility,
                                is_present_company,
                                created_date
                            )
                            VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

      const insertValues = [
        user_id,
        company_name,
        job_title,
        year_of_experience,
        location,
        start_month,
        start_year,
        end_month,
        end_year,
        responsibility,
        is_present,
        created_date,
      ];

      const updateQuery = `UPDATE
                                experiences
                            SET
                                company_name = ?,
                                job_title = ?,
                                years_of_experience = ?,
                                location = ?,
                                start_month = ?,
                                start_year = ?,
                                end_month = ?,
                                end_year = ?,
                                responsibility = ?,
                                is_present_company = ?
                            WHERE id = ?`;

      const updateValues = [
        company_name,
        job_title,
        year_of_experience,
        location,
        start_month,
        start_year,
        end_month,
        end_year,
        responsibility,
        is_present,
        experience_id,
      ];

      if (!experience_id) {
        const [insertResult] = await pool.query(insertQuery, insertValues);

        affectedRows += insertResult.affectedRows;
      } else if (experience_id) {
        const [updateResult] = await pool.query(updateQuery, updateValues);

        affectedRows += updateResult.affectedRows;
      }

      return affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  updateEducation: async (
    user_id,
    education,
    register_number,
    passed_year,
    college_name,
    board_name,
    percentage,
    branch,
    backlog,
    year_gap,
    created_date,
    education_id,
    is_pg,
  ) => {
    try {
      let affectedRows = 0;
      const insertQuery = `INSERT INTO educations(
                                user_id,
                                education,
                                register_number,
                                passed_year,
                                college_name,
                                board_name,
                                percentage,
                                branch,
                                backlog,
                                year_gap,
                                is_pg,
                                created_date
                            )
                            VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

      const insertValues = [
        user_id,
        education,
        register_number,
        passed_year,
        college_name,
        board_name,
        percentage,
        branch,
        backlog,
        year_gap,
        is_pg,
        created_date,
      ];

      const updateQuery = `UPDATE
                                educations
                            SET
                                education = ?,
                                register_number = ?,
                                passed_year = ?,
                                college_name = ?,
                                board_name = ?,
                                percentage = ?,
                                branch = ?,
                                backlog = ?,
                                year_gap = ?,
                                is_pg = ?
                            WHERE
                                id = ?`;

      const updateValues = [
        education,
        register_number,
        passed_year,
        college_name,
        board_name,
        percentage,
        branch,
        backlog,
        year_gap,
        is_pg,
        education_id,
      ];

      if (!education_id) {
        const [insertResult] = await pool.query(insertQuery, insertValues);

        affectedRows += insertResult.affectedRows;
      } else if (education_id) {
        const [updateResult] = await pool.query(updateQuery, updateValues);

        affectedRows += updateResult.affectedRows;
      }

      return affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  updateProject: async (
    user_id,
    project_name,
    link,
    description,
    created_date,
    project_id,
  ) => {
    try {
      let affectedRows = 0;
      const insertQuery = `INSERT INTO projects(
                                user_id,
                                project_name,
                                link,
                                description,
                                created_date
                            )
                            VALUES(?, ?, ?, ?, ?)`;

      const insertValues = [
        user_id,
        project_name,
        link,
        description,
        created_date,
      ];

      const updateQuery = `UPDATE
                                projects
                            SET
                                project_name = ?,
                                link = ?,
                                description = ?
                            WHERE
                                id = ?`;

      const updateValues = [project_name, link, description, project_id];

      if (!project_id) {
        const [insertResult] = await pool.query(insertQuery, insertValues);

        affectedRows += insertResult.affectedRows;
      } else if (project_id) {
        const [updateResult] = await pool.query(updateQuery, updateValues);

        affectedRows += updateResult.affectedRows;
      }

      return affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  updateCertificate: async (
    user_id,
    title,
    issuing_organization,
    issued_year,
    description,
    created_date,
    certificate_id,
  ) => {
    try {
      let affectedRows = 0;
      const insertQuery = `INSERT INTO certificates(
                                user_id,
                                title,
                                issuing_organization,
                                issued_year,
                                description,
                                created_date
                            )
                            VALUES(?, ?, ?, ?, ?, ?)`;

      const insertValues = [
        user_id,
        title,
        issuing_organization,
        issued_year,
        description,
        created_date,
      ];

      const updateQuery = `UPDATE
                                certificates
                            SET
                                title = ?,
                                issuing_organization = ?,
                                issued_year = ?,
                                description = ?
                            WHERE
                                id = ?`;

      const updateValues = [
        title,
        issuing_organization,
        issued_year,
        description,
        certificate_id,
      ];

      if (!certificate_id) {
        const [insertResult] = await pool.query(insertQuery, insertValues);

        affectedRows += insertResult.affectedRows;
      } else if (certificate_id) {
        const [updateResult] = await pool.query(updateQuery, updateValues);

        affectedRows += updateResult.affectedRows;
      }

      return affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  updateUser: async (
    user_name,
    email,
    password,
    phone_code,
    phone,
    whatsapp_code,
    whatsapp_number,
    guardian_phone_code,
    guardian_phone,
    gender,
    dob,
    linked_in,
    instagram,
    current_state,
    current_city,
    native_state,
    native_city,
    permanent_address,
    pincode,
    academic_gap,
    enrolled_mode,
    ready_for_relocate,
    github_link,
    portfolio_link,
    portfolio_title,
    summary,
    skills,
    hobbies,
    languages,
    service_agreement,
    placed,
    profile_image,
    resume,
    user_id,
  ) => {
    try {
      const updateQuery = `UPDATE
                                users
                            SET
                                user_name = ?,
                                email = ?,
                                password = ?,
                                phone_code = ?,
                                phone = ?,
                                whatsapp_code = ?,
                                whatsapp_number = ?,
                                guardian_phone_code = ?,
                                guardian_phone = ?,
                                gender = ?,
                                dob = ?,
                                linked_in = ?,
                                instagram = ?,
                                current_state = ?,
                                current_city = ?,
                                native_state = ?,
                                native_city = ?,
                                permanent_address = ?,
                                pincode = ?,
                                academic_gap = ?,
                                enrolled_mode = ?,
                                ready_for_relocate = ?,
                                github_link = ?,
                                portfolio_link = ?,
                                portfolio_title = ?,
                                summary = ?,
                                skills = ?,
                                hobbies = ?,
                                languages = ?,
                                service_agreement = ?,
                                placed = ?,
                                profile_image = ?,
                                resume = ?
                            WHERE
                                id = ?`;

      const values = [
        user_name,
        email,
        password,
        phone_code,
        phone,
        whatsapp_code,
        whatsapp_number,
        guardian_phone_code,
        guardian_phone,
        gender,
        dob,
        linked_in,
        instagram,
        current_state,
        current_city,
        native_state,
        native_city,
        permanent_address,
        pincode,
        academic_gap,
        enrolled_mode,
        ready_for_relocate,
        github_link,
        portfolio_link,
        portfolio_title,
        summary,
        skills,
        hobbies,
        languages,
        service_agreement,
        placed,
        profile_image,
        resume,
        user_id,
      ];

      const [updateResult] = await pool.query(updateQuery, values);

      return updateResult.affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  getUserById: async (user_id) => {
    try {
      const queryParams = [];
      let userQuery = `SELECT
                            id,
                            user_name,
                            email,
                            password,
                            phone_code,
                            phone,
                            whatsapp_code,
                            whatsapp_number,
                            guardian_phone_code,
                            guardian_phone,
                            gender,
                            dob,
                            linked_in,
                            instagram,
                            current_state,
                            current_city,
                            native_state,
                            native_city,
                            permanent_address,
                            pincode,
                            academic_gap,
                            enrolled_mode,
                            ready_for_relocate,
                            github_link,
                            portfolio_link,
                            portfolio_title,
                            summary,
                            skills,
                            hobbies,
                            languages,
                            service_agreement,
                            placed,
                            profile_image,
                            resume,
                            is_active,
                            created_date
                        FROM
                            users
                        WHERE 1 = 1`;

      userQuery += ` AND id = ?`;
      queryParams.push(user_id);

      const [[user]] = await pool.query(userQuery, queryParams);

      const [getExperience] = await pool.query(
        `SELECT
            id,
            user_id,
            company_name,
            job_title,
            years_of_experience,
            location,
            start_month,
            start_year,
            end_month,
            end_year,
            responsibility,
            is_present_company,
            created_date
        FROM
            experiences
        WHERE
            user_id = ?
        ORDER BY id ASC;`,
        [user_id],
      );

      const [getEducation] = await pool.query(
        `SELECT
            id,
            user_id,
            education,
            register_number,
            passed_year,
            college_name,
            board_name,
            percentage,
            branch,
            backlog,
            year_gap,
            is_pg,
            created_date
        FROM
            educations
        WHERE
            user_id = ?
        ORDER BY id ASC;`,
        [user_id],
      );

      const [getProjects] = await pool.query(
        `SELECT
            id,
            user_id,
            project_name,
            link,
            description,
            created_date
        FROM
            projects
        WHERE
            user_id = ?
        ORDER BY id ASC`,
        [user_id],
      );

      const [getCertificates] = await pool.query(
        `SELECT
            id,
            user_id,
            title,
            issuing_organization,
            issued_year,
            description,
            created_date
        FROM
            certificates
        WHERE
            user_id = ?
        ORDER BY id ASC`,
        [user_id],
      );

      return {
        ...user,
        skills: JSON.parse(user.skills),
        hobbies: JSON.parse(user.hobbies),
        languages: JSON.parse(user.languages),
        experience: getExperience,
        education: getEducation,
        projects: getProjects,
        certificates: getCertificates,
      };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  getAllUsers: async (
    search,
    user_name,
    mobile,
    email,
    whatsapp_number,
    page,
    limit,
  ) => {
    try {
      const filterParams = [];
      let filterConditions = "";

      if (search && String(search).trim() !== "") {
        const searchPattern = `%${String(search).trim()}%`;
        filterConditions += ` AND (
          IFNULL(user_name, '') LIKE ?
          OR IFNULL(email, '') LIKE ?
          OR IFNULL(phone, '') LIKE ?
          OR IFNULL(whatsapp_number, '') LIKE ?
          OR CONCAT(IFNULL(phone_code, ''), IFNULL(phone, '')) LIKE ?
          OR CONCAT(IFNULL(phone_code, ''), ' ', IFNULL(phone, '')) LIKE ?
          OR CONCAT(IFNULL(whatsapp_code, ''), IFNULL(whatsapp_number, '')) LIKE ?
          OR CONCAT(IFNULL(whatsapp_code, ''), ' ', IFNULL(whatsapp_number, '')) LIKE ?
        )`;
        filterParams.push(
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern,
          searchPattern,
        );
      }

      if (user_name && String(user_name).trim() !== "") {
        filterConditions += ` AND user_name LIKE ?`;
        filterParams.push(`%${String(user_name).trim()}%`);
      }

      if (mobile && String(mobile).trim() !== "") {
        filterConditions += ` AND phone LIKE ?`;
        filterParams.push(`%${String(mobile).trim()}%`);
      }

      if (email && String(email).trim() !== "") {
        filterConditions += ` AND email LIKE ?`;
        filterParams.push(`%${String(email).trim()}%`);
      }

      if (whatsapp_number && String(whatsapp_number).trim() !== "") {
        filterConditions += ` AND whatsapp_number LIKE ?`;
        filterParams.push(`%${String(whatsapp_number).trim()}%`);
      }

      let getQuery = `SELECT
                        id,
                        user_name,
                        email,
                        password,
                        phone_code,
                        phone,
                        whatsapp_code,
                        whatsapp_number,
                        guardian_phone_code,
                        guardian_phone,
                        gender,
                        dob,
                        is_active,
                        created_date
                    FROM users
                    WHERE 1 = 1${filterConditions}`;

      let totalQuery = `SELECT
                        COUNT(id) AS total
                    FROM users
                    WHERE 1 = 1${filterConditions}`;

      const [totalResult] = await pool.query(totalQuery, filterParams);

      const total = totalResult[0]?.total || 0;
      const pageNumber = parseInt(page, 10) || 1;
      const limitNumber = parseInt(limit, 10) || 10;
      const offset = (pageNumber - 1) * limitNumber;

      getQuery += ` ORDER BY user_name ASC LIMIT ? OFFSET ?`;
      const queryParams = [...filterParams, limitNumber, offset];

      const [users] = await pool.query(getQuery, queryParams);

      return {
        users: users,
        pagination: {
          total: parseInt(total),
          page: pageNumber,
          limit: limitNumber,
          totalPages: Math.ceil(total / limitNumber),
        },
      };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  deleteExperience: async (experience_id) => {
    try {
      const [result] = await pool.query(
        `DELETE FROM experiences WHERE id = ?`,
        [experience_id],
      );

      return result.affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  deleteProject: async (project_id) => {
    try {
      const [result] = await pool.query(`DELETE FROM projects WHERE id = ?`, [
        project_id,
      ]);

      return result.affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  deleteCertificate: async (certificate_id) => {
    try {
      const [result] = await pool.query(
        `DELETE FROM certificates WHERE id = ?`,
        [certificate_id],
      );

      return result.affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  addUser: async (branch_id, user_name, email) => {
    try {
      const [isExists] = await pool.query(
        `SELECT id FROM users WHERE email = ? AND branch_id = ? AND is_active = 1`,
        [email, branch_id],
      );
      if (isExists.length > 0) {
        throw new Error("User already exists");
      }

      const [getRole] = await pool.query(
        `SELECT role_id FROM role WHERE role_name = 'Student' AND is_active = 1`,
      );
      const [result] = await pool.query(
        `INSERT INTO users (branch_id, user_name, email, role_id) VALUES (?, ?, ?, ?)`,
        [branch_id, user_name, email, getRole[0].role_id],
      );

      return result.affectedRows;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  getRegion: async () => {
    try {
      const [result] = await pool.query(
        `SELECT id, name AS region_name FROM region WHERE is_active = 1`,
      );

      return result;
    } catch (error) {
      throw new Error(error.message);
    }
  },

  getBranches: async (region_id) => {
    try {
      let sql;
      const [getRegion] = await pool.query(
        `SELECT id, name FROM region WHERE id = ?`,
        [region_id],
      );
      if (getRegion[0].name === "Hub") {
        sql = `SELECT id, name FROM branches WHERE region_id = ? AND is_active = 1`;
      } else {
        sql = `SELECT id, name FROM branches WHERE is_active = 1 AND region_id = ? AND name <> 'Online' ORDER BY name ASC`;
      }
      const [result] = await pool.query(sql, [region_id]);
      return result;
    } catch (error) {
      throw new Error(error.message);
    }
  },
  getUserProgress: async (user_id) => {
    try {
      // 1. Create video_progress table if not exists (Lazy Migration)
      await pool.query(`
        CREATE TABLE IF NOT EXISTS video_progress (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          video_id INT NOT NULL,
          is_completed TINYINT DEFAULT 1,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UNIQUE KEY (user_id, video_id)
        );
      `);

      // 2. Calculate Assignment Progress: Solved Questions / Total Questions
      const [[{ total_questions }]] = await pool.query(
        `SELECT COUNT(*) AS total_questions 
         FROM assignment_module_questions AS mq
         INNER JOIN assignments AS a ON (SELECT assignment_id FROM assignment_module WHERE id = mq.assignment_module_id) = a.id
         WHERE mq.is_active = 1 AND a.is_active = 1`,
      );

      const [[{ solved_questions }]] = await pool.query(
        `SELECT COUNT(DISTINCT module_question_id) AS solved_questions 
         FROM assignment_results 
         WHERE user_id = ? AND score_obtained > 0`,
        [user_id],
      );

      const assignmentProgress =
        total_questions > 0
          ? Math.round((solved_questions / total_questions) * 100)
          : 0;

      // 3. Calculate Course Progress: Watched Videos / Total Videos
      const [[{ total_videos }]] = await pool.query(
        `SELECT COUNT(*) AS total_videos 
         FROM course_videos 
         WHERE is_deleted = 0`,
      );

      const [[{ watched_videos }]] = await pool.query(
        `SELECT COUNT(*) AS watched_videos 
         FROM video_progress 
         WHERE user_id = ? AND is_completed = 1`,
        [user_id],
      );

      const courseProgress =
        total_videos > 0
          ? Math.round((watched_videos / total_videos) * 100)
          : 0;

      return {
        assignmentProgress,
        courseProgress,
      };
    } catch (error) {
      throw new Error("Error fetching user progress: " + error.message);
    }
  },
};

module.exports = UserModel;
