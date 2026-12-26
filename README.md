# Student Management REST API

A lightweight RESTful API built with **Node.js** and **Express.js** for managing student records (CRUD operations) with input validation and structured error handling.

## Features

- Full CRUD endpoints (`GET`, `POST`, `PUT`, `DELETE`) for student records
- Request validation middleware (`parseStudentId` and `validateStudentPayload`)
- Custom error handling for malformed JSON (`400`), missing routes/records (`404`), and server errors (`500`)

## Tech Stack

- Node.js
- Express.js

## Setup & Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/nardos-tesfaye/student-management-api
   cd student-management-api
   ```
