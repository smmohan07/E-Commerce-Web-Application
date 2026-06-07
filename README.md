# E-Commerce Web Application

A basic full-stack online store with product catalog, cart, checkout, user authentication, admin product management, and order tracking.

## Features

- Product catalog with CRUD for Admins
- User login with role-based access (Admin/User)
- Add to cart, checkout, and order history
- REST API backend using Express and MongoDB
- React frontend for shopping and order tracking

## Setup

1. Install dependencies for backend and frontend:
   - `cd server && npm install`
   - `cd ../client && npm install`

2. Create a `.env` file in `server/` based on `.env.example`.
3. Seed an admin user:
   - `cd server && npm run seed`

4. Start backend and frontend:
   - Backend: `cd server && npm run dev`
   - Frontend: `cd client && npm start`

## Backend API

- `POST /api/users/login` - authenticate user
- `GET /api/products` - list products
- `POST /api/products` - create product (Admin)
- `PUT /api/products/:id` - update product (Admin)
- `DELETE /api/products/:id` - delete product (Admin)
- `GET /api/orders` - list all orders (Admin) or user orders
- `POST /api/orders` - create new order

## Notes

- Use MongoDB Atlas or local MongoDB.
- Admin credentials can be seeded manually in the database.
- Frontend stores an access token in local storage.
