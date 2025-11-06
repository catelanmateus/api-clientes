const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let clientes = [];

function gerarId() {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
}

app.get('/clientes', (req, res) => {
  res.status(200).json(clientes);
});

app.post('/clientes', (req, res) => {
  const { nome, sobreNome } = req.body;
  
  if (!nome || !sobreNome) {
    return res.status(400).json({ 
      erro: 'Nome e sobrenome são obrigatórios' 
    });
  }
  
  const novoCliente = {
    _id: gerarId(),
    nome,
    sobreNome
  };
  
  clientes.push(novoCliente);
  
  res.status(200).send();
});

app.put('/clientes', (req, res) => {
  const { _id, nome, sobreNome } = req.body;
  
  if (!_id) {
    return res.status(400).json({ 
      erro: 'ID é obrigatório para atualização' 
    });
  }
  
  const indice = clientes.findIndex(cliente => cliente._id === _id);
  
  if (indice === -1) {
    return res.status(404).json({ 
      erro: 'Cliente não encontrado' 
    });
  }
  
  if (nome !== undefined) {
    clientes[indice].nome = nome;
  }
  if (sobreNome !== undefined) {
    clientes[indice].sobreNome = sobreNome;
  }
  
  res.status(200).json(clientes[indice]);
});

app.delete('/clientes', (req, res) => {
  const { _id } = req.body;
  
  if (!_id) {
    return res.status(400).json({ 
      erro: 'ID é obrigatório para remoção' 
    });
  }
  
  const indice = clientes.findIndex(cliente => cliente._id === _id);
  
  if (indice === -1) {
    return res.status(404).json({ 
      erro: 'Cliente não encontrado' 
    });
  }
  
  clientes.splice(indice, 1);
  
  res.status(200).send();
});

app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Clientes está funcionando!',
    rotas: {
      'GET /clientes': 'Listar todos os clientes',
      'POST /clientes': 'Cadastrar novo cliente',
      'PUT /clientes': 'Atualizar cliente existente',
      'DELETE /clientes': 'Remover cliente'
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
  console.log(`📋 Rotas disponíveis:`);
  console.log(`   GET    http://localhost:${PORT}/clientes`);
  console.log(`   POST   http://localhost:${PORT}/clientes`);
  console.log(`   PUT    http://localhost:${PORT}/clientes`);
  console.log(`   DELETE http://localhost:${PORT}/clientes`);
});
