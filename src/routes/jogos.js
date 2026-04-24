const express = require('express');
const router = express.Router();
const db = require('../database');
const { route } = require('./produtoras');

// cadastrar
router.post('/', (req, res)=> {
    const {titulo, preco, idProdutora } = req.body;
    const sql = `INSERT INTO jogos (titulo, preco, idProdutora) VALUES (?, ?, ?)`; 

    db.run(sql, [titulo, preco, idProdutora], function(err) {
        if (err) return res.status(400).json({error: err.message});
        res.status(201).json({id: this.LastID, message: "Jogo cadastado com suscesso!"});
    });
});

//listagemp por nome
router.get('/busca/:titulo', (req, res) => {
    const titulo = '%$(req.params.titulo)%';
    db.all("SELECT * FROM jogos WHERE titulo LIKE ?", [titulo], (err, rows) => {
        if (err) return res.status(500).json({error: err.message});
        res.json(rows);
    });
});

//Atualizar preço
router.put ('/id', (req, res) => {
    const { titulo, preco, idProdutora} = req.body;
    const sql = 'UPDATE jogos set titulo=?, preco=?, idProdutora=? WHERE id=?';

    db.run(sql, [titulo, preco, idProdutora], function(err){
        if (err) return res.status(400).json({error: err.message});
        res.json({message: "Preço atualuzado com sucesso"});
    });
});

