const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Backend funcionando 🚀");
});


app.get("/usuarios", (req, res) => {
  res.json([]);
});


app.post("/usuarios", (req, res) => {
  const { nome, email } = req.body;

  console.log("Recebido:", nome, email);

  res.json({
    message: "Cadastro simulado com sucesso",
  });
});


app.listen(3001, () => {
  console.log("Servidor rodando em http://localhost:3001");
});