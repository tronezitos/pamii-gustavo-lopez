
const express = require('express');
const router = express.Router();

const connection = require('../config/database');

//PUXAR LISTA PRODUTOS
router.get('/', async (req, res) => {
    try {
        const [produtos] = await connection.query(
            'select * from produtos'
        );

        res.status(200).json(produtos);

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar produtos',
            erro: error.message
        });
    }
});

//CADASTRAR PRODUTO
router.post('/', async (req, res) => {
    try {
        const { nome_produto, preco_produto, estoque_produto } = req.body;

        const sql = `
            insert into produtos
            (nome_produto, preco_produto, estoque_produto)
            values (?, ?, ?)
        `;

        const [resultado] = await connection.query(sql, [
            nome_produto,
            preco_produto,
            estoque_produto
        ]);

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            id_produto: resultado.insertId
        });

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar produto',
            erro: error.message
        });
    }
});

 // PUXAR PRODUTO PELO ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [produto] = await connection.query(
            'select * from produtos where id_produto = ?',
            [id]
        );

        if (produto.length === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado!'
            });
        }

        res.status(200).json(produto[0]);

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao buscar produto',
            erro: error.message
        });
    }
});

 // ATUALIZAR PRODUTO
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const { nome_produto, preco_produto, estoque_produto } = req.body;

        const sql = `
            update produtos
            set nome_produto = ?,
                preco_produto = ?,
                estoque_produto = ?
            where id_produto = ?
        `;

        const [resultado] = await connection.query(sql, [
            nome_produto,
            preco_produto,
            estoque_produto,
            id
        ]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado!'
            });
        }

        res.status(200).json({
            mensagem: 'Produto atualizado com sucesso!'
        });

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar produto',
            erro: error.message
        });
    }
});

//DELETAR PRODUTO

router.delete('/:id', async (req, res) =>  {
    try {
        const { id } = req.params;

        const [produto] = await connection.query(
            'delete from produtos where id_produto = ?',
            [ id ]
        );

        if (produto.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Produto não encontrado!'
            });
        }

        res.status(200).json({
            mensagem: 'Produto excluído com sucesso!'
        });

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao deletar produto',
            erro: error.message
        });
    }

})

module.exports = router;
