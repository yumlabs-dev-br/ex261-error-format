const express = require('express');
const app = express();
app.use(express.json());

// BUG: cada rota retorna erros em formato diferente
app.post('/login', (req, res) => {
  if (!req.body.email) return res.status(400).send('Email obrigatório'); // string
  if (!req.body.senha) return res.status(400).json({ error: 'senha_required' }); // campo 'error'
  res.json({ token: 'abc123' });
});

app.post('/usuarios', (req, res) => {
  if (!req.body.nome) return res.status(400).json({ mensagem: 'Nome é obrigatório' }); // campo 'mensagem'
  if (!req.body.email) return res.status(400).json({ msg: 'email missing', code: 400 }); // campo 'msg'
  res.status(201).json({ id: 1, ...req.body });
});

app.get('/usuarios/:id', (req, res) => {
  if (+req.params.id > 100) return res.status(404).json({ erro: 'not_found', details: 'Usuário inexistente' }); // campo 'erro'
  res.json({ id: +req.params.id, nome: 'Usuário' });
});

app.listen(3000);
