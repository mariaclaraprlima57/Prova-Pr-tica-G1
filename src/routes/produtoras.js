const express = require('express');
const router = express.Router();
const db = require('../database');

// cadastrar produtora
router.post('/', (req, res) => {
    const {nome, cnpj, website} = req.body;
    const sql = `INSERT INTO produtoras (nome, cnpj, website) VALUES (?, ?, ?)`;

    db.run(sql, {nome, cnpj, website}, function(err) {
            if (err) return res.status(400).json({error: "Erro ao cadastrar: Cnpj já cadastrado"});
            res.status(201).json({id: this.lastID, message: "Produtora cadastrada com sucesso!"});
        });
    });

    //listagem por CNPJ
    router.get('/cpf', (req, res) => {
        const sql = "SELECT * FROM produtoras WHERE cnpj = ?";
        db.get(sql, [req.params.cpf], (err, row) => {
            if (err) return res.status (500).json({error: err.message});
            if (!row) return res.status(404).json({message: "Produtora não encontrada"});
            res.json(row);
        });
    });

module.exports = router;
