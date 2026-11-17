# Achados e Perdidos — Front-end

Template do minicurso **Deploy gratuito** (ETAL). Front-end em React + Vite que consome a [API de achados e perdidos](../api-deploy-free-minicurso-etal).

## Pré-requisitos

Git e Node.js 20+. A API precisa estar rodando (veja o README dela).

## Rodando localmente

```bash
cp .env.example .env
npm install
npm run dev
```

Abra http://localhost:5173.

## Variáveis de ambiente

| Nome | Exemplo | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8000` | URL base da API, sem barra no final |

> Variáveis `VITE_*` são embutidas no JavaScript no momento do **build** — nunca coloque segredos nelas.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Serve o `dist/` localmente |
