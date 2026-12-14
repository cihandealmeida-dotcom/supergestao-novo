const express = require('express');
const Funcionario = require('../models/Funcionario');
const { entrar, so } = require('../middleware/auth');

const router = express.Router();
router.use(entrar, so('administrador', 'gerente'));

router.get('/', async (req, res) => {
    const lista = await Funcionario.findAll({ order: [['nome', 'ASC']] });
    res.json(lista);
});

router.post('/', async (req, res) => {
    const { nome, cargo, telefone } = req.body || {};
    const dados = {
        nome: String(nome || '').trim(),
        cargo: String(cargo || '').trim() || null,
        telefone: String(telefone || '').trim() || null,
    };
    if (!dados.nome) {
        return res.status(400).json({ erro: 'Escreve o nome do funcionário.' });
    }
    try {
        await Funcionario.create(dados);
        res.json({ ok: true });
    } catch (erro) {
        console.log(erro.message);
        res.status(500).json({ erro: 'Erro no servidor.'});
    }
});

module.exports = router;