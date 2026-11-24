
# DevFlix — Programação Web II

Projeto acadêmico desenvolvido na Unidade Curricular de **Programação Web II**, do curso de Análise e Desenvolvimento de Sistemas (ADS) da Faculdade Senac RJ.

A aplicação utiliza **React, Vite, NestJS, TypeScript, Prisma ORM 7, PostgreSQL e Docker**, reunindo uma interface de catálogo de cursos e uma API REST para consulta de dados.

O projeto acompanha os Tutoriais 02, 03 e 04 da disciplina, incluindo a construção do frontend, a implementação do backend e a modelagem relacional de cursos e aulas.

## 1. Descrição

O DevFlix é uma plataforma acadêmica de cursos de programação inspirada em serviços de catálogo de vídeos.

No frontend, os usuários podem navegar pelas categorias, pesquisar aulas, marcar cursos como favoritos e assistir a vídeos incorporados do YouTube.

A aplicação foi desenvolvida progressivamente:

- **Tutorial 02:** criação da interface React e implementação dos componentes.
- **Tutorial 03:** criação da API REST utilizando NestJS, Prisma ORM e PostgreSQL.
- **Tutorial 04:** modelagem dos cursos e aulas, implementação de relacionamentos, migrations, seed e consultas ao banco.

Nesta etapa, o frontend ainda utiliza os dados locais de `src/data/courses.js`. A API NestJS realiza consultas independentes aos dados persistidos no PostgreSQL.

## 2. Funcionalidades

### Frontend

- Exibição de cursos organizados por categoria.
- Pesquisa de aulas pelo título.
- Inclusão e remoção de favoritos.
- Reprodução de vídeos do YouTube em uma janela modal.
- Navegação entre categorias.
- Interface responsiva.

### Backend

- API REST construída com NestJS.
- Verificação da conexão com o banco de dados.
- Listagem de categorias.
- Listagem de cursos com suas categorias e aulas.
- Consulta de cursos por identificador.
- Persistência com PostgreSQL e Prisma ORM.
- Relacionamentos entre categorias, cursos e aulas.
- Migrations versionadas.
- Seed para cadastro inicial dos dados.
- Validação de identificadores.
- Tratamento de erros HTTP.
- Testes automatizados com Vitest.

## 3. Tecnologias utilizadas

| Tecnologia | Finalidade |
| --- | --- |
| React | Desenvolvimento da interface |
| Vite | Ambiente de desenvolvimento do frontend |
| JavaScript e JSX | Componentes e funcionalidades do frontend |
| CSS | Estilização e responsividade |
| Node.js | Ambiente de execução JavaScript |
| TypeScript | Desenvolvimento do backend |
| NestJS | Implementação da API REST |
| Prisma ORM 7 | Mapeamento objeto-relacional |
| PostgreSQL 17 | Persistência dos dados |
| Docker Compose | Execução do banco em contêiner |
| Vitest | Testes automatizados |
| Git e GitHub | Versionamento do projeto |

## 4. Arquitetura e organização do projeto

O projeto possui duas aplicações executadas independentemente.

O frontend utiliza React e Vite. O backend utiliza NestJS e acessa o PostgreSQL por meio do Prisma ORM.

```text
              FRONTEND
             React + Vite
                  |
                  |
       Catálogo local de cursos
       Busca, favoritos e vídeos


               BACKEND
           API REST NestJS
                  |
                  v
              Controllers
                  |
                  v
               Services
                  |
                  v
             PrismaService
                  |
                  v
              PostgreSQL
                 Docker
```

O frontend ainda não consome automaticamente os endpoints da API. Os dados exibidos na interface são definidos localmente.

Estrutura principal do projeto:

