const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config");

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Token no enviado."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    req.user = jwt.verify(token, jwtSecret);
    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Token invalido o expirado."
    });
  }
};

module.exports = authenticateToken;
