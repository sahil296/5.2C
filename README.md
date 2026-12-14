# SIT725 Task 5.2C – MVC + Database (Books Catalogue)

**Student:** Sahil Navin (s223288163)

A read-only Books catalogue built with Node.js + Express + MongoDB (Mongoose), keeping the Week 5 MVC layout.
Requests flow **Route → Controller → Service → Model (MongoDB)**. There is no hardcoded book data in the app code;
the five books from 5.1P are put into MongoDB by `seed.js`, each with an AUD `price` stored as **Decimal128**.

## Project structure
```
server.js                  # Express app, hardcoded MongoDB URI (mongodb://localhost:27017/booksDB)
seed.js                    # Seeds the 5 books (with Decimal128 prices)
models/book.model.js       # Mongoose Book schema
services/books.service.js  # DB queries
controllers/books.controller.js
controllers/index.js
routes/books.routes.js     # Routes only, no logic
public/index.html          # Vanilla HTML/CSS/JS client
```

## Endpoints
- `GET /api/books` → `getAllBooks`
- `GET /api/books/:id` → `getBookById` (404 if the id does not exist)

## How to run
MongoDB must be running locally on port 27017.
```
npm install
npm run seed     # populates booksDB.books
npm start        # http://localhost:3001
```

## UI
- Click **Get all books** → `fetch('/api/books')` → list of `Title Price AUD`.
- Click a book in the list → `fetch('/api/books/:id')` → shows Title, Author, Year, Genre, Summary and Price (AUD) for that one book only.
