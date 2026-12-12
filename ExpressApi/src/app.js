require('dotenv').config();
const express = require('express');
const connection = require('./config/database');
const produtosRoutes = require('./routes/produtos.routes');

const app = express();
const port = Number(process.env.PORT || 3000);

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type,Accept');
    if (req.method === 'OPTIONS') return res.sendStatus(204);
    next();
});
app.use(express.json());
app.use('/produtos', produtosRoutes);
app.get('/', (req, res) => res.json({ mensagem: 'API de produtos funcionando!' }));

async function iniciarServidor() {
    try {
        await connection.query('SELECT 1');
        console.log('MySQL conectado com sucesso!');
        app.listen(port, '0.0.0.0', () => {
            console.log('Servidor rodando na porta ' + port);
        });
    } catch (error) {
        console.error('Erro ao conectar com o MySQL:', error.message);
        process.exitCode = 1;
    }
}
iniciarServidor();
