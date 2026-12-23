# 🏗️ Template de Monorepo Full Stack

**Português** | [English](README.en.md)

Ponto de partida para produtos que precisam de clientes Web, PWA e Desktop com uma única API, compartilhando componentes, tipos e lógica de negócio.

Este repositório é um **monorepo full stack** gerenciado por [pnpm workspaces](https://pnpm.io/workspaces) e orquestrado pelo [Turborepo 2.x](https://turbo.build/). A arquitetura de núcleo compartilhado ("Shared Core") mantém a consistência entre todas as aplicações.

## 🚀 Tecnologias (versões estáveis de 2026)

- **Front-end:** [Vue.js 3.5+](https://vuejs.org/) (desestruturação reativa de props + Composition API)
- **Back-end:** [NestJS 11+](https://nestjs.com/) (Node.js v22+)
- **Web e PWA:** [Vite 7.3+](https://vitejs.dev/) + `vite-plugin-pwa`
- **Desktop:** [Electron 39+](https://www.electronjs.org/) com [Electron-Vite 5.0](https://electron-vite.org/)
- **Banco de dados e ORM:** PostgreSQL com [TypeORM](https://typeorm.io/)
- **Estilos:** [Tailwind CSS v4.2+](https://tailwindcss.com/) (motor Lightning CSS)
- **Qualidade do código:** ESLint 9 (Flat Config) + Prettier 3.5
- **Tipagem:** TypeScript 5.9
- **Orquestração:** [Turborepo 2.x](https://turbo.build/)
- **Gerenciador de pacotes:** [pnpm v10.0+](https://pnpm.io/)

## 📦 Aplicações

1. **🌐 Web (`@monorepo/web`):** Cliente para navegador. Lista e cria itens pela API.
2. **📱 PWA (`@monorepo/pwa`):** Cliente instalável, com cache offline dos arquivos, pronto para ser estendido.
3. **💻 Desktop (`@monorepo/desktop`):** Cliente Electron com janela personalizada e métricas do sistema local.
4. **⚙️ API Server (`@monorepo/server`):** API em NestJS com validação, persistência em PostgreSQL e migrations.

### Recurso de exemplo

`items` é um exemplo pequeno que passa por todas as camadas: entidade, migration e endpoints em `apps/server`, tipo compartilhado em `packages/core` e interface em `apps/web`. Use como referência e depois troque pelo seu domínio.

| Método | Rota        | Descrição      |
| :----- | :---------- | :------------- |
| `GET`  | `/`         | Status da API  |
| `GET`  | `/v1/items` | Lista os itens |
| `POST` | `/v1/items` | Cria um item   |

> O template não inclui autenticação. Adicione antes de expor a API.

## 📂 Estrutura do projeto e portas

Cada cliente e o servidor têm uma porta fixa em desenvolvimento:

```text
monorepo/
├── apps/
│   ├── web/               # Aplicação web (porta 3000)
│   ├── pwa/               # Progressive Web App (porta 3001)
│   ├── desktop/           # Aplicação Electron (porta 3002)
│   └── server/            # API em NestJS (porta 3003)
│
└── packages/
    ├── core/              # Lógica de negócio, formatadores e integrações compartilhados
    ├── ui/                # Design system em Vue + componentes com Tailwind
    └── config/            # Configurações de base do ESLint e do TypeScript
```

## 🛠️ Principais scripts

Execute estes comandos na **raiz** do projeto:

| Comando                  | Descrição                                                   |
| :----------------------- | :---------------------------------------------------------- |
| `pnpm dev`               | Inicia a API, Web, PWA e Desktop em desenvolvimento.        |
| `pnpm build`             | Gera a versão de produção de todos os apps.                 |
| `pnpm preview`           | Inicia um servidor local para ver as versões de produção.   |
| `pnpm typecheck`         | Verifica os tipos do TypeScript em todos os apps e pacotes. |
| `pnpm lint`              | Verifica o estilo e as boas práticas do código.             |
| `pnpm format`            | Formata o código com o Prettier.                            |
| `pnpm run desktop:build` | Compila e empacota o instalador do Electron.                |

## ⚙️ Configuração e desenvolvimento

1. **Instale o projeto:**

   ```bash
   pnpm install
   ```

2. **Configure o ambiente:**
   Crie um banco PostgreSQL 13+, copie `.env.example` para `.env` na raiz do projeto e preencha as suas credenciais:

   ```bash
   createdb monorepo_db
   cp .env.example .env
   ```

   As migrations pendentes são executadas quando a API inicia.

3. **Autorize os scripts de build (PNPM 10+):**
   O PNPM 10 exige autorização explícita para o script que baixa o binário do Electron. Se o app desktop não iniciar, execute:

   ```bash
   pnpm rebuild electron --filter @monorepo/desktop
   ```

4. **Configure o editor:**
   Instale as extensões recomendadas em `.vscode/extensions.json`. O workspace usa **Volar** (Vue Official) e **ESLint Flat Config** para mostrar os problemas em tempo real.

## 🏗️ Empacotamento para produção

Para gerar um instalador (por exemplo, `.exe` ou `.dmg`):

```bash
pnpm run desktop:build
```

Os arquivos gerados ficam em `apps/desktop/out/` e `apps/desktop/dist/`.

## 🎨 Design system

Os clientes usam **Tailwind CSS v4** de forma centralizada:

- **`packages/ui/src/style.css`**: Define os tokens de `@theme` e as classes `@utility` compartilhadas (design system).
- **Uso**: Cada app importa esse CSS com `@import "@monorepo/ui/style.css"`.
- **Varredura**: A diretiva `@source` no CSS dos apps faz o Tailwind analisar os componentes Vue compartilhados para gerar as classes:
  ```css
  @source "../../../../packages/ui/src/**/*.vue";
  ```
