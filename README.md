# API CRUD - Pessoas

CRUD feito com Node.js, Express, MongoDB e EJS.

## Como rodar
1. `npm install`
2. Crie um arquivo `.env` na raiz com a variável `DATABASE_URL` (string de conexão do MongoDB)
3. `npm start` (ou `npm run dev`)
4. Acesse http://localhost:3000

## Rotas
| Método | Rota | Função |
|---|---|---|
| GET | / | Lista as pessoas |
| POST | /criar | Cadastra uma pessoa |
| GET | /editar/:id | Formulário de edição |
| POST | /editar/:id | Atualiza a pessoa |
| POST | /deletar/:id | Remove a pessoa |

## Tecnologias
Node.js, Express, MongoDB, EJS, dotenv, nodemon