const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Venda = require('./Venda');
const Produto = require('./Produto');

const VendaItem = sequelize.define('VendaItem', {
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    precoUnitario: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
    subtotal: { type: DataTypes.DECIMAL(12, 2), allowNull: false },
}, { tableName: 'itens_venda' });

Venda.hasMany(VendaItem, {
    as: 'itens',
    foreignKey: {name: 'vendaId', allowNull: false }, 
});
VendaItem.belongsTo(Venda, {
    as: 'venda',
    foreignKey: { name: 'vendaId', allowNull: false },
});
VendaItem.belongsTo(Produto, {
    as: 'produto',
    foreignKey: { name: 'produtoId', allowNull: false },
    onDelete: 'RESTRICT',
});

module.exports = VendaItem;