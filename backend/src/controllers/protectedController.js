const getProtectedData = (req, res) => {
  return res.status(200).json({
    message: "Token valido. Acceso autorizado al endpoint protegido.",
    user: req.user,
    data: {
      resource: "Informacion privada de la API",
      generatedAt: new Date().toISOString()
    }
  });
};

module.exports = {
  getProtectedData
};
