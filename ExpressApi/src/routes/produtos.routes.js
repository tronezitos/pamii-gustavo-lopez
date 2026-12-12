const express = require('express');
const router = express.Router();
const connection = require('../config/database');

function validarProduto(body) {
    const nome = typeof body.nome_produto === 'string' ? body.nome_produto.trim() : '';
    const preco = Number(body.preco_produto);
    const estoque = Number(body.estoque_produto);
    if (!nome || nome.length > 100) return 'O nome deve ter entre 1 e 100 caracteres.';
    if (!Number.isFinite(preco) || preco < 0) return 'O preço deve ser um número maior ou igual a zero.';
    if (!Number.isInteger(estoque) || estoque < 0) return 'O estoque deve ser um número inteiro maior ou igual a zero.';
    return null;
}

router.get('/', async (_req, res) => {
    try {
        const [produtos] = await connection.query('SELECT * FROM produtos');
        res.status(200).json(produtos);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar produtos', erro: error.message });
    }
});

router.post('/', async (req, res) => {
    const erro = validarProduto(req.body);
    if (erro) return res.status(400).json({ mensagem: erro });
    try {
        const { nome_produto, preco_produto, estoque_produto } = req.body;
        const [resultado] = await connection.query(
            'INSERT INTO produtos (nome_produto, preco_produto, estoque_produto) VALUES (?, ?, ?)',
            [nome_produto.trim(), Number(preco_produto), Number(estoque_produto)]
        );
        res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!', id_produto: resultado.insertId });
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao cadastrar produto', erro: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const [produtos] = await connection.query('SELECT * FROM produtos WHERE id_produto = ?', [req.params.id]);
        if (!produtos.length) return res.status(404).json({ mensagem: 'Produto não encontrado!' });
        res.status(200).json(produtos[0]);
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao buscar produto', erro: error.message });
    }
});

router.put('/:id', async (req, res) => {
    const erro = validarProduto(req.body);
    if (erro) return res.status(400).json({ mensagem: erro });
    try {
        const { nome_produto, preco_produto, estoque_produto } = req.body;
        const [resultado] = await connection.query(
            'UPDATE produtos SET nome_produto = ?, preco_produto = ?, estoque_produto = ? WHERE id_produto = ?',
            [nome_produto.trim(), Number(preco_produto), Number(estoque_produto), req.params.id]
        );
        if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Produto não encontrado!' });
        res.status(200).json({ mensagem: 'Produto atualizado com sucesso!' });
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao atualizar produto', erro: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const [resultado] = await connection.query('DELETE FROM produtos WHERE id_produto = ?', [req.params.id]);
        if (!resultado.affectedRows) return res.status(404).json({ mensagem: 'Produto não encontrado!' });
        res.status(200).json({ mensagem: 'Produto excluído com sucesso!' });
    } catch (error) {
        res.status(500).json({ mensagem: 'Erro ao deletar produto', erro: error.message });
    }
});

module.exports = router;
