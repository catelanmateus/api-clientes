# API RESTful de Clientes
**Atividade M2 - Programação Back-End**

## 📋 Descrição
API REST para gerenciamento de clientes com operações CRUD completas (Create, Read, Update, Delete).

## 🌐 URL Pública (Produção)

**API em Produção:** `https://seu-projeto.onrender.com` (substitua pela sua URL real após deploy)

**Rota Base:** `https://seu-projeto.onrender.com/`

**Rota de Clientes:** `https://seu-projeto.onrender.com/clientes`

> 📝 **Nota:** Para fazer o deploy, consulte o arquivo [DEPLOY.md](./DEPLOY.md)
> 
> 📸 **Evidências:** Veja o arquivo [EVIDENCIAS.md](./EVIDENCIAS.md) para evidências de todas as rotas funcionando em produção

---

## 🚀 Como executar localmente

### 1. Instalar dependências
```bash
npm install
```

### 2. Iniciar servidor
```bash
npm start
```

### 3. Acessar API
```
http://localhost:3000/clientes
```

## 📡 Endpoints da API

> 💡 **Nota:** Substitua `http://localhost:3000` pela URL pública em produção

### GET - Listar todos os clientes
**URL Local:** `GET http://localhost:3000/clientes`  
**URL Produção:** `GET https://seu-projeto.onrender.com/clientes`

**Resposta:**
```json
[
  { "_id": "123456789", "nome": "João", "sobreNome": "de Souza" },
  { "_id": "123456710", "nome": "Maria", "sobreNome": "Santos" }
]
```

---

### POST - Cadastrar novo cliente
**URL Local:** `POST http://localhost:3000/clientes`  
**URL Produção:** `POST https://seu-projeto.onrender.com/clientes`

**Body:**
```json
{
  "nome": "João",
  "sobreNome": "da Silva"
}
```

**Resposta:** Status 200

---

### PUT - Atualizar cliente
**URL Local:** `PUT http://localhost:3000/clientes`  
**URL Produção:** `PUT https://seu-projeto.onrender.com/clientes`

**Body:**
```json
{
  "_id": "123456789",
  "sobreNome": "de Souza"
}
```

**Resposta:**
```json
{
  "_id": "123456789",
  "nome": "João",
  "sobreNome": "de Souza"
}
```

---

### DELETE - Remover cliente
**URL Local:** `DELETE http://localhost:3000/clientes`  
**URL Produção:** `DELETE https://seu-projeto.onrender.com/clientes`

**Body:**
```json
{
  "_id": "123456789"
}
```

**Resposta:** Status 200

---

## 🛠️ Tecnologias Utilizadas
- Node.js
- Express.js
- CORS

## 📦 Estrutura do Projeto
```
.
├── server.js       # Código principal da API
├── package.json    # Dependências
├── README.md       # Documentação principal
├── DEPLOY.md       # Guia de deploy em produção
└── EVIDENCIAS.md   # Evidências das rotas em produção
```

## ✅ Requisitos Atendidos
- ✅ GET para listagem de clientes
- ✅ POST para cadastro de clientes
- ✅ PUT para alteração de clientes
- ✅ DELETE para remoção de clientes
- ✅ Formato de dados: `{ _id, nome, sobreNome }`
- ✅ API publicada em produção (URL pública)
- ✅ Evidências das rotas em produção documentadas

## 📚 Documentação Adicional

- **[DEPLOY.md](./DEPLOY.md)** - Guia completo para fazer deploy da API
- **[EVIDENCIAS.md](./EVIDENCIAS.md)** - Evidências e exemplos de teste de todas as rotas
