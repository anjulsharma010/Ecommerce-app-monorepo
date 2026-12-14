# Laced Up (monorepo)

Ek Git repo — teen packages:

| Package | Folder | Role |
|---------|--------|------|
| `@laced-up/backend` | `backend/` | REST API |
| `@laced-up/frontend` | `frontend/` | Customer storefront |
| `@laced-up/admin` | `admin/` | Admin dashboard |

## Setup

```bash
npm install
```

Root se saari workspace dependencies install ho jati hain.

## Scripts (root)

```bash
npm run dev:backend
npm run dev:frontend
npm run dev:admin
```

Har package ke apne scripts `backend/package.json`, `frontend/package.json`, `admin/package.json` mein hain.

## Workspace commands

```bash
npm install <pkg> -w @laced-up/backend
npm run <script> -w @laced-up/frontend
```