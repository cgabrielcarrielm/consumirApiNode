const bcrypt = require("bcryptjs");
const { findUserByEmail } = require("../data/users");
const generateToken = require("../utils/generateToken");

const login = async (req, res, next) => {
  try {
    const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body.password === "string" ? req.body.password : "";

    if (!email || !password) {
      return res.status(400).json({
        message: "Email y password son obligatorios."
      });
    }

    const user = findUserByEmail(email);

    if (!user) {
      return res.status(404).json({
        message: "El usuario no existe."
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "La contrasena es incorrecta."
      });
    }

    const token = generateToken(user);

    return res.status(200).json({
      message: "Inicio de sesion exitoso.",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  login
};
