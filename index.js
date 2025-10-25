const express = require('express');
const accountController = require('./accountController');

const app = express();
const PORT = 3130;


app.use(express.json());
app.get('/cuentas', accountController.getAllAccounts);
app.get('/cuentas/search', accountController.findAccountsByQuery);
app.get('/cuentasBalance', accountController.getAccountsBalance);
app.get('/cuenta/:id', accountController.getAccountById);
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}` );
});

