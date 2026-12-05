const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rota para listar todos os produtos do arquivo produtos.json
app.get('/api/produtos', (req, res) => {
  const arquivoProdutos = path.join(__dirname, 'produtos.json');
  fs.readFile(arquivoProdutos, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ erro: 'Erro ao carregar catálogo de produtos.' });
    }
    res.json(JSON.parse(data));
  });
});

// Rota opcional para registrar mensagens enviadas pelo formulário de contato
app.post('/api/contato', (req, res) => {
  const { nome, telefone, familia, mensagem } = req.body;
  if (!nome || !mensagem) {
    return res.status(400).json({ erro: 'Nome e mensagem são obrigatórios.' });
  }
  console.log('Novo contato recebido:', { nome, telefone, familia, mensagem, data: new Date() });
  res.json({ sucesso: true, mensagem: 'Mensagem recebida pelo Ateliê Amore Suere!' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});