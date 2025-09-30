// CRUD básico com Node.js, Express e SQLite
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const app = express();
const port = 3000;

app.use(express.json());

// Inicializa o banco de dados SQLite
defineDb();

function defineDb() {
  const db = new sqlite3.Database("database.db");
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS itens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      descricao TEXT
    )`);
  });
  db.close();
}

// CREATE
app.post("/itens", (req, res) => {
  const { nome, descricao } = req.body;
  const db = new sqlite3.Database("database.db");
  db.run(
    "INSERT INTO itens (nome, descricao) VALUES (?, ?)",
    [nome, descricao],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, nome, descricao });
    }
  );
  db.close();
});

// READ
app.get("/itens", (req, res) => {
  const db = new sqlite3.Database("database.db");
  db.all("SELECT * FROM itens", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
  db.close();
});

// UPDATE
app.put("/itens/:id", (req, res) => {
  const { id } = req.params;
  const { nome, descricao } = req.body;
  const db = new sqlite3.Database("database.db");
  db.run(
    "UPDATE itens SET nome = ?, descricao = ? WHERE id = ?",
    [nome, descricao, id],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      if (this.changes === 0)
        return res.status(404).json({ error: "Item não encontrado" });
      res.json({ id, nome, descricao });
    }
  );
  db.close();
});

// DELETE
app.delete("/itens/:id", (req, res) => {
  const { id } = req.params;
  const db = new sqlite3.Database("database.db");
  db.run("DELETE FROM itens WHERE id = ?", [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    if (this.changes === 0)
      return res.status(404).json({ error: "Item não encontrado" });
    res.json({ message: "Item removido com sucesso" });
  });
  db.close();
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
