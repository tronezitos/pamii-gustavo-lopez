require('dotenv').config();

const express = require('express');
const connection = require('./config/database');
const produtosRoutes = require ('./routes/produtos.routes')

const app = express();
const port = 3000;

app.use(express.json());
app.use('/produtos', produtosRoutes);

app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de produtos funcionando!'
    });
});

async function iniciarServidor() {
    try {
        await connection.query('SELECT 1');

        console.log('MySQL conectado com sucesso!');

        app.listen(port, () => {
            console.log(`Servidor rodando em http://localhost:${port}`);
        });

    } catch (error) {
        console.error('Erro ao conectar com o MySQL:', error.message);
    }
}

iniciarServidor();
