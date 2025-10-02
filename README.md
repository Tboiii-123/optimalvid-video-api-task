
````markdown
# OptimalVid Video API

This is a RESTful API for managing videos with authentication, built with **Express.js**, **TypeScript**, **TypeORM**, and **SQLite**. It includes full CRUD operations, JWT authentication, Swagger documentation, and unit tests.

## Features
- User registration & login
- JWT-based authentication
- Create, read, update, delete videos
- Filtering videos by genre, pagination
- Swagger API documentation
- Unit tests using Jest & Supertest

## Technologies
- Node.js + Express.js
- TypeScript
- TypeORM
- SQLite (for demo)
- Swagger (API docs)
- Jest & Supertest (testing)

## Setup

1. Clone the repository
```bash
git clone https://github.com/your-username/optimalvid-video-api.git
cd optimalvid-video-api
````

2. Install dependencies

```bash
npm install
```

3. Run the app

```bash
npm run dev
```

The server runs on `http://localhost:4000`.

4. Access API documentation
   Open your browser and go to:

```
http://localhost:4000/api-docs
```

## Running Tests

```bash
npm test
```

## API Endpoints

* `/auth/register` - Register a new user
* `/auth/login` - Login and get JWT token
* `/videos` - CRUD operations for videos (requires JWT)

  * POST `/videos` - Create
  * GET `/videos` - Read
  * PUT `/videos/:id` - Update
  * DELETE `/videos/:id` - Delete

## Notes

* SQLite is used for easy setup and testing.
* JWT tokens must be included in the `Authorization` header as `Bearer <token>` for protected routes.
* Swagger documentation is auto-generated from route comments in `src/docs/*.ts`.

```

