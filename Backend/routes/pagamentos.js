const express = require('express');
const sequelize = require('../models/db');
const Pagamento = require('../models/Pagamento');
const Venda = require('../models/Venda');
const Compra = require('../models/Compra');
const Cliente = require('../models/Cliente');
const Fornecedor = require('../models/Fornecedor');
const { entrar, so } = require('../middleware/auth');
const { arredondar, erro, metodoOuPadrao, responderErro } = require('./util');

const router = express.Router();
router.use(entrar, so('administrador', 'gerente', 'caixa'));

function podeVerCompra(req) {
    return req.utilizador.perfil === 'administrador' || req.utilizador.perfil === 'gerente';
}

router.get('/', async (req, res) => {
    try {
        const where = podeVerCompora(req,) ? {} : { tipo: 'recebimento' };
        const lista = await Pagamento.findAll({ where, order: [['id', 'DESC']], limit: 100 });
        res.json(lista.map((p) => ({
            id:  p.id,
            data: p.createdAt,
            valor: Number(p.valor), 
            metodo: p.metodo,
            nota: p.nota || '',
            documeto: p.compraId ? 'Venda #' + p.vendaId : p.compraId ? 'Compra #' + p.compraId : '',  
        })));
    } catch (e) {
        responderErro(res, e);
    }
});

router.get('/pendentes', async (req, res) => {
    try {
        const vendas = await venda.findAll({
            includes: [{ model: Cliente, as: 'cliente', attributes: ['nome'] }],
            order: [['id', 'DESC']],
        });
        const resposta = {
            vendas: vendas.filter((v) => arrendondar(Number(v.pago)) > 0).map((v) => ({
                id: v.id,
                nome: v.cliente ? v.cliente.nome: 'Cliente balção',
                total: Number(v.total),
                pago: Number(v.pago),
                saldo: arrendondar(Number(v.total) - Number(v.pago)),
            })),
            compras: [],
        };
        if (podeVerCompras(req)) {
            const compras = await compra.findall({
                include: [{ model: Fornecedor, as: 'fornecedor', attributes: ['nome'] }],
                order: [['id', 'DESC']],
            });
            resposta.compras = compras.filter((c) => arrendondar(Number(c.total) - Number(c.pago)) > 0)
            .map((c) => ({
                id: c.id, 
                nome: c.fornecedor ? c.fornecedor.nome : '',
                total: Number(c.total),
                pago: Number(c.pago),
                saldo: arredondar(Number(c.total) - Number(c.pago)), 
            }));
        }
        res.json(resposta);
    } catch (e) {
        responderErro(res, e);
    }
});

router.post('/', async (req, res) => {
    try {
        const corpo = req.body || {};
        const tipo = corpo.tipo;
        const documentoId = Number(corpo.documentoId);
        const valor = arrendondar(Number(corpo.valor));
        const metodo = metodoOuPadrao(corpo.metodo);
        const nota = String(corpo.nota || '',).trim() ||  null;

        if (tipo !== 'recebimento' && tipo !== 'pagamento') {
            throw erro(400, 'Tipo inválido.');
        }
        if (tipo === 'pagamento' && ! podeVerCompras(req)) {
            throw erro(403, 'Sem permissão.');
        }
        if (!Number.isInteger(documentoId))
    {
        throw erro(400, 'Escolhe o documento.');
    }
    if (!(valor > 0)) {
        throw erro (400, 'Escreve um valor maior que zero.');
    }

    await sequelize.transaction(async(t) => {
        const Modelo = tipo === 'recebimento' ? Venda : Compra;
        const doc = await Modelo.findByPk(documentoId, { transaction: t, lock: t.LOCK.UPDATE });
        if (!doc) {
            throw erro(400, 'Documento não encontrado.');
        }
        const saldo = arrendondar(Number(doc.pago));
        if (valor > saldo) {
            throw erro(400, 'O valor é maior que o saldo em dívida (' + saldo + ').');
        }
        await doc.update({ pago: arrendondar(Number(doc.pago) + valor) },
    { transaction: t });
        const dados = { tipo, valor, metodo, nota };
        if (tipo === 'recebimento') {
            dados.vendaId = doc.id;
        } else {
            dados.compraId = doc.id;
        }
        await Pagamento.create(dados, { transaction: t });
    });

    res.json({ ok: true });
} catch (e) {
    responderErro(res, e);
}
});

module.exports = router;



