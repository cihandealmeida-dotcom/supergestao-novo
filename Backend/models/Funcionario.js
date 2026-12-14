const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Funcionario = sequelize.define('Funcionario', {
    nome: { type: DataTypes.STRING, allowNull: false },
    cargo: { type: DataTypes.STRING },
    telefone: { type: DataTypes.STRING },
}, { tableName: 'funcionario' });

module.exports = Funcionario;