🚀 Node Training — Projeto Fullstack (Study Project)

Aplicação fullstack para cadastro e gerenciamento de usuários, desenvolvida como projeto de estudo utilizando Node.js no backend, PostgreSQL como banco de dados e React + Vite no frontend.

O projeto demonstra a construção de uma API REST completa com persistência real em banco de dados, consumo via frontend moderno e organização profissional de código.

🧠 Objetivo do Projeto

Este projeto foi desenvolvido com fins educacionais para praticar:

Arquitetura fullstack

Criação de APIs REST com Node.js

Integração com banco PostgreSQL via Prisma ORM

CRUD completo

Validação de dados

Comunicação frontend ↔ backend

Estruturação de projetos profissionais

🏗️ Tecnologias Utilizadas 🔹 Backend

Node.js

Express

Prisma ORM

PostgreSQL

Zod (validação de dados)

Dotenv

🔹 Frontend

React

Vite

JavaScript (ES6+)

Fetch API

CSS

NODE-TRAINING/ │ ├── backend/ │ ├── prisma/ # Schema e migrações do banco │ ├── src/ │ │ └── server.js # Servidor Express (API) │ ├── .env # Variáveis de ambiente │ └── package.json │ ├── frontend/ │ ├── src/ │ │ ├── components/ # Componentes React │ │ ├── hooks/ # Hooks customizados │ │ ├── services/ # Comunicação com API │ │ ├── App.jsx │ │ └── main.jsx │ ├── public/ │ └── package.json │ └── README.md

⚙️ Funcionalidades

✔ Cadastro de usuários ✔ Listagem de usuários ✔ Atualização de dados ✔ Exclusão de usuários ✔ Validação de campos ✔ Persistência em banco PostgreSQL ✔ Interface simples em React

🗄️ Banco de Dados

Banco utilizado: PostgreSQL

Gerenciamento via Prisma ORM

Modelo principal:

Usuário (User)

id

nome

sobrenome

email

telefone

data de nascimento

senha

cidade

estado

status (isNew)

▶️ Como Executar o Projeto 📌 Pré-requisitos

Node.js instalado

PostgreSQL instalado ou em nuvem

Git

🔹 1. Clonar o repositório git clone https://github.com/seu-usuario/node-training.git cd node-training 🔹 2. Configurar o Backend Entrar na pasta cd backend Instalar dependências npm install Criar arquivo .env

Exemplo:

DATABASE_URL="postgresql://usuario:senha@localhost:5432/node_training" PORT=3333 Rodar migrações do banco npx prisma migrate dev Iniciar o servidor node src/server.js

ou (se usar nodemon):

npm run dev

API disponível em:

http://localhost:3333 🔹 3. Configurar o Frontend

Abrir novo terminal:

cd frontend npm install npm run dev

Aplicação disponível em:

http://localhost:5173 🔗 Comunicação Frontend ↔ Backend

O frontend consome a API REST através da URL:

http://localhost:3333/users 📡 Rotas da API GET — Listar usuários GET /users POST — Criar usuário POST /users PUT — Atualizar usuário PUT /users/:id DELETE — Remover usuário DELETE /users/:id 🎯 Aprendizados Aplicados

Organização em camadas (services, hooks, components)

Integração React + API REST

ORM moderno com Prisma

Modelagem relacional básica

Boas práticas de estruturação

Uso de variáveis de ambiente

Fluxo completo de CRUD real

📚 Status do Projeto

🧪 Projeto de estudo — Em evolução contínua

👨‍💻 Autor

Desenvolvido por Igor Guimarães Projeto para aprendizado de desenvolvimento fullstack com Node.js.
