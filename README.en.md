# 🏗️ Modern Fullstack Monorepo Template

[Português](README.md) | **English**

A starting point for products that need Web, PWA and Desktop clients backed by a single API, with shared components, types and business logic.

This repository is a **Fullstack Monorepo** managed by [pnpm workspaces](https://pnpm.io/workspaces) and orchestrated by [Turborepo 2.x](https://turbo.build/). It follows a "Shared Core" architecture to keep every distribution target consistent.

## 🚀 Tech Stack (2026 Stable)

- **Frontend Framework:** [Vue.js 3.5+](https://vuejs.org/) (Reactive Props Destructuring + Composition API)
- **Backend Framework:** [NestJS 11+](https://nestjs.com/) (Node.js v22+)
- **Web & PWA Distribution:** [Vite 7.3+](https://vitejs.dev/) + `vite-plugin-pwa`
- **Desktop Distribution:** [Electron 39+](https://www.electronjs.org/) via [Electron-Vite 5.0](https://electron-vite.org/)
- **Database & ORM:** PostgreSQL with [TypeORM](https://typeorm.io/)
- **Styling:** [Tailwind CSS v4.2+](https://tailwindcss.com/) (Lightning CSS engine)
- **Code Quality:** ESLint 9 (Flat Config) + Prettier 3.5
- **Type Safety:** TypeScript 5.9
- **Orchestration:** [Turborepo 2.x](https://turbo.build/)
- **Package Manager:** [pnpm v10.0+](https://pnpm.io/)

## 📦 Applications

1. **🌐 Web (`@monorepo/web`):** Browser client. Lists and creates items through the API.
2. **📱 PWA (`@monorepo/pwa`):** Installable client with offline asset caching, ready to be extended.
3. **💻 Desktop (`@monorepo/desktop`):** Electron client with a custom window and local system metrics.
4. **⚙️ API Server (`@monorepo/server`):** NestJS API with validation, PostgreSQL persistence and migrations.

### Example resource

`items` is a small example that crosses every layer: entity, migration and endpoints in `apps/server`, shared type in `packages/core` and interface in `apps/web`. Use it as a reference, then replace it with your own domain.

| Method | Route       | Description    |
| :----- | :---------- | :------------- |
| `GET`  | `/`         | API status     |
| `GET`  | `/v1/items` | List all items |
| `POST` | `/v1/items` | Create an item |

> The template does not include authentication. Add it before exposing the API.

## 📂 Project Structure & Ports

To ensure a seamless development experience, ports are strictly typed for each client and the server:

```text
monorepo/
├── apps/
│   ├── web/               # Web Application (Port 3000)
│   ├── pwa/               # Progressive Web App (Port 3001)
│   ├── desktop/           # Electron Application (Port 3002)
│   └── server/            # NestJS API (Port 3003)
│
└── packages/
    ├── core/              # Shared business logic, UI formatters, integrations
    ├── ui/                # Shared Vue Design System + Tailwind Components
    └── config/            # Centralized ESLint and TypeScript base configs
```

## 🛠️ Main Scripts

Run these commands from the **root** of the project:

| Command                  | Description                                                             |
| :----------------------- | :---------------------------------------------------------------------- |
| `pnpm dev`               | Parallel development for the API, Web, PWA and Desktop.                 |
| `pnpm build`             | Orchestrates a production-ready build for all targets.                  |
| `pnpm preview`           | Starts a local server to preview production builds of all applications. |
| `pnpm typecheck`         | Validates TypeScript logic across all apps and packages.                |
| `pnpm lint`              | Audits code for style and best practice violations.                     |
| `pnpm format`            | Enforces consistent formatting via Prettier.                            |
| `pnpm run desktop:build` | Compiles and packages the Electron production installer.                |

## ⚙️ Setup & Development

1. **Initialize Project:**

   ```bash
   pnpm install
   ```

2. **Environment Configuration:**
   Create a PostgreSQL 13+ database, then copy `.env.example` to `.env` at the root of the project and fill in your credentials:

   ```bash
   createdb monorepo_db
   cp .env.example .env
   ```

   Pending migrations run automatically when the API starts.

3. **Grant Build Permissions (PNPM 10+):**
   PNPM 10 requires explicit authorization for the Electron binary download script. If the desktop app fails to start, run:

   ```bash
   pnpm rebuild electron --filter @monorepo/desktop
   ```

4. **Editor Setup:**
   Install the recommended extensions defined in `.vscode/extensions.json`. The workspace is configured with **Volar** (Vue Official) and **ESLint Flat Config** for real-time feedback.

## 🏗️ Production Packaging

To generate a standalone installer (e.g., `.exe`, `.dmg`):

```bash
pnpm run desktop:build
```

The resulting artifacts will be available in `apps/desktop/out/` and `apps/desktop/dist/`.

## 🎨 Design System Strategy

The clients use **Tailwind CSS v4** with a centralized approach:

- **`packages/ui/src/style.css`**: Defines the shared `@theme` tokens and `@utility` classes (Design System).
- **Consumption**: Each app imports this CSS via `@import "@monorepo/ui/style.css"`.
- **Scanning**: The `@source` directive in the apps' CSS ensures Tailwind scans the shared Vue components for JIT class generation:
  ```css
  @source "../../../../packages/ui/src/**/*.vue";
  ```
