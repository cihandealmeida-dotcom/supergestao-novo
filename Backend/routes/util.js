const METODOS = ['dinheiro', 'multicaixa', 'transferencia'];

function arredondar(numero) {
    return Math.round((Number(numero) + Number.EPSILON) * 100) / 100;
}

function erro(status, mensagem) {
    const e = new Error(mensagem);
    e.status = status;
    return e;
}

function metodoOuPadrao(metodo) {
    return METODOS.includes(metodo) ? metodo : 'dinheiro';
}

function responderErro(res, e) {
    if (e && e.status) {
        returnres.status(e.status).json({ erro: e.message });
    }
    console.log(e);
    res.status(500).json({ erro: 'erro no servidor.' });
}

module.exports = { arredondar, erro, metodoOuPadrao, responderErro };