const bcrypt = require('bcryptjs');
const sequelize = require('./database');
const Utilizador = require('./models/Utilizador');

const [nome, email, senha] = process.argv.slice(2);

async function principal() {
    if (!senha || senha.length < 8) {
        console.log('Usa: node criarAdmin.js Nome email senha');
    } else {
        await sequelize.sync();
        await Utilizador.create({
            nome: nome,
            email: email.toLowerCase(),
            senha: await bcrypt.hash(senha, 10),
            perfil: 'administrador'
        });
        console.log('Administrador criado!');
    }
    await sequelize.close();
}

principal().catch((erro) => console.log('Erro:', erro.message));