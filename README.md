# CloudVault API

A RESTful API built with Node.js and Express for managing personal notes and links.

## Features
 **Full CRUD Operations:** Create, read, update, and delete notes and links.
 **Persistent Storage:** Saves items to `data.json` using `fs/promises` so data survives server restarts.
 **Search & Filtering:** Filter items by `search` (`?search=note`) or search titles (`?type=keyword`).
 **Pagination:** Paginate results using `?page=1&limit=10`.
 **Validation & Error Handling:** Input validation middleware, request logger, and centralized `500` error handling.

## Setup & Run
1. Install dependencies:
   bash
   npm install
   
2. Start the server:
   bash
   node server.js
   
   The API runs on `http://localhost:3001`.


