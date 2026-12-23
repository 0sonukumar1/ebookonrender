import express from "express";
import dotenv from "dotenv";
dotenv.config();
const port = process.env.port;
const app = express();
app.use("/api/", (req, res) => {
  res.send(`<h1 style="color:blue">Server is listening.... at port.</h1>`);
});
app.listen(port, () => {
  console.log(`server is listening at port http://localhost:${port}`);
});
