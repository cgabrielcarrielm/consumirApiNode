const notFound = (req, res) => {
  return res.status(404).json({
    message: "Ruta no encontrada."
  });
};

const errorHandler = (error, req, res, next) => {
  console.error(error);

  return res.status(500).json({
    message: "Error interno del servidor."
  });
};

module.exports = {
  notFound,
  errorHandler
};
