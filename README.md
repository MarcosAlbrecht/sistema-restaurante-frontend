# MarcosPizza - Frontend

Interface web de um sistema de gerenciamento de restaurante, criada como
projeto pessoal de estudo. A aplicacao possui fluxos separados para
administradores e funcionarios, permitindo gerenciar o cardapio e acompanhar
pedidos desde a abertura da mesa ate a finalizacao.

## Funcionalidades

- Cadastro e autenticacao de usuarios
- Controle de acesso por perfil (`ADMIN` e `STAFF`)
- Cadastro e listagem de categorias
- Cadastro e listagem de produtos com imagem
- Abertura de pedidos por mesa
- Adicao e remocao de itens do pedido
- Envio do pedido para producao
- Acompanhamento e finalizacao dos pedidos
- Interface responsiva para desktop e dispositivos moveis

## Tecnologias

- [Next.js 16](https://nextjs.org/) com App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) e Radix UI
- [Lucide React](https://lucide.dev/) para icones
- Server Components e Server Actions

## Pre-requisitos

Antes de iniciar, tenha instalado:

- Node.js 20 ou superior
- npm
- Backend do projeto em execucao

Por padrao, o backend utiliza a porta `3333`. As instrucoes de banco de dados,
autenticacao e upload de imagens ficam no projeto [Backend](https://github.com/MarcosAlbrecht/sistema-restaurante-backend.git).

## Variaveis de ambiente

Crie um arquivo `.env.local` na raiz do frontend:

```env
API_URL=http://localhost:3333
```

O arquivo deve ficar ao lado do `package.json`, e nao dentro da pasta `src`.

| Variavel              | Obrigatoria | Descricao                                                   |
| --------------------- | ----------- | ----------------------------------------------------------- |
| `API_URL`             | Sim         | URL base utilizada pelo servidor Next.js para acessar a API |
| `NEXT_PUBLIC_API_URL` | Nao         | Alternativa publica para a URL da API                       |

O projeto prioriza `NEXT_PUBLIC_API_URL` quando as duas variaveis existem.
Como as requisicoes atuais sao intermediadas pelo servidor do Next.js, prefira
usar apenas `API_URL`.

Variaveis iniciadas por `NEXT_PUBLIC_` sao incorporadas ao codigo enviado ao
navegador durante o build. Nunca armazene tokens, senhas ou outros segredos
nelas.

Para acessar o backend a partir de outro dispositivo da rede local, use o IP da
maquina que executa a API:

```env
API_URL=http://192.168.1.10:3333
```

Substitua o IP pelo endereco correto da sua maquina.

## Instalacao

1. Clone o repositorio e entre na pasta do frontend:

```bash
cd frontend
```

2. Instale as dependencias:

```bash
npm install
```

3. Crie o arquivo `.env.local`:

```env
API_URL=http://localhost:3333
```

4. Inicie o backend na porta configurada.

5. Execute o frontend em modo de desenvolvimento:

```bash
npm run dev
```

6. Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando         | Descricao                            |
| --------------- | ------------------------------------ |
| `npm run dev`   | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de producao             |
| `npm run start` | Inicia a aplicacao a partir do build |

Para validar a aplicacao em modo de producao:

```bash
npm run build
npm run start
```

## Perfis de acesso

### Administrador

O usuario `ADMIN` tem acesso ao painel administrativo e pode:

- Visualizar e gerenciar pedidos
- Cadastrar categorias
- Cadastrar produtos e suas imagens
- Finalizar pedidos

### Funcionario

O usuario `STAFF` utiliza o fluxo operacional e pode:

- Abrir um pedido para uma mesa
- Informar o nome do cliente
- Adicionar ou remover itens
- Enviar o pedido para producao

Depois do login, cada usuario e direcionado automaticamente para a area
correspondente ao seu perfil.

## Rotas principais

| Rota                    | Acesso         | Descricao                     |
| ----------------------- | -------------- | ----------------------------- |
| `/login`                | Publico        | Autenticacao                  |
| `/register`             | Publico        | Cadastro de usuario           |
| `/dashboard`            | ADMIN          | Gerenciamento de pedidos      |
| `/dashboard/products`   | ADMIN          | Gerenciamento de produtos     |
| `/dashboard/categories` | ADMIN          | Gerenciamento de categorias   |
| `/staff`                | STAFF ou ADMIN | Abertura de pedidos           |
| `/staff/order/[id]`     | STAFF ou ADMIN | Edicao dos itens de um pedido |

## Estrutura do projeto

```text
src/
|-- actions/          # Server Actions de autenticacao, pedidos e catalogo
|-- app/              # Paginas, layouts e rotas do App Router
|   |-- dashboard/    # Area administrativa
|   |-- staff/        # Area operacional
|   |-- login/
|   `-- register/
|-- components/
|   |-- dashboard/    # Componentes do painel administrativo
|   |-- forms/        # Formularios de autenticacao
|   |-- staff/        # Componentes do fluxo de atendimento
|   `-- ui/           # Componentes reutilizaveis de interface
`-- lib/              # Cliente da API, autenticacao, tipos e utilitarios
```

## Autenticacao

A API retorna um token JWT depois do login. O frontend armazena esse token em
um cookie `httpOnly`, usado no servidor para autenticar as requisicoes.

Em producao, o cookie tambem recebe a opcao `secure`, portanto a aplicacao deve
ser publicada com HTTPS.

## Imagens

As imagens dos produtos sao fornecidas pelo backend por meio do Cloudinary. O
dominio `res.cloudinary.com` esta autorizado em `next.config.ts` para uso com o
componente `next/image`.

## Backend

Este frontend depende da API localizada na pasta `../backend`. Ela foi
desenvolvida com Node.js, Express, Prisma e PostgreSQL e precisa estar em
execucao para que login, produtos, categorias e pedidos funcionem.

## Objetivo

O projeto foi desenvolvido para praticar a construcao de uma aplicacao full
stack, incluindo autenticacao, autorizacao por perfil, integracao com API,
persistencia de dados, upload de imagens e regras de negocio de um restaurante.
