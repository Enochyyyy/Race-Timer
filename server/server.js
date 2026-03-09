import express from "express";
import sqlite3 from "sqlite3";
import { open } from "sqlite";
import routes from "./routes.js";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.static("public"));
app.use(routes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
