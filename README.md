# HTTP Server and Routing

## Description
A simple backend server built using Node.js and Express.js.
This project demonstrates HTTP server creation and routing.

## Features
- Home route (/)
- About route (/about)
- Students route (/students)
- Custom 404 error handling for unknown routes

## Technologies Used
- Node.js
- Express.js
- JavaScript

## How to Run

1. Install Node.js.
2. Clone or download this repository.
3. Open the project folder in the terminal.
4. Run:

   npm install

5. Start the server:

   node server.js

6. Open http://localhost:3000 in your browser.

## Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Welcome message |
| GET | /about | Project information |
| GET | /students | Student details |
| GET | /unknown | Returns 404 error |