```text
react-progweb2/
|
|-- public/
|
|-- src/
|   |-- components/
|   |   |-- Header.jsx
|   |   |-- CourseCard.jsx
|   |   |-- CourseSection.jsx
|   |   |-- VideoPlayer.jsx
|   |
|   |-- data/
|   |   |-- courses.js
|   |
|   |-- App.jsx
|   |-- App.css
|   |-- index.css
|   |-- main.jsx
|
|-- backend/
|   |-- prisma/
|   |   |-- migrations/
|   |   |-- schema.prisma
|   |   |-- seed.ts
|   |
|   |-- src/
|   |   |-- categories/
|   |   |-- courses/
|   |   |-- health/
|   |   |-- prisma/
|   |   |-- app.module.ts
|   |   |-- main.ts
|   |
|   |-- prisma7.config.ts
|   |-- package.json
|
|-- docker-compose.yml
|-- index.html
|-- vite.config.js
|-- package.json
|-- package-lock.json
|-- README.md
```

## 5. Pré-requisitos

Para executar a versão completa do projeto, são necessários:

- Node.js e npm instalados em versões compatíveis.
- Git para clonar o repositório.
- Docker Desktop instalado e em execução.
- Um navegador para acessar o frontend.
- Opcionalmente, Insomnia ou outro cliente HTTP para testar a API.

## 6. Instalação

Clone o repositório:

```bash
git clone https://github.com/Bentim-Luccas/react-progweb2.git
```

Acesse a pasta:

```bash
cd react-progweb2
```

Instale as dependências do frontend:

```bash
npm ci
```

Para a versão com backend, acesse a pasta correspondente:

```bash
cd backend
```

Instale as dependências:

```bash
npm install --legacy-peer-deps
```

Após a instalação, retorne à raiz quando necessário:

```bash
cd ..
```

## 7. Configuração do ambiente

O backend utiliza um banco de dados PostgreSQL executado em Docker.

Na pasta `backend/`, crie o arquivo `.env` com a variável:

```env
DATABASE_URL="postgresql://devflix:devflix123@localhost:5433/devflix_db?schema=public"
```

Essa configuração corresponde ao ambiente local de desenvolvimento definido no Docker Compose.

| Parâmetro | Valor |
| --- | --- |
| Usuário | devflix |
| Banco | devflix_db |
| Porta do computador | 5433 |
| Porta do contêiner | 5432 |

As credenciais são utilizadas somente no ambiente acadêmico local.

O arquivo `.env` deve permanecer no `.gitignore`, evitando o versionamento de informações de conexão.

## 8. Execução do projeto

### 8.1. Inicializar o PostgreSQL

Na raiz do projeto, execute:

```bash
docker compose up -d
```

Verifique o contêiner:

```bash
docker compose ps
```

A configuração utiliza PostgreSQL 17 e um volume Docker para persistência dos dados.

### 8.2. Preparar o banco com Prisma

Acesse a pasta do backend:

```bash
cd backend
```

Valide o schema:

```bash
npx prisma validate --config prisma7.config.ts
```

Aplique as migrations existentes:

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

Gere o Prisma Client:

```bash
npx prisma generate --config prisma7.config.ts
```

Execute o seed:

```bash
npx prisma db seed --config prisma7.config.ts
```

O arquivo `prisma7.config.ts` contém a configuração utilizada pelo Prisma ORM 7 neste projeto.

### 8.3. Iniciar o backend

Na pasta `backend/`, execute:

```bash
npm run start:dev
```

A API ficará disponível em:

```text
http://localhost:3000
```

### 8.4. Iniciar o frontend

Abra outro terminal na raiz do projeto:

```bash
npm run dev
```

O frontend normalmente ficará disponível em:

```text
http://localhost:5173
```

Confirme o endereço apresentado pelo Vite.

## 9. Endpoints HTTP

