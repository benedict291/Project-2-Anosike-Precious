# Backend Project 2

A simple Node.js backend API for handling application logic, validating input, and responding to client requests.

## API Endpoints

- `GET /`
  - Returns API status and available endpoints.
- `POST /submit`
  - Accepts a JSON payload with `name`, `email`, and `message`.
  - Validates basic data before returning a response.

## Validation Rules

- `name`: required, string, 2 to 50 characters
- `email`: required, valid email format
- `message`: required, string, 5 to 500 characters

## Getting Started

1. Open a terminal in the project folder.
2. Run the server:
   ```bash
   node server.js
   ```
3. Access the API at `http://localhost:3000/`.

## Example Requests

### GET status

```bash
curl http://localhost:3000/
```

### POST submit

```bash
curl -X POST http://localhost:3000/submit \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","message":"Hello from the API"}'
```

## Notes

This project uses only built-in Node.js modules and does not require external dependencies.
