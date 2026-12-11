const express = require('express');
const Categoria = require('../models/Categoria');
const { entrar, so } = require('../middleware/auth');

const router = express.Router();
router.use(entrar, so('administrador', 'gerente', 'stock'));

router.get('/', async(req, res) => {
    const lista = await Categoria.findAll({ order: [['nome', 'ASC']] });
    res.json(lista);
});

router.post('/', async (req, res) => {
    const nome = String((req.body || {}).nome || '').trim();
    if (!nome) {
        return res.status(400).json({ erro: 'Escreve o nome da categoria,' });
    }
    try {
        await Categoria.create({ nome });
        res.json({ ok: true });
    } catch (erro) {
        if (erro.name.includes('Unique')) {
            return res.status(400).json({ erro: 'Essa categoria já existe.' });
        }
        res.status(500).json({ erro: 'Erro no servidor.' });
    }
});

module.exports = router; 