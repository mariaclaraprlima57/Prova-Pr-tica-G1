const express = require('express');
const router = express.Router();
const db = require('../database');


//cadastro de um user
router.post('/', (req, res) =>{
    const {nome, cpf, email } = req.body;
    const sql = `INSERT INTO usuarios (nome, cpf, telefone, email) VALUES (?, ?, ?, ?)`;

    db.run(sql, {nome, cpf, teleone, email}, function(err) {
        if (err) return res.status(400).json({error: "Erro ao cadastrar: CPF ou email já cadastrado"});
        res.status(201).json({id: this.lastID, message: "Usuário cadastrado com sucesso!"});
    });
});

// listagem por cpf
router.get('/cpf', (req, res) => {
    const sql = "SELECT * FROM usuarios WHERE cpf = ?";
    db.get(sql, [req.params.cpf], (err, row) => {
        if (err) return res.status (500).json({error: err.message});
        if (!row) return res.status(404).json({message: "Usuário não encontrado"});
        res.json(row);
    });
});

// apagar user
router.delete('/:id', (req, res) => {
    db.run("DELETE FROM usuarios WHERE id = ?", req.params.id, function(err){
        if (err) return res.status(400).json({message: "Usuário removido com sucesso"});
    });
});

module.exports = router;

