const express = require('express');
const sequelize = require('./database');
require('./models/Utilizador');
require('./models/Produto');
require('./models/Fornecedor');

const app = express();
app.use(express.json());
app.use('/api', require('./routes/auth'));
app.use('/api/utilizadores', require('./routes/utilizadores')); 
app.use('/api/categorias', require('./routes/categorias'));
app.use('/api/produtos', require('./routes/produtos'));
app.use('/api/fornecedores', require('./routes/fornecedores'));
app.use(express.static('../Frontend'));

app.get('/', (req, res) => {
 res.send('SuperGestão a funcionar!');
});
sequelize.sync()
  .then(() => {
    console.log('base de dados ligado!');
    app.listen(3000, () => {
      console.log('Servidor em http://localhost:3000');
    });
  })
  .catch((erro) => {
    console.log('Erro na ligação:', erro.message);
  });
