const express = require('express');
const Produto = require('../models/Produto');
const Categoria = require('../models/Categoria');
const { entrar, so } = require('../middleware/auth');

const router = express.Router();
router.use(entrar, so('administrador', 'gerente', 'stock'));

router.get('/', async (req, res) => {
    const lista = await Produto.findAll({
        include: [{ model: Categoria, as: 'categoria', attributes: ['nome'] }],
        order: [['nome', 'ASC']],
    });
    res.json(lista);
});

router.post('/', async (req, res ) => {
    const { nome, codigo, preco, categoriaId } = req.body || {};
    const dados = {
        nome: String(nome || '').trim(),
        codigo: String(codigo || '').trim() || null,
        preco: Number(preco),
        categoriaId: Number(categoriaId),
    };
    if(!dados.nome || !(dados.preco >= 0 )) {
        return res.status(400).json({ erro: 'Escreve o nome e um preço válido.' });
    }
    if (!Number.isInteger(dados.categoriaId) || !(await Categoria.findByPk(dados.categoriaId))) {
        return res.status(400).json({ erro: 'Escolhe uma categoria.' });
    }
    try { 
        await Produto.create(dados);
        res.json({ ok: true });
    } catch (erro) {
        if (erro.name.includes('Unique')) {
            return res.status(400).json({ erro: 'Esee código já existe,' });
        }
        console.log(erro.message);
        res.status(500).json({ erro: 'Erro no servidor.' });
    }
});

module.exports = router;