const sqlite3 = require('sqlite3').verbose();
const path = require('path');


const dbPath = path.resolve(__dirname, '../database.db');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Erro ao conectar ao SQLite', err.message);
    
    }
    else { 
        console.log('Conectando ao banco');
    }
});

db.serialize(() =>{
    db.run(`CREATE TABLE IF NOT EXISTS jogos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        titulo TEXT NOT NULL,
        preco INTEGER NOT NULL,
        FOREIGN KEY (idProdutora) REFERENCES produtoras (id) )`);

    db.run(`CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cpf TEXT UNIQUE NOT NULL,
        telefone TEXT NOT NULL,
        email TEXT NOT NULL)`);

    db.run(`CREATE TABLE IF NOT EXISTS produtoras(
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        nome TEXT NOT NULL,
        cnpj TEXT UNIQUE NOT NULL,
        website TEXT NOT NULL )`);
});

module.exports = db;
