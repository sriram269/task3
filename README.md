# Task 3 - Books REST API

A simple REST API built with **Node.js** and **Express.js** to perform CRUD operations on a list of books. Data is stored in an in-memory JavaScript array; no database is required.

## Requirements

- Node.js and npm
- VS Code (or another code editor)
- Postman (optional, for API testing)

## Setup and run

1. Open this project folder in VS Code.
2. Open the terminal in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. You should see:

   ```text
   Books REST API running at http://localhost:3000
   ```

6. Open `http://localhost:3000` in a browser to check that the API is running.

## API endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/books` | Get all books |
| GET | `/books/:id` | Get one book by ID |
| POST | `/books` | Add a new book |
| PUT | `/books/:id` | Update a book by ID |
| DELETE | `/books/:id` | Delete a book by ID |

### Example requests

**1. Get all books**

- Method: `GET`
- URL: `http://localhost:3000/books`

**2. Add a book**

- Method: `POST`
- URL: `http://localhost:3000/books`
- In Postman choose Body -> raw -> JSON:

  ```json
  {
    "title": "Atomic Habits",
    "author": "James Clear"
  }
  ```

**3. Update a book**

- Method: `PUT`
- URL: `http://localhost:3000/books/1`
- Body -> raw -> JSON:

  ```json
  {
    "title": "The Alchemist - Updated",
    "author": "Paulo Coelho"
  }
  ```

**4. Delete a book**

- Method: `DELETE`
- URL: `http://localhost:3000/books/1`

**5. Get one book**

- Method: `GET`
- URL: `http://localhost:3000/books/2`

## Status codes

- `200 OK` - Request completed successfully.
- `201 Created` - A new book was created.
- `400 Bad Request` - Invalid ID or request data.
- `404 Not Found` - Book ID does not exist.
- `500 Internal Server Error` - Unexpected server error.

## Important note

The books are stored in memory. They reset to the initial sample list whenever the server restarts. This is expected because the task does not require a database.

## Concepts demonstrated

REST API, Express routing, HTTP methods, JSON middleware, request/response objects, CRUD operations, and basic error handling.
