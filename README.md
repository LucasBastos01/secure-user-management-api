# Secure User Management API

## Descrição

Esta é uma API segura para gerenciamento de usuários, desenvolvida com Node.js, TypeScript, Express e TypeORM. O projeto utiliza autenticação JWT e oferece funcionalidades de criação de usuários, login, logout e perfil de usuário. A arquitetura modular permite uma separação clara de responsabilidades, com módulos dedicados para autenticação, usuários e tokens de usuário.

## Funcionalidades

- **Autenticação JWT**: Login e logout seguros com tokens JWT.
- **Gerenciamento de Usuários**: Criação de usuários com diferentes tipos (USER, ADMIN) e status (ACTIVE, INACTIVE).
- **Perfil de Usuário**: Obtenção de informações do perfil autenticado.
- **Administração**: Criação automática de usuário administrador durante a inicialização.
- **Validação de Ambiente**: Verificação rigorosa de variáveis de ambiente.
- **Migrations**: Gerenciamento de banco de dados com TypeORM.
- **Middleware de Autenticação**: Proteção de rotas com middleware personalizado.

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript.
- **TypeScript**: Superset do JavaScript com tipagem estática.
- **Express**: Framework web para Node.js.
- **TypeORM**: ORM para TypeScript e JavaScript.
- **MySQL**: Banco de dados relacional (via Docker com MariaDB).
- **JWT**: Autenticação baseada em tokens.
- **bcrypt**: Hashing de senhas.
- **Docker Compose**: Orquestração de containers para o banco de dados.
- **class-validator**: Validação de dados de entrada.
- **class-transformer**: Transformação de objetos.

## Pré-requisitos

Antes de executar o projeto, certifique-se de que você tem os seguintes softwares instalados:

- **Node.js** (versão 16 ou superior): [Download aqui](https://nodejs.org/)
- **Docker** e **Docker Compose**: Para executar o banco de dados MySQL. [Instalação do Docker](https://docs.docker.com/get-docker/)
- **Git**: Para clonar o repositório.

## Instalação

1. **Clone o repositório**:

   ```bash
   git clone https://github.com/seu-usuario/secure-user-management-api.git
   cd secure-user-management-api
   ```

2. **Instale as dependências**:

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**:
   - Copie o arquivo `.env.example` para `.env` (se existir) ou crie um arquivo `.env` na raiz do projeto.
   - Configure as variáveis necessárias, como:
     - `GLOBAL_DB_HOST`: Host do banco de dados (geralmente `localhost`).
     - `GLOBAL_DB_PORT`: Porta do banco de dados (padrão 3306).
     - `GLOBAL_DB_NAME`: Nome do banco de dados.
     - `GLOBAL_DB_USER`: Usuário do banco de dados.
     - `GLOBAL_DB_PASS`: Senha do banco de dados.
     - `JWT_SECRET`: Chave secreta para JWT.
     - `SERVER_PORT`: Porta do servidor (padrão 3018).
     - Outras variáveis conforme definido nos arquivos de configuração.

## Executando o Projeto

1. **Inicie o banco de dados com Docker**:

   ```bash
   docker-compose up -d
   ```

   Isso iniciará o container MySQL/MariaDB em segundo plano.

2. **Execute as migrations e crie o usuário administrador**:

   ```bash
   npm run db:global:run
   ```

   Este comando executa as migrations e cria o usuário administrador inicial.

3. **Inicie o servidor em modo de desenvolvimento**:

   ```bash
   npm run dev
   ```

   O servidor será iniciado na porta definida (padrão 3018). Durante a inicialização, o sistema validará as variáveis de ambiente, executará migrations e criará o usuário admin se necessário.

4. **Acesse a API**:
   - Base URL: `http://localhost:3018`
   - Use ferramentas como Postman ou Insomnia para testar os endpoints.

## Estrutura do Projeto

O projeto segue uma arquitetura modular para facilitar a manutenção e escalabilidade:

```
src/
├── common/                 # Classes base (Entity, DTO)
├── config/                 # Configurações (validação, ambiente)
├── data-sources/           # Conexão com banco de dados
├── helpers/                # Utilitários (erros, sucessos)
├── middlewares/            # Middlewares (autenticação, erro)
├── migrations/             # Migrations do TypeORM
├── modules/                # Módulos principais
│   ├── auth/               # Módulo de autenticação
│   │   ├── auth.controller.ts
│   │   ├── auth.router.ts
│   │   ├── auth.service.ts
│   │   ├── dto/
│   │   └── resources/
│   ├── user/               # Módulo de usuários
│   │   ├── user.controller.ts
│   │   ├── user.entity.ts
│   │   ├── user.repository.ts
│   │   ├── user.router.ts
│   │   ├── user.service.ts
│   │   ├── dto/
│   │   ├── enums/
│   │   └── resources/
│   └── user-token/         # Módulo de tokens de usuário
│       ├── user-token.entity.ts
│       ├── user-token.repository.ts
│       ├── enums/
├── scripts/                # Scripts de inicialização e seeds
├── utils/                  # Funções utilitárias globais
├── index.ts                # Ponto de entrada da aplicação
└── routes.ts               # Definição das rotas principais
```

### Separação de Módulos

- **Auth**: Responsável pela autenticação (login, logout, perfil). Utiliza JWT para gerar tokens seguros.
- **User**: Gerencia usuários, incluindo criação, validação e recursos de resposta.
- **User-Token**: Lida com tokens de usuário para invalidação de sessões.

Cada módulo contém:

- **Controller**: Lógica de controle das requisições HTTP.
- **Service**: Lógica de negócio.
- **Entity**: Definição das tabelas do banco.
- **Repository**: Acesso aos dados.
- **Router**: Definição das rotas.
- **DTOs**: Objetos de transferência de dados para validação.
- **Enums**: Tipos enumerados (ex: tipos de usuário, status).
- **Resources**: Transformadores para respostas da API.

## Endpoints da API

### Autenticação

- `POST /auth/login`: Realiza login e retorna token JWT.
  - Body: `{ "email": "string", "password": "string" }`
- `POST /auth/logout`: Invalida o token atual (requer autenticação).
- `GET /auth/profile`: Retorna o perfil do usuário autenticado (requer autenticação).

### Usuários

- `POST /users`: Cria um novo usuário (público, mas pode ser protegido).
  - Body: `{ "name": "string", "email": "string", "password": "string" }`

Todos os endpoints retornam respostas padronizadas com status de sucesso ou erro.

## Usuário Administrador

Durante a inicialização do sistema (via `npm run dev` ou script de setup), um usuário administrador é criado automaticamente se não existir. Este usuário tem permissões especiais e pode ser usado para gerenciar outros usuários. As credenciais do admin são definidas nas variáveis de ambiente ou no script de seed.

## Scripts Disponíveis

- `npm run dev`: Inicia o servidor em modo de desenvolvimento com recarregamento automático.
- `npm run build`: Compila o TypeScript para JavaScript.
- `npm start`: Inicia o servidor em produção (após build).
- `npm run db:global:generate`: Gera uma nova migration baseada nas mudanças nas entidades.
- `npm run db:global:run`: Executa as migrations pendentes.