A API NestJS disponibiliza as seguintes rotas:

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/health` | Verifica a conexão com o banco |
| GET | `/categories` | Lista as categorias |
| GET | `/courses` | Lista os cursos com categorias e aulas |
| GET | `/courses/:id` | Consulta um curso por identificador |

A URL base da API é:

```text
http://localhost:3000
```

Nesta etapa, não foram implementados endpoints de cadastro, atualização ou exclusão de cursos.

## 10. Exemplos de requisições e respostas

### Verificar o funcionamento da API

```http
GET http://localhost:3000/health
```

Exemplo de resposta:

```json
{
  "status": "ok",
  "application": "DevFlix API",
  "database": "connected",
  "timestamp": "2026-11-24T22:00:00.000Z"
}
```

O campo `timestamp` representa a data e hora da consulta.

### Listar categorias

```http
GET http://localhost:3000/categories
```

Retorna uma lista JSON das categorias cadastradas.

### Listar cursos

```http
GET http://localhost:3000/courses
```

Retorna os cursos cadastrados, incluindo suas categorias e aulas.

### Consultar um curso específico

```http
GET http://localhost:3000/courses/1
```

O identificador deve corresponder a um curso existente.

## 11. Autenticação e autorização

A versão atual não possui autenticação de usuários.

Não foram implementados:

- Login.
- JWT.
- Controle de sessões.
- Permissões por perfil.
- Restrições de acesso às rotas de consulta.

Os endpoints apresentados são utilizados diretamente no ambiente de desenvolvimento local.

## 12. Tratamento de erros

O backend utiliza mecanismos do NestJS para validar parâmetros e retornar respostas HTTP apropriadas.

### Identificador inválido

Requisição:

```http
GET http://localhost:3000/courses/abc
```

Resultado esperado:

```text
HTTP 400 — Bad Request
```

O `ParseIntPipe` impede que um valor não numérico seja utilizado como identificador.

### Curso inexistente

Requisição:

```http
GET http://localhost:3000/courses/99999
```

Resultado esperado:

```text
HTTP 404 — Not Found
```

O `CoursesService` utiliza `NotFoundException` quando a consulta não encontra o curso.

Falhas de conexão com PostgreSQL também podem provocar erros nas consultas. Nesses casos, é necessário verificar os logs da API e o estado do contêiner.

## 13. Testes

O backend utiliza Vitest para executar testes automatizados.

Foram definidos testes para verificar:

- A listagem dos cursos.
- A consulta de curso por identificador.
- O tratamento de curso inexistente.

Os testes utilizam mocks do PrismaService para simular respostas do banco de dados.

Para executar:

```bash
cd backend
npm run test
```

Os testes do código-base original registraram três arquivos aprovados e cinco testes bem-sucedidos.

Esse resultado deve ser confirmado novamente ao executar o projeto neste repositório.

### Testes manuais

Os endpoints também podem ser testados utilizando o Insomnia.

A sequência recomendada é:

1. Consultar `/health`.
2. Consultar `/categories`.
3. Consultar `/courses`.
4. Consultar `/courses/1`.
5. Consultar um identificador inválido.
6. Consultar um curso inexistente.

## 14. Documentação da API

A documentação básica dos endpoints está apresentada nas seções 9 e 10 deste README.

As rotas são organizadas utilizando os Controllers do NestJS.

Os Controllers recebem as requisições HTTP e delegam o processamento aos Services.

Os Services implementam as regras de consulta e utilizam o PrismaService para acessar o PostgreSQL.

Não foi identificada implementação de Swagger/OpenAPI na versão de referência.

## 15. Modelo de dados

A modelagem do Tutorial 04 utiliza três entidades principais:

```text
Category (1)
    |
    | 1:N
    v
Course (N)
    |
    | 1:N
    v
