# goit-node-rest-api

## Run

1. Install dependencies:

```bash
npm install
```

2. Create `.env` or `.env.local` based on `.env.example`.

3. Fill in PostgreSQL variables:

```env
POSTGRESQL_DB=
POSTGRESQL_USER=
POSTGRESQL_PASSWORD=
POSTGRESQL_HOST=
POSTGRESQL_PORT=5432
```

If both files exist, the app uses `.env.local`. If `.env.local` does not exist, the app uses `.env`.

4. Start the server:

```bash
npm start
```

For development mode:

```bash
npm run dev
```

The server runs on `http://localhost:3000`.
