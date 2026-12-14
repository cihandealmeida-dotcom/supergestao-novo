const jwt = require('jsonwebtoken');

function entrar(req, res, next) {
    const cabecalho = req.headers.authorization || '';
    const token = cabecalho.replace('Bearer ', '');
    try {
        req.utilizador = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (erro) {
        res.status(401).json({ erro: 'Sessão inválida. Entra de novo.' });
    }
}

function so(...perfis) {
    return (req, res, next) => {
        if (!perfis.includes(req.utilizador.perfil)) {
            return res.status(403).json({ erro: 'Sem permissão.' });
        }
        next();
    };
}

module.exports = { entrar, so };