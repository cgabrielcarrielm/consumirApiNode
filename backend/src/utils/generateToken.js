const jwt = require("jsonwebtoken");
const { jwtSecret, jwtExpiresIn } = require("../config");

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name
    },
    jwtSecret,
    { expiresIn: jwtExpiresIn }
  );
};

module.exports = generateToken;
