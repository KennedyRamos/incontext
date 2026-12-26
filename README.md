<div align="center">

# incontext

**Seu dicionário pessoal de inglês, com foco no contexto.**

Guarde palavras e expressões no momento em que as encontra, junto com a pronúncia e a frase onde elas apareceram, e consulte tudo depois com busca instantânea.

[Acessar o app](https://incontext-pi.vercel.app) · [Reportar um problema](https://github.com/KennedyRamos/incontext/issues)

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/Neon-PostgreSQL-00e599?logo=postgresql&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)

<img src="docs/home.png" alt="Lista de palavras do incontext no desktop" width="720" />

<p>
  <img src="docs/login-mobile.png" alt="Tela de entrada no celular" width="200" />
  <img src="docs/home-mobile.png" alt="Lista de palavras no celular" width="200" />
  <img src="docs/palavra-mobile.png" alt="Cadastro de palavra no celular" width="200" />
</p>

</div>

---

## Sobre o projeto

Quem estuda inglês encontra palavras novas o tempo todo: em séries, músicas, textos, no trabalho. O problema é que anotá-las em qualquer lugar, sem a frase de origem, faz o vocabulário se perder e a memorização ficar fraca.

O **incontext** resolve isso com um acervo pessoal rápido de alimentar e rápido de consultar. Cada termo é salvo com tradução, pronúncia, frase de exemplo, tags e status de aprendizado, e a interface é feita para registrar uma palavra nova com o mínimo de cliques possível. A frase de exemplo tem destaque no cartão, porque aprender uma palavra dentro do contexto onde ela foi vista é mais eficiente do que decorá-la isolada.

## Telas

<p align="center">
  <img src="docs/login.png" alt="Tela de entrada no desktop" width="420" />
  <img src="docs/palavra.png" alt="Cadastro de uma palavra no desktop" width="420" />
</p>

## Funcionalidades

- **Login com Google**, via Clerk. Cada pessoa vê apenas as próprias palavras.
- **CRUD completo de termos**: palavra ou expressão, tradução, pronúncia, frase de exemplo, tags e status.
- **Pronúncia escrita** (por exemplo, `/ˌserənˈdɪpɪti/`) e **botão para ouvir a palavra**, usando a voz em inglês do próprio aparelho, sem serviços externos.
- **Status de aprendizado**: `Nova`, `Em aprendizado` e `Dominada`.
- **Busca em tempo real** por palavra, tradução ou tag, com debounce.
- **Filtros** por status e por tag.
- **Tags gerenciadas automaticamente**: tags que deixam de ser usadas são removidas.
- **Atalhos de teclado**: `N` abre o formulário de nova palavra e `/` foca a busca.
- **Dark mode** por padrão, com alternância para o tema claro.
- **Layout responsivo**, pensado para uso no celular e no desktop.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Frontend | React, Vite e TypeScript |
| Estilização | Tailwind CSS v4 e shadcn/ui |
| Autenticação | Clerk (Google OAuth) |
| API | Funções serverless da Vercel (Node.js) |
| Validação | Zod |
| ORM | Drizzle ORM |
| Banco de dados | Neon PostgreSQL (driver HTTP serverless) |
| Áudio | Web Speech API (nativa do navegador) |
| Qualidade | ESLint (TypeScript e React Hooks) |
| Hospedagem | Vercel |

## Arquitetura

```
┌──────────────┐   Bearer token   ┌────────────────────┐        ┌──────────────┐
│  React + Vite│ ───────────────► │ Funções serverless │ ─────► │ Neon Postgres│
│  (navegador) │ ◄─────────────── │   (/api, Vercel)   │ ◄───── │   (Drizzle)  │
└──────┬───────┘      JSON        └─────────┬──────────┘        └──────────────┘
       │                                     │
       │ login com Google                    │ verifica o token
       ▼                                     ▼
   ┌────────┐                          ┌────────┐
   │ Clerk  │ ◄─────────────────────── │ Clerk  │
   └────────┘                          └────────┘
```

1. O usuário entra com a conta Google pelo Clerk.
2. O frontend envia o token da sessão no cabeçalho `Authorization: Bearer` a cada requisição.
3. A API verifica o token no servidor e obtém o `user_id`.
4. Toda consulta ao banco filtra pelo `user_id`, o que isola os dados de cada pessoa.

### Modelo de dados

- **`words`**: palavra, tradução, pronúncia (opcional), frase de exemplo (opcional), status e dono (`user_id`).
- **`tags`**: nome da tag e dono (`user_id`).
- **`word_tags`**: relação muitos-para-muitos entre palavras e tags, com exclusão em cascata.

O status de aprendizado é um enum do PostgreSQL com os valores `new`, `learning` e `mastered`.

## Estrutura do projeto

