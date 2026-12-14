const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Produto = require('./Produto');

const MovimentoStock = sequelize.define('MovimentoStock', {
    tipo: { type: DataTypes.STRING, allowNull: false },
    quantidade: { type: DataTypes.INTEGER, allowNull: false },
    stockDepois: { type: DataTypes.INTEGER, allowNull: false },
    motivo: { type: DataTypes.STRING },
}, { tableName: 'movimentos_stock' });

MovimentoStock.belongsTo(Produto, {
    as: 'produto',
    foreignKey: { name: 'produtoId', allowNull: false },
    onDelete: 'RESTRICT',
});

module.exports = MovimentoStock; 