Lesson (N)
```

### Category

Representa uma categoria de cursos.

Principais campos:

- `id`
- `name`
- `slug`
- `createdAt`
- `updatedAt`

Uma categoria pode possuir vários cursos.

### Course

Representa um curso cadastrado.

Principais campos:

- `id`
- `title`
- `slug`
- `description`
- `thumbnail`
- `published`
- `categoryId`
- `createdAt`
- `updatedAt`

Cada curso pertence a uma categoria e pode possuir várias aulas.

### Lesson

Representa uma aula pertencente a um curso.

Principais campos:

- `id`
- `title`
- `description`
- `videoId`
- `position`
- `courseId`
- `createdAt`
- `updatedAt`

Cada aula pertence a um curso.

Os relacionamentos são definidos em:

```text
backend/prisma/schema.prisma
```

## 16. Regras de negócio

O projeto utiliza regras de integridade definidas pelo Prisma ORM e PostgreSQL.

1. Cada categoria possui um identificador único.
2. O campo `slug` de Category deve ser único.
3. Cada curso pertence a uma categoria existente.
4. O campo `slug` de Course deve ser único.
5. Cada aula pertence a um curso existente.
6. Não é permitido repetir a mesma posição de aula dentro de um curso.
7. Uma categoria com cursos associados não pode ser excluída devido a `onDelete: Restrict`.
8. Quando um curso é excluído, suas aulas são removidas devido a `onDelete: Cascade`.
9. As aulas são ordenadas pela propriedade `position`.
10. As consultas de cursos incluem as categorias e aulas associadas.

A restrição:

```prisma
@@unique([courseId, position])
```

impede que duas aulas de um mesmo curso tenham a mesma posição.

O campo `published` indica a situação de publicação do curso. Entretanto, as consultas atuais não filtram exclusivamente cursos publicados.

## 17. Exercícios e recursos complementares

O Tutorial 04 também implementa o cadastro inicial de informações utilizando Prisma Seed.

O arquivo:

```text
backend/prisma/seed.ts
```

utiliza `upsert()` para inserir ou atualizar registros.

O seed define:

| Curso | Categoria | Aulas |
| --- | --- | --- |
| React para Iniciantes | Desenvolvimento Frontend | 2 |
| Node.js para Iniciantes | Desenvolvimento Backend | 1 |
| Fundamentos de SQL | Banco de Dados | 1 |

Total de registros previstos:

- 3 categorias.
- 3 cursos.
- 4 aulas.

O método `upsert()` permite repetir a execução sem criar registros duplicados para os identificadores únicos configurados.

Para visualizar os dados no Prisma Studio:

```bash
cd backend
npx prisma studio --config prisma7.config.ts
```

### Limitações atuais

- O frontend ainda utiliza dados locais.
- Os favoritos não são persistidos após recarregar a página.
- Não existe autenticação de usuários.
- A API ainda não disponibiliza CRUD completo de cursos e aulas.

## 18. Versionamento e repositório

O código está organizado em um repositório Git utilizado para acompanhamento das atividades da disciplina.

Repositório:

https://github.com/Bentim-Luccas/react-progweb2

Branch principal adotada:

```text
master
```

O histórico de commits registra a evolução desta versão acadêmica.

O código-base foi reutilizado com autorização do colega responsável pela implementação original.

A organização, a documentação, os testes e as eventuais adaptações desta versão devem ser registrados em commits próprios.

## 19. Autoria e créditos

**Repositório acadêmico:** Bentim-Luccas

**GitHub:** https://github.com/Bentim-Luccas

**Implementação original utilizada como base:** Luccas Souza Bentim

**Repositório de origem:** https://github.com/Bentim-Luccas/react-progweb2.git

**Unidade Curricular:** Programação Web II

**Curso:** Tecnólogo em Análise e Desenvolvimento de Sistemas

**Instituição:** Faculdade Senac RJ

**Período:** 2026.2

O projeto foi utilizado como material de estudo com autorização do autor original, mantendo o reconhecimento da origem do código.

## 20. Licença e uso acadêmico

Projeto utilizado para fins acadêmicos, aprendizado e preparação para avaliação e code review na Unidade Curricular de Programação Web II.

O objetivo é estudar o desenvolvimento de interfaces com React, a construção de APIs REST com NestJS e a persistência de dados utilizando Prisma ORM e PostgreSQL.

A reutilização do código-base foi autorizada pelo colega responsável pela implementação original.

Essa autorização não representa, por si só, uma licença pública geral de redistribuição para terceiros.

Antes da entrega, recomenda-se confirmar o funcionamento do projeto, executar os testes e verificar se a documentação corresponde à versão efetivamente implementada.