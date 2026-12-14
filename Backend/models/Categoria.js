const { DataTypes } = require('sequelize');
const sequelize = require('../database');

module.exports = sequelize.define('Categoria', {
    nome: { type: DataTypes.STRING, allowNull: false, unique: true },
}, { tableName: 'categorias' }); 
