const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Cliente = sequelize.define('Cliente', {
    nome: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING },
    nif: { type: DataTypes.STRING, unique: true },
}, { tableName: 'clientes'});

module.exports = Cliente;