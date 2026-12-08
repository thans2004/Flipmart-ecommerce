# Flipmart — MERN E-Commerce Application

A responsive full-stack shopping application inspired by the supplied Flipmart reference. Frontend and backend are maintained in separate folders.

## Features

- Product catalogue with 50 seeded demo products, search, category filters and sorting
- Product detail pages and persistent shopping cart
- Customer registration/login with JWT and bcrypt password hashing
- Checkout with shipping address and Cash on Delivery demo flow
- Customer order history
- Admin dashboard: create, edit and delete products; view orders and update order status
- Role-protected admin routes and API endpoints
- Responsive modern storefront UI

## Requirements

- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## 1. Configure backend

Open a terminal in `backend`:

```bash
npm install
```

Edit `backend/.env` before running. Set a private, long `JWT_SECRET`, your MongoDB connection string, and your own admin email/password. The included admin credentials are demo placeholders and must be changed before deployment.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/flipmart
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Flipmart Admin
ADMIN_EMAIL=admin@flipmart.com
ADMIN_PASSWORD=ChangeMe123!
```

Create the admin and insert the sample products (run once):

```bash
npm run seed
```

Start the API:

```bash
npm run dev
```

API health check: `http://localhost:5000/api/health`

## 2. Configure frontend

Open a second terminal in `frontend`:

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). If the backend runs elsewhere, update `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Demo admin login

Use the values you set in `backend/.env` (`ADMIN_EMAIL` and `ADMIN_PASSWORD`). The seed script creates the admin account using those values. Change the default demo password before using this outside local development.

## Main API routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register customer |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Customer/Admin | Current user |
| GET | `/api/products` | Public | List/search/filter products |
| GET | `/api/products/:id` | Public | Product detail |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/orders` | Customer | Place order |
| GET | `/api/orders/my` | Customer | My orders |
| GET | `/api/orders` | Admin | All orders |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |

## Folder structure

## Important notes

- Both `.env` files are excluded from Git by `.gitignore`. Keep secrets private; never commit real credentials.
- The frontend uses remote Unsplash images for demo product photography. An internet connection is required for those images.
- This is a learning/demo project. Payment gateway integration, production-grade inventory transactions, email notifications, image uploads, rate limiting, and deployment hardening are not included.
