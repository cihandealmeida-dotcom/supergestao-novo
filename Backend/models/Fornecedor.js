const { DataTypes } = require('sequelize');
const Categoria = require('./Categoria');

const Fornecedor = Categoria.sequelize.define('Fornecedor', {
    nome: { type: DataTypes.STRING, allowNull: false },
    telefone:{ type: DataTypes.STRING },
    nif: { type: DataTypes.STRING, unique: true },
}, { tableName: 'fornecedores' });

module.exports = Fornecedor;