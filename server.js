const express = require("express");
const app = express();
const hostname = "127.0.0.1";
const port = process.env.PORT || 3000;
const cookieParser = require("cookie-parser");

app.get("/", (req, res) => {
	res.send({ message: "Hello" });
});

const routes = require('./routes');

app.use("/api", routes);

app.listen(port, hostname, () => {
  console.log(`Serveur démarré sur http://${hostname}:${port}`);

  require('dotenv').config();


app.use(express.json());
app.use("/api", routes);
app.use(cookieParser());
app.use(express.json());
});