function errorHandler(err, req, res, next) {
  console.error(err);

  res.status(500).json({
    error: true,
    message: "Error interno del servidor"
  });
}

module.exports = errorHandler;