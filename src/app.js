const express = require("express");
const morgan = require("morgan");

const indexRoutes = require("./routes/index.routes");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/", indexRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;

