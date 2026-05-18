# Recipe API

A RESTful API for managing a digital cookbook, built with Node.js, Express, TypeScript, and MongoDB.

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript (through `tsx`)
- **Framework:** Express.js v5
- **Database:** MongoDB (via Mongoose)
- **Logging:** Morgan
- **Configuration:** dotenv

## Features

- Full CRUD operations on recipes
- Category-based filtering (`GET /api/v1/recipes`)
- Schema-level validation with descriptive error messages
- Indexed fields for performant lookups
- Global error handler — no server crashes on bad input
- 3-Tier Architecture: Routes → Controllers → Models
- Async/await throughout — non-blocking I/O
- HTTP request logging in development mode

## Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone [repo-url]
   cd recipe-api
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory:

   ```env
   PORT=8000
   NODE_ENV=development
   DATABASE_URL= Your-mongoDB-databse-url
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## Environment Variables

| Variable       | Required | Description                                | Example                       |
| -------------- | -------- | ------------------------------------------ | ----------------------------- |
| `PORT`         | No       | Port the server listens on (default: 3000) | `8000`                        |
| `NODE_ENV`     | No       | Environment mode                           | `development` \| `production` |
| `DATABASE_URL` | ✅       | MongoDB connection string                  | `mongodb+srv://...`           |

> **Note:** This project uses `tsx --env-file=.env` to ensure environment variables are available before any module runs. Do not rely solely on `dotenv.config()` for variables needed at module initialisation time.

## API Reference

### Base URL: `http://localhost:8000/api/v1`

| Method   | Endpoint       | Description               |
| -------- | -------------- | ------------------------- |
| `GET`    | `/recipes`     | Get all recipes           |
| `GET`    | `/recipes/:id` | Get a single recipe by ID |
| `POST`   | `/recipes`     | Create a new recipe       |
| `PATCH`  | `/recipes/:id` | Partially update a recipe |
| `DELETE` | `/recipes/:id` | Delete a recipe           |

---

### GET `/recipes`

Retrieves all recipes.

**Example request:**

```
GET /api/v1/recipes
```

**Example response:**

```json
{
  "success": true,
  "results": 2,
  "data": [...]
}
```

---

### GET `/recipes/:id`

Retrieves a single recipe by its MongoDB ID.

**Example response:**

```json
{
  "success": true,
  "data": {
    "_id": "665f1a2b3c4d5e6f7a8b9c0d",
    "title": "Classic Jollof Rice",
    "ingredients": [...],
    "instructions": "...",
    "cookingTime": 40,
    "difficulty": "Medium",
    "category": "Dinner",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

---

### POST `/recipes`

Creates a new recipe.

**Request body:**

```json
{
  "title": "Classic Jollof Rice",
  "ingredients": [
    { "name": "Long grain rice", "quantity": "2 cups" },
    { "name": "Tomato paste", "quantity": "3 tbsp" },
    { "name": "Chicken broth", "quantity": "3 cups" }
  ],
  "instructions": "Fry the tomato base, add broth, stir in rice, cover and cook on low heat for 25 minutes.",
  "cookingTime": 40,
  "difficulty": "Medium",
  "category": "Dinner"
}
```

**Example response:** `201 Created`

```json
{
  "success": true,
  "message": "Recipe created successfully",
  "data": { ... }
}
```

---

### PATCH `/recipes/:id`

Partially updates a recipe. Only include the fields you want to change.

**Example request body:**

```json
{
  "cookingTime": 35
}
```

**Example response:** `200 OK`

```json
{
  "success": true,
  "message": "Recipe updated successfully",
  "data": { ... }
}
```

---

### DELETE `/recipes/:id`

Deletes a recipe by ID.

**Example response:** `200 OK`

```json
{
  "success": true,
  "message": "Recipe deleted successfully",
  "data": { ... }
}
```

---

## Recipe Schema

| Field          | Type   | Required | Constraints                              |
| -------------- | ------ | -------- | ---------------------------------------- |
| `title`        | String | ✅       | 3–100 characters                         |
| `ingredients`  | Array  | ✅       | At least one `{ name, quantity }` object |
| `instructions` | String | ✅       | Minimum 10 characters                    |
| `cookingTime`  | Number | ✅       | Positive integer (minutes)               |
| `difficulty`   | String | ✅       | `Easy` \| `Medium` \| `Hard`             |
| `category`     | String | ✅       | See valid categories below               |
| `createdAt`    | Date   | Auto     | Set automatically by Mongoose            |
| `updatedAt`    | Date   | Auto     | Updated automatically by Mongoose        |

**Valid categories:** `Breakfast`, `Lunch`, `Dinner`, `Dessert`, `Snack`, `Beverage`, `Appetizer`, `Soup`, `Salad`, `Other`

## Error Handling

All errors return a consistent JSON shape:

```json
{
  "success": false,
  "message": "Description of the error"
}
```

| Status | Scenario                          |
| ------ | --------------------------------- |
| `400`  | Validation failure / malformed ID |
| `404`  | Recipe or route not found         |
| `409`  | Duplicate key conflict            |
| `500`  | Unexpected server error           |
