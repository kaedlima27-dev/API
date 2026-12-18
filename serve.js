const express = require("express")
const { MongoClient, ObjectId } = require("mongodb")
const dotenv = require("dotenv")
dotenv.config()

const app = express()
const client = new MongoClient(process.env.DATABASE_URL)
const collection = client.db("pessoa").collection("crud")

app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// READ - lista todos
app.get("/", async (req, res) => {
  try {
    const pessoas = await collection.find().toArray()
    res.render("index", { pessoas })
  } catch (erro) {
    res.status(500).send("Erro ao buscar dados")
  }
})

// CREATE
app.post("/criar", async (req, res) => {
  try {
    const { nome, email } = req.body
    if (!nome || !email) return res.status(400).send("Nome e email são obrigatórios")
    await collection.insertOne({ nome, email })
    res.redirect("/")
  } catch (erro) {
    res.status(500).send("Erro ao criar")
  }
})

// formulário de edição
app.get("/editar/:id", async (req, res) => {
  try {
    const pessoa = await collection.findOne({ _id: new ObjectId(req.params.id) })
    if (!pessoa) return res.status(404).send("Registro não encontrado")
    res.render("editar", { pessoa })
  } catch (erro) {
    res.status(400).send("ID inválido")
  }
})

// UPDATE
app.post("/editar/:id", async (req, res) => {
  try {
    const { nome, email } = req.body
    await collection.updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { nome, email } }
    )
    res.redirect("/")
  } catch (erro) {
    res.status(500).send("Erro ao atualizar")
  }
})

// DELETE
app.post("/deletar/:id", async (req, res) => {
  try {
    await collection.deleteOne({ _id: new ObjectId(req.params.id) })
    res.redirect("/")
  } catch (erro) {
    res.status(500).send("Erro ao deletar")
  }
})

// conecta no banco e só depois liga o servidor
client.connect()
  .then(() => {
    console.log("Conectado ao MongoDB")
    app.listen(3000, () => console.log("Servidor rodando na porta 3000"))
  })
  .catch((erro) => console.error("Erro ao conectar no banco:", erro))