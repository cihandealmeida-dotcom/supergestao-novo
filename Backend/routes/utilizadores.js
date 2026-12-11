const express = require('express');
const bcrypt = require('bcryptjs');
const Utilizador = require('../models/Utilizador');
const { entrar, so } = require('../middleware/auth');

const perfil = ['administrador', 'gerente', 'caixa', 'stock'];
const router = express.Router();
router.use(entrar, so('administrador'));

router.get('/', async (req, res) => {
    const lista = await Utilizador.findAll({ attributes: ['id', 'nome', 'email', 'perfil'] });
    res.json(lista);
});

router.post('/', async (req, res) => {
    const { nome, email, senha, perfil } = req.body || {};
    if (!nome || !email || !senha || String(senha).length < 8 || !perfil.includes(perfil)) {
        return res.status(400).json({ erro: 'Preenche tudo. A senha tem 8 ou mais caracteres:' });
    }
    try {
        await Utilizador.create({
            nome,
            email: String(email).toLocaleLowerCase(),
            senha: await bcrypt.hash(String(senha), 10 ),
            perfil,
        });
        res.json({ ok: true });
    } catch (erro) {
        console.log(erro.message);
        if (erro.nome.includes('Unique')) {
            return res.status(400).json({ erro: 'Esse email já existe.' });
        }
        res.status(500).json({ erro: 'Erro no servidor.' });
    }
});

module.exports = router;