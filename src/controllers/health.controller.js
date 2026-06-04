function home(req, res) {
  res.json({
    message: "API Back-End con Express funcionando correctamente"
  });
}

function healthCheck(req, res) {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
}

module.exports = {
  home,
  healthCheck
};