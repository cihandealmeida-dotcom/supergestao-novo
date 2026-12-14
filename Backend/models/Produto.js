const { DataTypes } = require('sequelize');
const Categoria = require('./Categoria');

const  Produto = Categoria.sequelize.define('Produto', {
    codigo: { type: DataTypes.STRING, unique: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    preco: { type: DataTypes.DECIMAL(12, 2), allowNull: false, defaultValue: 0 },
    stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
}, { tableName: 'produtos' });

Produto.belongsTo(Categoria, {
    as: 'categoria',
    foreignKey: { name: 'categoriaId', allowNull: false },
    onDelete: 'RESTRICT',
});

module.exports = Produto;