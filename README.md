# Assignment 1 — Expenses REST API (Pure Node.js)

- **Full Name:** Meirzhan Zhaumytbai
- **Group:** SE-2531
- **Student ID (last digit):** 9
- **Variant:** 9 — Expenses (`/api/expenses`)

## How to Install and Run

    npm install
    npm start
    # or for development with auto-reload
    npm run dev

The server listens on `process.env.PORT` or port `3000` by default (`http://localhost:3000`).

## Endpoints

| Method | Path | Description | curl Example |
| --- | --- | --- | --- |
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/expenses` | List all expenses (optional `?category=<value>`) | `curl http://localhost:3000/api/expenses` |
| GET | `/api/expenses/:id` | Get one expense by ID | `curl http://localhost:3000/api/expenses/11111111-1111-4111-8111-111111111111` |
| POST | `/api/expenses` | Create a new expense | `curl -X POST http://localhost:3000/api/expenses -H "Content-Type: application/json" -d "{\"description\":\"Taxi\",\"amount\":1500,\"category\":\"Transport\",\"date\":\"2026-12-18\"}"` |
| PUT | `/api/expenses/:id` | Replace an expense (all fields required) | `curl -X PUT http://localhost:3000/api/expenses/11111111-1111-4111-8111-111111111111 -H "Content-Type: application/json" -d "{\"description\":\"Dinner\",\"amount\":4000,\"category\":\"Food\",\"date\":\"2026-12-18\"}"` |
| PATCH | `/api/expenses/:id` | Partially update an expense | `curl -X PATCH http://localhost:3000/api/expenses/11111111-1111-4111-8111-111111111111 -H "Content-Type: application/json" -d "{\"amount\":3000}"` |
| DELETE | `/api/expenses/:id` | Delete an expense | `curl -X DELETE http://localhost:3000/api/expenses/11111111-1111-4111-8111-111111111111` |

## AI Usage Statement

Gemini was used to explain the assignment requirements, review architecture decisions, and assist with structuring documentation.
