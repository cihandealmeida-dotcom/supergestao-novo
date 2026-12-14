const express = require('./express');
const Cliente = require('../models/Cliente');
const { entrar, so } = require('..middleware/auth');

const router = express.Router();
router.use(entrar, so ('administrador', 'gerente', 'caixa'));

router.get('/', async (req, res) => {
    const lista = await Cliente.findAll({ order: [['nome', 'ASC']] });
    res.json(lista);
});

router.post('/', async (req, res) => {
    const { nome, telefone, nif } = req.body || {};
    const dados = {
        nome: String(nome || '').trim(),
        telefone: String(telefone || '').trim() || null,
        nif: String(nif || '').trim() || null,
    };
    if (!dados.nome) {
        return res.status(400).json({ erro: 'Escreveo nome do cliente.' });
    }
    try { 
        await Cliente.create(dados);
        res.json({ ok: true });
    } catch (erro) {
        if (erro.name.includes('Unique')) {
            return res.status(400).json({ erro: 'Esse NIF já existe.' });
        }
        console.log(erro.message);
        res.status(500).json({ erro: 'Erro no servidor.' });
    }
});

module.exports = router;