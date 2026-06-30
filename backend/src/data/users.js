const bcrypt = require("bcryptjs");

const users = [
  {
    id: 1,
    name: "Administrador",
    email: "admin@example.com",
    passwordHash: bcrypt.hashSync("123456", 10)
  },
  {
    id: 2,
    name: "Estudiante Demo",
    email: "estudiante@example.com",
    passwordHash: bcrypt.hashSync("password", 10)
  }
];

const findUserByEmail = (email) => {
  return users.find((user) => user.email === email);
};

module.exports = {
  users,
  findUserByEmail
};
