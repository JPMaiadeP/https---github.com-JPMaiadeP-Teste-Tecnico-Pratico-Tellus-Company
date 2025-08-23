# Sistema de Gestão de Equipamentos e Reservas

API desenvolvida como parte do Teste Técnico Prático da Tellus Company.

## Descrição do Projeto

Esta é uma WebAPI RESTful para gerenciar o cadastro e a reserva de equipamentos por funcionários de uma empresa. O sistema permite:
- CRUD de Equipamentos, com filtros por categoria e status.
- CRUD de Funcionários, com filtro por nome.
- Criação e finalização de reservas de equipamentos, aplicando as regras de negócio especificadas.

## Tecnologias Utilizadas

* Node.js
* NestJS
* TypeScript
* PostgreSQL
* TypeORM
* Jest (para testes de unidade)

## Como Executar a Aplicação

### Pré-requisitos

* Node.js (v18 ou superior)
* NPM ou Yarn
* PostgreSQL
* Git

### 1. Clonando o Repositório

```bash
git clone https://github.com/JPMaiadeP/Teste-Tecnico-Pratico-Tellus-Company.git
cd sistema-reservas
```

### 2. Instalando as Dependências

```bash
npm install
```

### 3. Configurando o Ambiente

É necessário criar um arquivo `.env` na raiz do projeto para as variáveis de ambiente. Você pode copiar o arquivo `.env.example` como modelo.

```bash
cp .env.example .env
```

Preencha o arquivo `.env` com suas credenciais do PostgreSQL.

### 4. Rodando a Aplicação

Para iniciar o servidor em modo de desenvolvimento (com watch):
```bash
npm run start:dev
```
A API estará disponível em `http://localhost:3000`.

### 5. Rodando os Testes de Unidade

Para executar a suíte de testes:
```bash
npm run test
```

## Endpoints da API

- **Equipamentos**: `GET, POST /equipments`, `GET, PATCH, DELETE /equipments/:id`
- **Funcionários**: `GET, POST /employees`, `GET, PATCH, DELETE /employees/:id`
- **Reservas**: `GET, POST /reservations`, `PATCH /reservations/:id/finish`