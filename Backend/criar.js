const fs = require('fs');
const path = require('path');

const pasta = __dirname;

if (!fs.existsSync(path.join(pasta, 'package.json'))) {
    console.log('Pasta errada: coloca o criar.js dentro de Backend ( onde está o package.json). ');
    process.exit(1);
}

function criar(nome, linhas, substituir = false) {
    const destino = path.join(pasta, nome);
    const conteudo = linhas.join('\n') +'\n';
    fs.mkdirSync(path.dirname(destino), { recursive: true });

    if (fs.existsSync(destino)) {
        const atual = fs.readFileSync(destino, 'utf8').replace(/\r\n/g, '\n');
        if(!substituir || atual.trim() === conteudo.trim()) {
            console.log('Já existe (não alterado):', nome);
            return;
        }
        fs.copyFileSync(destino, destino + '.back');
        console.log('Cópia do antigo guardada:', nome);
    }

    fs.writeFileSync(destino, conteudo);
    console.log('criado:', nome);
}

criar('.env', [
    'DB_NAME=supergestao',
    'DB_USER=root',
    'DB_PASS=a_tua_senha',
    'DB_HOST=localhost',
]);

criar('database.js', [
    "require('dotenv').config();",
    "const { Sequelize } = require('sequelize');",
    '',
    'const sequelize = new Sequelize(',
    '  process.env.DB_NAME,',
    '  process.env.DB_USER,',
    '  process.env.DB_PASS,',
    '  {',
    '    host: process.env.DB_HOST,',
    "    dialect: 'mysql',",
    '    dialectOptions: {',
    '      ssl: { rejectUnauthorized: false }',
    '    }',
    '  }',
    ');',
    '',
    'module.exports = sequelize;',
]);

criar('models/Utilizador.js', [
    "const { DataTypes } = require('sequelize');",
    "const sequelize = require('../database');",
    '',
    "const Utilizador = sequelize.define('Utilizador', {",
    '  nome: { type: DataTypes.STRING, allowNull: false },',
    '  email: { type: DataTypes.STRING, allowNull: false, unique: true },',
    '  senha: { type:DataTypes.STRING, allowNull: false },',
    '  perfil: {',
    "    type: DataTypes.ENUM('administrador', 'gerente', 'caixa', 'stock'),",
    "     defaultValue: 'caixa'",
    '  }',
    "}, { tableName: 'utilizadores' });",
    '',
    'module.exports = Utilizador;',
]);

criar('server.js', [
    "const express = require('express');",
    "const sequelize = require('./database');",
    "require('./models/Utilizador');",
    '',
    'const app = express();',
    'app.use(express.json());',
    '',
    "app.get('/', (req, res) => {",
    " res.send('SuperGestão a funcionar!');",
    '});',
    'sequelize.sync()',
    '  .then(()) => {',
    "    console.log('base de dados ligado!');",
    '    app.listen(3000, () => {',
    "      console.log('Servidor em http://localhost:3000');",
    '    });',
    '  })',
    '  .catch((erro) => {',
    "    console.log('Erro na ligação:', erro.message);",
    '  });',
],   true);

console.log('\nPonto!');
