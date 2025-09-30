# CRUD de Itens com Node.js, Express e SQLite

Este projeto é um exemplo simples de CRUD (Create, Read, Update, Delete) usando Node.js, Express e SQLite.

## Como rodar o projeto

1. Instale as dependências (se ainda não fez):
   ```bash
   npm install
   ```
2. Inicie o servidor:
   ```bash
   npm run dev
   # ou
   npm start
   ```
3. O servidor estará disponível em: http://localhost:3000

## Estrutura da tabela

O banco de dados SQLite cria automaticamente a tabela fictícia `itens` com os campos:

- `id` (INTEGER, chave primária, autoincremento)
- `nome` (TEXT, obrigatório)
- `descricao` (TEXT)

## Rotas da API

### Criar um item (CREATE)

- **POST** `/itens`
- Exemplo de body JSON:
  ```json
  {
    "nome": "Item 1",
    "descricao": "Descrição do item 1"
  }
  ```

### Listar itens (READ)

- **GET** `/itens`

### Editar um item (UPDATE)

- **PUT** `/itens/:id`
- Exemplo de body JSON:
  ```json
  {
    "nome": "Novo nome",
    "descricao": "Nova descrição"
  }
  ```

### Apagar um item (DELETE)

- **DELETE** `/itens/:id`

## Testando a API

Você pode testar as rotas usando ferramentas como Postman, Insomnia ou o comando `curl`.

---

Se tiver dúvidas ou problemas, abra uma issue ou peça ajuda!
