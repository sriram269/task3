# Postman testing checklist

Make sure the server is running with `npm start` before testing.

1. **GET all books**
   - `GET http://localhost:3000/books`
   - Expected: `200 OK` and a JSON array.

2. **POST a book**
   - `POST http://localhost:3000/books`
   - Header: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "title": "Atomic Habits",
       "author": "James Clear"
     }
     ```
   - Expected: `201 Created` and the new book with an ID.

3. **GET one book**
   - `GET http://localhost:3000/books/3`
   - Expected: `200 OK` if the POST above was successful.

4. **PUT a book**
   - `PUT http://localhost:3000/books/3`
   - Header: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "title": "Atomic Habits - Revised",
       "author": "James Clear"
     }
     ```
   - Expected: `200 OK` and updated book details.

5. **DELETE a book**
   - `DELETE http://localhost:3000/books/3`
   - Expected: `200 OK` and the deleted book details.

6. **Check not found**
   - `GET http://localhost:3000/books/999`
   - Expected: `404 Not Found`.
