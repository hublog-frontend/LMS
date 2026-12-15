const jwt = require("jsonwebtoken");
const pool = require("../config/config");

const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Extract Bearer token

  if (!token) {
    return res.status(403).json({ message: "No token provided" });
  }

  // Verify the token
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Unauthorized! Invalid token" });
    }

    // If token is valid, store user info in the request and move to the next middleware
    req.user = decoded;
    next();
  });
};

const verifyAdmin = async (req, res, next) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      return res
        .status(403)
        .json({ message: "Forbidden: Admin access required" });
    }

    const [rows] = await pool.query(
      `SELECT r.role_name
       FROM users AS u
       INNER JOIN role AS r ON u.role_id = r.role_id AND r.is_active = 1
       WHERE u.id = ? AND u.is_active = 1`,
      [userId],
    );

    if (rows.length === 0 || rows[0].role_name !== "Admin") {
      return res
        .status(403)
        .json({ message: "Forbidden: Admin access required" });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: "Error verifying admin access",
      details: error.message,
    });
  }
};

module.exports = {
  verifyToken,
  verifyAdmin,
};
