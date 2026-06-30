const express = require("express");
const cors = require("cors");
const { clientUrl } = require("./config");
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors({ origin: clientUrl }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({ message: "API funcionando correctamente." });
});

app.use(authRoutes);
app.use(protectedRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
