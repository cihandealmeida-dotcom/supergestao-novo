const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Fornecedor = require('./Fornecedor');

const Compra = sequelize.define('Compra', {
    total: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    pago: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
}, { tableName: 'compras' });

Compra.belongsTo(Fornecedor, {
    as: 'fornecedor',
    foreignKey: { name: 'fornecedorId', allowNull: false },
    onDelete: 'RESTRICT',
});

module.exports = Compra;