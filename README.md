# ResCash

A personal-finance / cash-flow tracking app built on
[ResilientDB](https://resilientdb.com/): transactions are signed through the
ResVault Chrome extension, stored on ResilientDB, synced into MongoDB, and
served to a React frontend by an Express backend (login, transaction
create/read/update/delete, and summary/category/income/expense reports,
cash-flow and net-worth views).

This repository is a fork; the original project is
[quiet98k/resCash](https://github.com/quiet98k/resCash).

## Architecture

```text
ResVault Chrome extension  (signs transactions, holds the user's keys)
        |
        v
resCash/   React + TypeScript frontend   http://localhost:3000
        |  HTTP to http://localhost:8099 (hardcoded in the frontend source)
        v
backend/   Express API                   http://localhost:8099
        |-- MongoDB            (MONGODB_URI / MONGODB_DB_NAME)
        |-- ResilientDB GraphQL endpoint  (GRAPHQL_URI)
        `-- ResilientDB Crow server       (CROW_SERVER_URI)
              + resilient-node-cache sync of ResilientDB blocks into MongoDB
```

## Important: school-server dependency

The original deployment ran against a UC Davis / ResilientDB school server at
`76.158.247.201` (GraphQL on port 8070, Crow on port 18000, MongoDB on port
27017). **That server was unreachable when checked on 2026-12-30**, so the
full login/transaction flow cannot run against it today. To run the full
stack you need your own MongoDB and ResilientDB deployment and must point
`backend/.env` (and the ResVault extension) at it.

Known hardcoded references to the school server that the `.env` file does
**not** override: `backend/utils/sync.js` (`resilientdb://76.158.247.201:18000`),
`backend/routes/transactionRoutesUpdate.js` (GraphQL endpoint), and
`backend/test-websocke.js` (a manual websocket test script). Update those if
you deploy against a different ResilientDB server.

### Demo fallback (no backend / no school server)

The frontend UI runs on its own — that is the practical way to demo this
project today:

```sh
cd resCash
npm install --legacy-peer-deps
npm start          # http://localhost:3000
```

You can browse the UI, but login and transaction data will not load: those
calls go to the backend at `http://localhost:8099`, which in turn needs
MongoDB, ResilientDB, and the ResVault extension (below).

## Prerequisites (full stack)

1. **Node.js and npm** — see the
   [official guide](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm);
   confirm with `npm -v`.
2. **ResVault Chrome extension** — follow the instructions
   [here](https://blog.resilientdb.com/2023/09/21/ResVault.html) and connect
   it to your ResilientDB GraphQL server (originally `76.158.247.201:8070`).
3. **MongoDB** and a **ResilientDB** deployment (GraphQL + Crow), reachable
   from the backend.

## Running the frontend

The frontend is the Create React App project in `resCash/`. It reads no
environment variables (the backend URL `http://localhost:8099` is hardcoded
in the components), so there is no frontend `.env` to create.

```sh
git clone https://github.com/AlexAlexChen/ResCash.git
cd ResCash/resCash
npm install --legacy-peer-deps   # react-scripts 5 vs React 19 peer deps
npm start                        # http://localhost:3000
```

## Running the backend

The backend is the Express API in `backend/`; it listens on port **8099**
(hardcoded in `backend/server.js`).

```sh
cd ResCash/backend
cp .env.example .env   # then edit .env with your own endpoints
npm install
npm start              # node server.js, http://localhost:8099
```

Required environment variables in `backend/.env` (see `backend/.env.example`):

| Variable | Used for |
| --- | --- |
| `MONGODB_URI` | MongoDB connection URI |
| `MONGODB_DB_NAME` | MongoDB database name (originally `resilientDB`) |
| `GRAPHQL_URI` | ResilientDB GraphQL endpoint, including the `/graphql` suffix |
| `CROW_SERVER_URI` | ResilientDB Crow transactions endpoint, on the same deployment as `GRAPHQL_URI` |

If any of these is missing, the backend now exits immediately with a message
naming the missing variable(s) instead of crashing inside Mongoose. Keep
your real `backend/.env` out of git (it is covered by `.gitignore`); only
`.env.example` is committed.

## Notes

- Start the backend before using login/transactions in the frontend, and
  keep the URIs consistent between `backend/.env` and the ResVault extension.
- `Prototype/` contains the early static HTML prototype pages; the app
  itself is `resCash/` (frontend) plus `backend/` (API).


## Local Demo Mode (no ResilientDB school server)

The school ResilientDB server (`76.158.247.201`) may be unreachable. The app can
still run end-to-end locally against MongoDB only:

1. Start a local MongoDB (e.g. `brew services start mongodb-community`, or any
   `mongod` on `127.0.0.1:27017`).
2. Backend: copy `backend/.env.example` to `backend/.env` and use the
   "Local demo" values at the bottom of that file (local `MONGODB_URI`,
   `DISABLE_RESILIENT_SYNC=true`), then `cd backend && npm install && npm start`
   (port 8099).
3. Frontend: `cd resCash && npm install --legacy-peer-deps && REACT_APP_LOCAL_DEMO=true npm start`
   (port 3000). Use the **Local Demo Login** button, then create/edit/delete
   transactions and view reports — all stored in local MongoDB.

What still needs the ResilientDB server: real ResVault login/on-chain commit,
public-key lookup by transaction ID, and the ResilientDB->MongoDB block sync
(`res_cache`). In local mode those are bypassed, not emulated.
