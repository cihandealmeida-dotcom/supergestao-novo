const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Venda = require('./Venda');
const Compra = require('./Compra');
const { toDefaultValue } = require('sequelize/lib/utils');

const Pagamento = sequelize.define('Pagamento', {
    tipo: { type: DataTypes.STRING, allowNull: false },
    valor: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    metodo: { type: DataTypes.STRING, defaultValue: 'dinheiro' },
    nota: { type: DataTypes.STRING },
}, { tableName: 'pagamentos' });

Pagamento.belongsTo(Venda, { as: 'venda', foreignKey: 'vendaId',
    onDelete: 'SET NULL' });
    Pagamento.belongsTo(Compra, { as: 'compra', foreignKey: 'compraId',
    onDelete: 'SET NULL' });

module.exports = Pagamento; 