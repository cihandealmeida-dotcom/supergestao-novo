const express = require('express');
const router = express.Router();

const sequelize = require('../database');
const Produto = require('../models/Produto');
const MovimentoStock = require('../models/MovimentoStock');

function erro(status, mensagem) {
    const e = new Error(mensagem);
    e.status = status;
    return e;
}

function responderErro(res, e) {
    if (e.status) {
        return res.status(e.status).json({ erro: e.message });
    }
    console.error(e);
    return res.status(500).json({ erro: 'Erro no servidor' });
}

router.get('/movimentos', async (req, res) => {
    try {
        const movimentos = await MovimentoStock.findAll({
            order: [['id', 'DESC']],
        });
        res.json(movimentos);
    } catch (e) {
        responderErro(res, e);
    }
});

router.post('/movimentos', async (req, res) => {
    try {
        const produtoId = Number(req.body.produtoId);
        const quantidade = Number(req.body.quantidade);
        const { tipo, motivo } = req.body;
        
        if (!Number.isInteger(produto) || produto <= 0) {
            throw erro(400, 'Escolhe um produto');
        }
        if (!['entrada', 'saida'].includes(tipo)) {
            throw erro(400, 'O tipo deve ser entrada ou saida');
        }
        if (!Number.isInteger(quantidade) || quantidade <= 0) {
            throw erro(400, 'A quantidade dever ser um número inteiro maior que 0');
        }
        await sequelize.transaction(async (t) => {
            const produto = await Produto.findByPk(produtoId, {
            transaction: t,
            lock: t.LOCK.UPDATE,
        });
        if (!produto) {
            throw erro(404, 'Produto não encontrado');
        }

        const stockAtual = Number(produto.stock) || 0; 
        const novoStock= tipo === 'entrada'
            ? stockAtual + quantidade
            : stockAtual - quantidade; 

        if (novoStock < 0) {
            throw erro(400, `stock insuficiente. Disponível: ${stockAtual}`);
        }

        await produto.update({ stock: novoStock }, { transaction: t });
        await MovimentoStock.create({ produtoId, tipo, quantidade, motivo: motivo || null },
        { transaction: t }
        );
    });

    res.json({ ok: true });
} catch (e) {
    responderErro(res, e);
}
});

module.exports = router;