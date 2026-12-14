const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Compra = require('./Compra');
const Produto =require('./Produto');

const CompraItem = sequelize.define('CompraItem', {
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    custo: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
}, { tableName: 'itens_compra' });

compra.hasMany(CompraItem, {
    as: 'itens',
    foreignKey: { name: 'compraId', allowNull: false },
});
CompraItem.belongsTo(Compra, {
    as: 'compra',
    foreignKey: { name: 'compraId', allowNull: false },
});
CompraItem.belongsTo(Produto, {
    as: 'produto',
    foreignKey: { name: 'produtoId', allowNull: false },
    onDelete: 'RESTRICT',
});

module.exports = CompraItem;