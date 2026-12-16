const express = require('express');
const sequelize = require('./database');
require('./models/Utilizador');
require('./models/Produto');
require('./models/Fornecedor');
require('./models/Cliente');
require('./models/Compra');
require('./models/CompraItem');
require('./models/Funcionario');
require('./models/MovimentoStock');
require('./models/Pagamento');
require('./models/Venda');
require('./models/VendaItem');


const app = express();
app.use(express.json());
app.use('/api', require('./routes/auth'));
app.use('/api/utilizadores', require('./routes/utilizadores')); 
app.use('/api/categorias', require('./routes/categorias'));
app.use('/api/produtos', require('./routes/produtos'));
app.use('/api/clientes', require('./routes/clientes'));
app.use('/api/fornecedores', require('./routes/fornecedores'));
app.use('/api/funcionarios', require('./routes/funcionarios'));
app.use('/api/pagamentos', require('./routes/pagamentos'));
app.use('/api/relatorios', require('./routes/relatorios'));
app.use('/api/stock', require('./routes/stock'));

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
