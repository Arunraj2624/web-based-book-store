# Book Store Backend API

A Node.js/Express.js backend server for the Book Store e-commerce application.

## Features

- User authentication (Register, Login)
- JWT token-based authorization
- Book catalog management
- Shopping cart & order management
- Order tracking
- Admin functionality

## Installation

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend root directory:
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookstore
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:5000
```

4. Make sure MongoDB is running on your machine

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Login user
- `GET /me` - Get current user (protected)
- `PUT /update` - Update user profile (protected)

### Books Routes (`/api/books`)
- `GET /` - Get all books with filters (pagination, search, category)
- `GET /:id` - Get book by ID
- `GET /search?q=query` - Search books
- `GET /category/:category` - Get books by category
- `POST /` - Create new book (protected)
- `PUT /:id` - Update book (protected)
- `DELETE /:id` - Delete book (protected)

### Orders Routes (`/api/orders`)
- `POST /` - Create order (protected)
- `GET /` - Get user's orders (protected)
- `GET /:id` - Get order by ID (protected)
- `PUT /:id/cancel` - Cancel order (protected)
- `GET /admin/all` - Get all orders (admin, protected)
- `PATCH /:id/status` - Update order status (admin, protected)

## Request Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "address": "123 Main St",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get All Books
```bash
curl http://localhost:5000/api/books?category=fiction&limit=10&page=1
```

### Create Order (with token)
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "items": [
      {"id": "bookId", "quantity": 2}
    ],
    "shippingAddress": "123 Main St",
    "paymentMethod": "credit_card"
  }'
```

## Database Models

### User Schema
- fullname
- email (unique)
- phone
- address
- password (hashed)
- role (user/admin)
- createdAt

### Book Schema
- title
- author
- category
- description
- price
- stock
- rating
- reviews
- isbn
- publisher
- pages
- language
- emoji
- createdAt
- updatedAt

### Order Schema
- orderId (unique)
- userId
- userEmail
- items []
- subtotal
- tax
- total
- status (pending/confirmed/shipped/delivered/cancelled)
- shippingAddress
- paymentMethod
- createdAt
- updatedAt

## Environment Variables

- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `NODE_ENV` - Environment mode (development/production)
- `CORS_ORIGIN` - Allowed CORS origins

## Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. User registers/logs in and receives a token
2. Token is sent with requests in the `Authorization` header: `Bearer TOKEN`
3. Server verifies token and grants access to protected routes

## Notes

- Password hashing is done using bcryptjs
- Tokens expire after 7 days
- Stock is automatically reduced when orders are placed
- Only authenticated users can place orders
- Admin features are available for admin role users

## Troubleshooting

**MongoDB Connection Error:**
- Make sure MongoDB is running: `mongod`
- Check connection string in .env file

**Port Already in Use:**
- Change PORT in .env file
- Or kill the process using the port

**CORS Errors:**
- Check CORS_ORIGIN in .env matches your frontend URL

## License

ISC
