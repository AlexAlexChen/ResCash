# Usage

## Prerequisites

1. **Install ResVault Chrome Extension**

   - Follow the instructions [here](https://blog.resilientdb.com/2023/09/21/ResVault.html).
   - Ensure that the ResVault extension is connected to:
     ```
     76.158.247.201:8070
     ```
     _(You may substitute this URI with your own GraphQL server URI if needed.)_

2. **Install Node.js and npm**
   - Refer to the [official guide](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm).
   - Confirm installation by running:
     ```sh
     npm -v
     ```

## Setting Up ResCash

1. **Clone the ResCash Repository**

   ```sh
   git clone https://github.com/quiet98k/resCash
   ```

2. **Navigate to the Root Directory**

   ```sh
   cd resCash
   ```

3. **Set Up the Frontend**

   - Navigate to the frontend directory (same name as the root directory):
     ```sh
     cd resCash
     ```
   - Install dependencies:
     ```sh
     npm install
     ```
   - Start the frontend server:
     ```sh
     npm start
     ```

4. **Set Up the Backend**

   - Open a new terminal and return to the root directory:
     ```sh
     cd resCash
     ```
   - Navigate to the backend directory:
     ```sh
     cd backend
     ```
   - Create a `.env` file with the following configuration:
     ```
     MONGODB_URI=mongodb://76.158.247.201:27017/
     MONGODB_DB_NAME=resilientDB
     GRAPHQL_URI=http://76.158.247.201:8070/graphql
     CROW_SERVER_URI=http://76.158.247.201:18000/v1/transactions
     ```
     - **MONGODB_URI**: MongoDB connection URI (customizable).
     - **MONGODB_DB_NAME**: Database name.
     - **GRAPHQL_URI**: GraphQL server URI (include the `/graphql` suffix).
     - **CROW_SERVER_URI**: Crow server URI (must match the GraphQL URI).
   - Install backend dependencies:
     ```sh
     npm install
     ```
   - Start the backend server:
     ```sh
     npm start
     ```

5. **Access the Application**
   Open your browser and navigate to:
   ```
   http://localhost:3000/
   ```

## Notes

- Ensure all URIs are consistent between `.env` files and the ResVault extension.

## Local Demo Mode (no ResilientDB school server)

The school ResilientDB server (`76.158.247.201`) may be unreachable. The app can
still run end-to-end locally against MongoDB only:

1. Start a local MongoDB (e.g. `brew services start mongodb-community`, or any
   `mongod` on `127.0.0.1:27017`).
2. Backend: copy `backend/.env.example` to `backend/.env` (it sets
   `DISABLE_RESILIENT_SYNC=true` and a local `MONGODB_URI`), then
   `cd backend && npm install && npm start` (port 8099).
3. Frontend: `cd resCash && npm install --legacy-peer-deps && REACT_APP_LOCAL_DEMO=true npm start`
   (port 3000). Use the **Local Demo Login** button, then create/edit/delete
   transactions and view reports — all stored in local MongoDB.

What still needs the ResilientDB server: real ResVault login/on-chain commit,
public-key lookup by transaction ID, and the ResilientDB->MongoDB block sync
(`res_cache`). In local mode those are bypassed, not emulated.