```
incontext/
├── api/                      # Funções serverless (backend)
│   ├── _lib/
│   │   ├── auth.ts           # Verificação do token do Clerk
│   │   ├── db.ts             # Conexão com o Neon
│   │   ├── schema.ts         # Schema do Drizzle
│   │   ├── validators.ts     # Schemas de validação (Zod)
│   │   ├── words-repo.ts     # Acesso a dados de palavras
│   │   └── tags-repo.ts      # Acesso a dados de tags
│   ├── words/                # Rotas /api/words
│   ├── tags/                 # Rotas /api/tags
│   ├── health.ts
│   └── me.ts
├── docs/                     # Imagens do README
├── public/
│   └── favicon.svg
├── src/                      # Frontend
│   ├── components/           # Componentes de tela e de UI
│   ├── hooks/                # Hooks de dados, busca, voz e atalhos
│   ├── lib/                  # Cliente da API e utilitários
│   ├── providers/            # Tema (claro e escuro)
│   ├── types/                # Tipos compartilhados
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── drizzle.config.ts
├── vite.config.ts
└── package.json
```

## API

Todas as rotas, exceto `/api/health`, exigem autenticação e retornam apenas dados do usuário logado.

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/health` | Verificação de saúde do serviço |
| `GET` | `/api/me` | Identificação do usuário autenticado |
| `GET` | `/api/words` | Listar palavras, com busca e filtros |
| `POST` | `/api/words` | Criar uma palavra |
| `GET` | `/api/words/:id` | Consultar uma palavra |
| `PUT` | `/api/words/:id` | Atualizar uma palavra |
| `DELETE` | `/api/words/:id` | Excluir uma palavra |
| `GET` | `/api/tags` | Listar as tags em uso |
| `DELETE` | `/api/tags/:id` | Excluir uma tag |

## Como rodar localmente

### Pré-requisitos

- Node.js 20 ou superior
- Conta no [Clerk](https://clerk.com) com o login do Google habilitado
- Banco no [Neon](https://neon.tech)
- Conta na [Vercel](https://vercel.com) e a CLI (`npx vercel`)

### Passo a passo

```bash
git clone https://github.com/KennedyRamos/incontext.git
cd incontext
npm install
```

Vincule o projeto à Vercel e baixe as variáveis de ambiente:

```bash
npx vercel link
npx vercel env pull .env.local
```

Crie as tabelas no banco executando o SQL do schema no editor do Neon. A tabela `words` precisa das colunas `id`, `user_id`, `term`, `translation`, `pronunciation`, `example_sentence`, `status`, `created_at` e `updated_at`, além das tabelas `tags` e `word_tags`.

Suba o frontend e a API juntos:

```bash
npx vercel dev
```

O app fica em `http://localhost:3000`.

> **Atenção:** use `vercel dev` em vez de `npm run dev`. O comando `npm run dev` sobe só o frontend, sem as funções da pasta `api/`, e a API recusa requisições vindas da porta 5173.

### Variáveis de ambiente

| Variável | Onde é usada | Descrição |
| --- | --- | --- |
| `DATABASE_URL` | API | Conexão pooled com o Neon |
| `DATABASE_URL_UNPOOLED` | Local (drizzle-kit) | Conexão direta, usada só para o schema |
| `CLERK_SECRET_KEY` | API | Chave secreta do Clerk |
| `CLERK_PUBLISHABLE_KEY` | API | Chave pública do Clerk |
| `VITE_CLERK_PUBLISHABLE_KEY` | Frontend | Chave pública do Clerk exposta ao navegador |
| `AUTHORIZED_PARTIES` | API | Origens permitidas, separadas por vírgula |

Nunca versione o arquivo `.env.local`. O prefixo `VITE_` embute a variável no código do navegador, então ele só deve ser usado em chaves públicas.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npx vercel dev` | Frontend e API em `localhost:3000` |
| `npm run dev` | Apenas o frontend (sem API) |
| `npm run build` | Verifica os tipos e gera o build de produção |
| `npm run lint` | Executa o ESLint |
| `npm run preview` | Serve o build de produção localmente |

## Segurança

- As credenciais do banco e a chave secreta do Clerk existem apenas no backend e nunca chegam ao navegador.
- O token de sessão é verificado no servidor a cada requisição, com `authorizedParties` configurado.
- Todas as consultas filtram pelo `user_id` do token, e não por dados enviados pelo cliente.
- As entradas da API são validadas com Zod.

## Deploy

O deploy é automático pela Vercel:

- `main` publica em produção.
- Demais branches e pull requests geram deploys de preview.

O fluxo de trabalho usa uma branch por assunto, com pull request para `develop` e, depois, de `develop` para `main`. Os commits seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/).

## Próximos passos

- Preencher a pronúncia automaticamente a partir de uma API de dicionário.
- Instância de produção do Clerk, com domínio próprio, para abrir o app ao público.
- Banco separado para os deploys de preview.
- Modo de revisão para praticar as palavras salvas.

## Autor

Feito por **Kennedy Ramos**.

[![GitHub](https://img.shields.io/badge/GitHub-KennedyRamos-181717?logo=github)](https://github.com/KennedyRamos)
