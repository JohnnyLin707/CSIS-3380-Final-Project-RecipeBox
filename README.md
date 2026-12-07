# My final project --- RecipeBox

## Course: CSIS 3380 - Fall 2026
## Student: Jinran Lin
## Student ID: 300395016

RecipeBox is a small full-stack recipe manager built for the CSIS 3380 final project. It stores a focused collection of 20 dishes from Persian, Chinese, and Japanese cuisines. All interface text, recipe data, code comments, and documentation are in English.

## Stack

- Frontend: React with functional components, hooks, and React Router
- Backend: Express REST API
- Database: MongoDB with Mongoose
- Build tool: Vite

## Features

- Browse all recipes in a responsive card grid
- Filter recipes by any tag, including cuisine and category tags
- Open a detail page with the full ingredient list and numbered method
- Create, edit, and delete recipes
- Pantry Match: enter ingredients you already have and rank recipes by coverage

## Interesting Feature

Pantry Match is the required Interesting Feature. It is a specialized utility, not standard CRUD. The user enters a comma-separated ingredient list, and the API normalizes the text, compares it with every recipe ingredient array, and returns only recipes with at least one match. Results include matched ingredients, missing ingredients, a match count, and a coverage percentage. This feature is documented here and is implemented in `server/routes/recipes.js` and `client/src/components/PantryMatcher.jsx`.

## Project Structure

```text
recipebox/
|-- client/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   `-- styles.css
|   |-- index.html
|   |-- package.json
|   `-- vite.config.js
`-- server/
    |-- models/
    |-- routes/
    |-- scripts/
    |-- .env.example
    |-- index.js
    `-- package.json
```

## Setup

### 1. Start MongoDB

Make sure MongoDB is running locally on port 27017, or set `MONGODB_URI` to your own connection string.

### 2. Set up the server

```bash
cd server
cp .env.example .env
npm install
npm run seed
npm run dev
```

The API runs at `http://localhost:5001`.

### 3. Set up the client

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

The React app runs at `http://localhost:5173`. Vite proxies `/api` requests to the Express server.

### 4. Optional production build

```bash
cd client
npm run build
cd ../server
npm start
```

Express serves the built client from `client/dist` on port 5001.

## API Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/recipes` | Read all recipes, optionally with `?tag=Persian` |
| GET | `/api/recipes/:id` | Read one recipe |
| POST | `/api/recipes` | Create a recipe |
| PUT | `/api/recipes/:id` | Update a recipe |
| DELETE | `/api/recipes/:id` | Delete a recipe |
| POST | `/api/recipes/match` | Run Pantry Match |

## Data Model

```js
{
  title: String,
  ingredients: [String],
  steps: [String],
  tags: [String]
}
```

## Recipe Collection

The seed script creates 20 recipes:

- 7 Persian dishes
- 7 Chinese dishes
- 6 Japanese dishes

The collection stays intentionally small and focused. There is no image upload, login, payment, real-time feature, or complex styling library.
