# Express.js CRUD API

A RESTful CRUD API built with **Express.js** and **MongoDB** (Mongoose) for managing users.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js v5
- **Database:** MongoDB Atlas (Mongoose ODM)
- **Dev Tools:** Nodemon, dotenv

## Project Structure

```
├── config/
│   └── db.js                  # MongoDB connection
├── controllers/
│   └── user.controller.js     # Request handlers
├── models/
│   └── user.model.js          # Mongoose schema
├── routes/
│   └── user.route.js          # API route definitions
├── .env                       # Environment variables
├── .gitignore
├── index.js                   # App entry point
└── package.json
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ratuhin1122/Express-js-CRUD-.git
cd Express-js-CRUD-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
```

### 4. Run the server

```bash
npm run dev
```

Server will start at `http://localhost:3000`

## API Endpoints

| Method   | Endpoint                 | Description          |
| -------- | ------------------------ | -------------------- |
| `GET`    | `/`                      | Health check         |
| `GET`    | `/api/users`             | Get all users        |
| `GET`    | `/api/user/:userName`    | Get user by username |
| `POST`   | `/api/create`            | Create a new user    |
| `PUT`    | `/api/update/:userName`  | Update a user        |
| `DELETE` | `/api/delete/:userName`  | Delete a user        |

### Request Body (POST / PUT)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "userName": "johndoe"
}
```

### Response Format

```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [...]
}
```

## User Schema

| Field      | Type     | Required | Unique |
| ---------- | -------- | -------- | ------ |
| `name`     | String   | ✅       | ❌     |
| `email`    | String   | ✅       | ✅     |
| `userName` | String   | ✅       | ✅     |
| `createdAt`| Date     | Auto     | ❌     |
| `updatedAt`| Date     | Auto     | ❌     |

## License

ISC
