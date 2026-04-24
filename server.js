/** MLDTech*/

const express = require('express');
const db = require('./src/database');

const rotasJogos = require('./src/routes/jogos');
const rotasUsuarios = require('./src/routes/usuarios');
const rotasProdutoras = require('./src/routes/produtoras');

const app = express();
const PORT= 3000;

app.use (express.json());

app.use('/jogos', rotasJogos);
app.use('/produtoras', rotasProdutoras);
app.use('/usuarios', rotasUsuarios);


app.get('/', (req, res) => {
    res.json({
        mensagem: "MLDTech",
        status: "Online"
    });
});

app.listen(PORT, () => {
    console.log(`-------`);
    console.log(`rodando em http://localhost:${PORT}`);
    console.log(`BANCO CONECTADO`);
    console.log(`-------`);

});