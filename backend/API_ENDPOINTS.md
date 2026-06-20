# API Endpoints Reference

## Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "fullname": "John Doe",
  "email": "john@example.com",
  "phone": "123-456-7890",
  "address": "123 Main St",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullname": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "address": "123 Main St",
    "role": "user"
  }
}
```

---

### 2. Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123",
  "rememberMe": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullname": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "rememberMe": true
}
```

---

### 3. Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullname": "John Doe",
    "email": "john@example.com",
    "phone": "123-456-7890",
    "address": "123 Main St",
    "role": "user"
  }
}
```

---

### 4. Update User Profile
**PUT** `/auth/update`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
```

**Request Body:**
```json
{
  "fullname": "John Doe Updated",
  "phone": "987-654-3210",
  "address": "456 Oak Ave"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User updated successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "fullname": "John Doe Updated",
    "email": "john@example.com",
    "phone": "987-654-3210",
    "address": "456 Oak Ave",
    "role": "user"
  }
}
```

---

## Books Endpoints

### 1. Get All Books
**GET** `/books`

**Query Parameters:**
- `category` (optional): fiction, science, history, biography, technology
- `search` (optional): Search term for title/author
- `sort` (optional): Sort field (default: createdAt)
- `limit` (optional): Items per page (default: 10)
- `page` (optional): Page number (default: 1)

**Example:**
```
GET /books?category=fiction&search=gatsby&limit=10&page=1
```

**Response:**
```json
{
  "success": true,
  "books": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "category": "fiction",
      "price": 12.99,
      "description": "A classic American novel...",
      "rating": 4.8,
      "reviews": 245,
      "stock": 15,
      "isbn": "978-0743273565",
      "publisher": "Scribner",
      "pages": 180,
      "language": "English",
      "emoji": "📖"
    }
  ],
  "pagination": {
    "total": 25,
    "pages": 3,
    "currentPage": 1,
    "limit": 10
  }
}
```

---

### 2. Get Single Book
**GET** `/books/:id`

**Example:**
```
GET /books/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "success": true,
  "book": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "category": "fiction",
    "price": 12.99,
    "description": "A classic American novel...",
    "rating": 4.8,
    "reviews": 245,
    "stock": 15,
    "isbn": "978-0743273565",
    "publisher": "Scribner",
    "pages": 180,
    "language": "English",
    "emoji": "📖"
  }
}
```

---

### 3. Search Books
**GET** `/books/search`

**Query Parameters:**
- `q` (required): Search query

**Example:**
```
GET /books/search?q=gatsby
```

**Response:**
```json
{
  "success": true,
  "results": 1,
  "books": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "price": 12.99
    }
  ]
}
```

---

### 4. Get Books by Category
**GET** `/books/category/:category`

**Example:**
```
GET /books/category/fiction
```

**Response:**
```json
{
  "success": true,
  "category": "fiction",
  "count": 5,
  "books": [...]
}
```

---

### 5. Create Book (Admin)
**POST** `/books`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN_HERE
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Book",
  "author": "Author Name",
  "category": "fiction",
  "description": "Book description",
  "price": 19.99,
  "stock": 10,
  "isbn": "978-1234567890",
  "publisher": "Publisher Name",
  "pages": 300,
  "language": "English",
  "emoji": "📖"
}
```

---

### 6. Update Book (Admin)
**PUT** `/books/:id`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN_HERE
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated Title",
  "price": 24.99,
  "stock": 20
}
```

---

### 7. Delete Book (Admin)
**DELETE** `/books/:id`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN_HERE
```

**Response:**
```json
{
  "success": true,
  "message": "Book deleted successfully"
}
```

---

## Orders Endpoints

### 1. Create Order
**POST** `/orders`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json
```

**Request Body:**
```json
{
  "items": [
    {
      "id": "507f1f77bcf86cd799439011",
      "quantity": 2
    },
    {
      "id": "507f1f77bcf86cd799439012",
      "quantity": 1
    }
  ],
  "shippingAddress": "123 Main St, City, State 12345",
  "paymentMethod": "credit_card"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "orderId": "ORD-1624534800000",
    "userId": "507f1f77bcf86cd799439011",
    "userEmail": "john@example.com",
    "items": [
      {
        "bookId": "507f1f77bcf86cd799439011",
        "title": "The Great Gatsby",
        "author": "F. Scott Fitzgerald",
        "price": 12.99,
        "quantity": 2
      }
    ],
    "subtotal": 25.98,
    "tax": 2.60,
    "total": 28.58,
    "status": "pending",
    "shippingAddress": "123 Main St, City, State 12345",
    "paymentMethod": "credit_card",
    "createdAt": "2024-06-20T10:00:00.000Z"
  }
}
```

---

### 2. Get User Orders
**GET** `/orders`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "orders": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "orderId": "ORD-1624534800000",
      "userEmail": "john@example.com",
      "subtotal": 25.98,
      "tax": 2.60,
      "total": 28.58,
      "status": "pending",
      "createdAt": "2024-06-20T10:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Single Order
**GET** `/orders/:id`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response:**
```json
{
  "success": true,
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "orderId": "ORD-1624534800000",
    "userId": {
      "_id": "507f1f77bcf86cd799439011",
      "fullname": "John Doe",
      "email": "john@example.com"
    },
    "items": [...],
    "subtotal": 25.98,
    "tax": 2.60,
    "total": 28.58,
    "status": "pending",
    "shippingAddress": "123 Main St",
    "createdAt": "2024-06-20T10:00:00.000Z"
  }
}
```

---

### 4. Cancel Order
**PUT** `/orders/:id/cancel`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Response:**
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "orderId": "ORD-1624534800000",
    "status": "cancelled"
  }
}
```

---

### 5. Get All Orders (Admin)
**GET** `/orders/admin/all`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN_HERE
```

**Response:**
```json
{
  "success": true,
  "count": 15,
  "orders": [...]
}
```

---

### 6. Update Order Status (Admin)
**PATCH** `/orders/:id/status`

**Headers:**
```
Authorization: Bearer ADMIN_TOKEN_HERE
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "shipped"
}
```

**Valid Statuses:**
- pending
- confirmed
- shipped
- delivered
- cancelled

**Response:**
```json
{
  "success": true,
  "message": "Order status updated successfully",
  "order": {
    "_id": "507f1f77bcf86cd799439013",
    "orderId": "ORD-1624534800000",
    "status": "shipped",
    "updatedAt": "2024-06-20T10:30:00.000Z"
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "All fields are required"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid email or password"
}
```

### 403 Forbidden
```json
{
  "error": "Invalid or expired token"
}
```

### 404 Not Found
```json
{
  "error": "Book not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

---

## Authentication Token

All protected endpoints require the `Authorization` header with JWT token:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Tokens expire after 7 days.

---

## Rate Limiting

Currently, no rate limiting is implemented. For production, implement rate limiting middleware.

---

## Examples using JavaScript Fetch

### Login and Get Token
```javascript
const loginResponse = await fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
});

const data = await loginResponse.json();
const token = data.token;
```

### Use Token in Protected Request
```javascript
const ordersResponse = await fetch('http://localhost:5000/api/orders', {
  method: 'GET',
  headers: { 'Authorization': `Bearer ${token}` }
});

const orders = await ordersResponse.json();
```

---

## CORS

CORS is enabled for the following origins (configurable in `.env`):
- http://localhost:3000
- http://localhost:5000

For additional origins, update `CORS_ORIGIN` in `.env`

---

For more details, see the [Backend README](./backend/README.md) and [SETUP.md](./SETUP.md)
