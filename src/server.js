const app = require("./app");
const env = require("./config/env");

app.listen(env.port, () => {
  console.log(`Servidor ejecutándose en http://localhost:${env.port}`);
});