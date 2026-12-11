const { DataTypes } = require('sequelize');
const sequelize = require('../database');

const Utilizador = sequelize.define('Utilizador', {
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  senha: { type:DataTypes.STRING, allowNull: false },
  perfil: {
    type: DataTypes.ENUM('administrador', 'gerente', 'caixa', 'stock'),
     defaultValue: 'caixa'
  }
}, { tableName: 'utilizadores' });

module.exports = Utilizador;
