// server.js
const express = require('express');
const mysql = require('mysql2');
const path = require('path');


const DB_HOST = 'localhost';
const DB_USER = 'root';
const DB_PASS = 'Sen@c2025';
const DB_NAME = 'empresa';
const PORT = 3000;


const app = express();


// Servir o index.html e arquivos estáticos (se quiser separar CSS/JS)
app.use(express.static(path.join(__dirname)));


// Habilita parsing de application/x-www-form-urlencoded (sem JSON)
app.use(express.urlencoded({ extended: false }));


// Conexão simples com mysql2 (sem pool para manter o "mais simples possível")
const conn = mysql.createConnection({
host: DB_HOST,
user: DB_USER,
password: DB_PASS,
database: DB_NAME,
});


conn.connect((err) => {
if (err) {
console.error('Erro ao conectar no MySQL:', err.message);
process.exit(1);
}
console.log('Conectado ao MySQL com sucesso.');
});


app.post('/cadastrar', (req, res) => {
const { nome, cpf, rg, data_nasc, endereco, cidade, estado, telefone, celular, email } = req.body;



const sql = `INSERT INTO clientes
(nome, cpf, rg, data_nasc, endereco, cidade, estado, telefone, celular, email)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;


const params = [nome, cpf, rg || null, data_nasc || null, endereco || null, cidade || null, estado || null, telefone || null, celular || null, email || null];


conn.query(sql, params, (err, result) => {
if (err) {
console.error('Erro no INSERT:', err.message);


return res.status(500).send('<h2>Erro ao salvar cadastro.</h2><p>' + (err.sqlMessage || err.message) + '</p><a href="/">Voltar</a>');
}
res.send('<h2>Cadastro salvo com sucesso!</h2><a href="/">Voltar</a>');
});
});


app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));