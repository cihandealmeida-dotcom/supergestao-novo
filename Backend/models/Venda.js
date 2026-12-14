const { DataTypes } = require('sequelize');
const sequelize = require('./db');
const Cliente = require('./Cliente');
const Utilizador = require('./Utilizador');

const Venda = sequelize.define('Venda', {
    total: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    pago: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    metodo: { type: DataTypes.STRING, defaultValue: 'dinheiro' },
}, { tableName: 'vendas' });

Venda.belongsTo(Cliente, {
    as: 'cliente',
    foreignKey: 'clienteId', 
    onDelete: 'SET NULL',
});
Venda.belongsTo(Utilizador, {
    as: 'vendedor',
    foreignKey: 'UtilizadorId',
    onDelete: 'SET NULL',
});

module.exports = Venda;