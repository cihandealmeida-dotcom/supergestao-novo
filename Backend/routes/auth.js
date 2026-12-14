const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Utilizador = require('../models/Utilizador');
const { entrar } = require('../middleware/auth');

const router = express.Router();

router.post('/login', async (req, res) => {
    const { email, senha } = req.body || {};
    if (!email || !senha) {
        return res.status(400).json({ erro: 'Falta o email ou a senha.' });
    }

    const u = await Utilizador.findOne({ where: { email: String(email).toLowerCase() } });
    if (!u || !(await bcrypt.compare(String(senha), u.senha))) {
        return res.status(401).json({ erro: 'Email ou senha errados.' });
    }

    const dados = { id: u.id, perfil: u.perfil };
    const token = jwt.sign(dados, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token, nome: u.nome, perfil: u.perfil });
});

router.get('/eu', entrar, (req, res) => {
    res.json(req.utilizador);
})

module.exports = router;