# jokes-api

A tiny **JSON web API** that returns jokes in different categories.

No dependencies — just Node.js.

## Run

```bash
npm start
# or
npm run dev
```

Server starts on `http://localhost:3000` (or `PORT=...`).

## Endpoints

- `GET /categories`
- `GET /jokes` (all jokes)
- `GET /jokes?category=dad`
- `GET /jokes/random` (random from any category)
- `GET /jokes/random/{category}`

## Example

```bash
curl http://localhost:3000/jokes/random/programming
```
