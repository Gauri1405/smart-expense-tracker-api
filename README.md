# Smart Expense Tracker API

A REST API built using Node.js and Express to manage personal expenses.

## Features

- Add Expense
- View All Expenses
- Filter by Category
- Calculate Total Expenses
- Delete Expense
- Swagger Documentation

## Installation

```bash
npm install
```

## Run Server

```bash
npm run dev
```

## Run Tests

```bash
npm test
```

## Swagger

```
http://localhost:3000/api-docs
```

## API Endpoints

### Add Expense

POST /expenses

### Get All Expenses

GET /expenses

### Filter

GET /expenses?category=Food

### Total

GET /expenses/total

### Total By Category

GET /expenses/total?category=Food

### Delete

DELETE /expenses/:id