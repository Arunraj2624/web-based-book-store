# Project Architecture

## Overview

The Book Store application is a full-stack web application built with:
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)

---

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT (BROWSER)                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │              Frontend Application                        │  │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐         │  │
│  │  │ index  │  │register│  │ login  │  │ books  │         │  │
│  │  │ .html  │  │ .html  │  │ .html  │  │ .html  │         │  │
│  │  └────────┘  └────────┘  └────────┘  └────────┘         │  │
│  │      │           │           │          │                │  │
│  │      └───────────┴───────────┴──────────┘                │  │
│  │              │                                            │  │
│  │         ┌────▼────────────────┐                          │  │
│  │         │   JavaScript Files  │                          │  │
│  │         ├────────────────────┤                           │  │
│  │         │ ├─ auth.js         │                           │  │
│  │         │ ├─ books.js        │                           │  │
│  │         │ ├─ cart.js         │                           │  │
│  │         │ └─ api.js          │                           │  │
│  │         └──────────┬─────────┘                           │  │
│  │                    │                                     │  │
│  │         ┌──────────▼────────────┐                        │  │
│  │         │   CSS Styling         │                        │  │
│  │         │ (styles.css)          │                        │  │
│  │         └───────────────────────┘                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                          │                                      │
│                          │ HTTP/FETCH Requests                 │
│                          │ (JSON)                              │
│                          │                                      │
└──────────────────────────┼──────────────────────────────────────┘
                           │
                           │ :5000/api
                           ▼
┌──────────────────────────────────────────────────────────────────┐
│                    SERVER (NODE.JS/EXPRESS)                      │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              Express Routes/Endpoints                  │    │
│  │  ┌──────────────┬──────────────┬────────────────────┐  │    │
│  │  │  /api/auth   │ /api/books   │  /api/orders       │  │    │
│  │  │ register     │ get all      │  create order      │  │    │
│  │  │ login        │ get by id    │  get orders        │  │    │
│  │  │ get user     │ search       │  get order         │  │    │
│  │  │ update user  │ get category │  cancel order      │  │    │
│  │  │              │ create       │  update status     │  │    │
│  │  │              │ update       │                    │  │    │
│  │  │              │ delete       │                    │  │    │
│  │  └──────────────┴──────────────┴────────────────────┘  │    │
│  └───────────────────────────────────────────────────────┘    │
│                          │                                      │
│           ┌──────────────┴──────────────┐                       │
│           │                             │                       │
│      ┌────▼─────────┐         ┌────────▼────────┐              │
│      │ Controllers  │         │   Middleware    │              │
│      ├─────────────┤         ├─────────────────┤              │
│      │ authCtrl    │         │ auth.js         │              │
│      │ bookCtrl    │         │ (JWT verify)    │              │
│      │ orderCtrl   │         │                 │              │
│      └─────┬───────┘         └────────┬────────┘              │
│            │                          │                        │
│            └──────────────┬───────────┘                        │
│                           │                                    │
│                    ┌──────▼────────┐                           │
│                    │  Mongoose      │                           │
│                    │  Models        │                           │
│                    ├───────────────┤                           │
│                    │ User.js       │                           │
│                    │ Book.js       │                           │
│                    │ Order.js      │                           │
│                    └──────┬────────┘                           │
│                           │                                    │
└───────────────────────────┼────────────────────────────────────┘
                            │ MongoDB Driver
                            │
┌───────────────────────────┼────────────────────────────────────┐
│                    DATABASE (MONGODB)                          │
├───────────────────────────┼────────────────────────────────────┤
│                           │                                    │
│        ┌──────────────────┼──────────────────┐                 │
│        ▼                  ▼                  ▼                 │
│    ┌────────┐         ┌────────┐         ┌────────┐            │
│    │ users  │         │ books  │         │ orders │            │
│    │ table  │         │ table  │         │ table  │            │
│    └────────┘         └────────┘         └────────┘            │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## Data Flow

### 1. User Registration/Login Flow

```
User fills form
       │
       ▼
JavaScript validates input
       │
       ▼
Fetch POST /api/auth/register
       │
       ▼
Backend authController.register()
       │
       ├─ Validate input
       ├─ Hash password with bcryptjs
       ├─ Save user to MongoDB
       └─ Generate JWT token
       │
       ▼
Response with token + user data
       │
       ▼
Frontend stores token in localStorage
       │
       ▼
Redirect to books page
```

### 2. Book Browsing Flow

```
User visits /book.html
       │
       ▼
Frontend calls fetch /api/books
       │
       ▼
Backend bookController.getAllBooks()
       │
       ├─ Apply filters (category, search)
       ├─ Apply sorting
       ├─ Apply pagination
       └─ Query MongoDB
       │
       ▼
Response with books array + pagination
       │
       ▼
Frontend renders books in grid
       │
       ▼
User can search/filter locally
```

### 3. Order Creation Flow

```
User clicks "Checkout"
       │
       ▼
Frontend collects cart items from localStorage
       │
       ▼
Fetch POST /api/orders with JWT token
       │
       ▼
Backend middleware verifies JWT
       │
       ▼
Backend orderController.createOrder()
       │
       ├─ Verify all items exist
       ├─ Check stock availability
       ├─ Calculate totals
       ├─ Reduce book stock
       ├─ Save order to MongoDB
       └─ Generate order ID
       │
       ▼
Response with order confirmation
       │
       ▼
Frontend clears cart and redirects
```

---

## Component Structure

### Frontend Components

```
index.html
├── Navigation (shared)
├── Hero section
├── Features section
└── CTA section

register.html
├── Navigation
├── Registration form
│   ├── fullname input
│   ├── email input
│   ├── phone input
│   ├── address textarea
│   ├── password input
│   ├── confirm password input
│   └── submit button
└── Footer

login.html
├── Navigation
├── Login form
│   ├── email input
│   ├── password input
│   ├── remember me checkbox
│   └── submit button
└── Footer

book.html
├── Navigation
├── Search/Filter section
│   ├── search box
│   └── category dropdown
├── Books grid
│   └── Book card (x10)
│       ├── image/emoji
│       ├── title
│       ├── author
│       ├── category badge
│       ├── description
│       ├── rating
│       ├── price
│       └── buttons (add to cart, details)
└── Footer

cart.html
├── Navigation
├── Cart items list
│   └── Cart item (dynamic)
│       ├── image
│       ├── title
│       ├── author
│       ├── price
│       ├── quantity controls
│       └── remove button
├── Order summary sidebar
│   ├── subtotal
│   ├── tax
│   ├── total
│   ├── checkout button
│   └── continue shopping button
└── Footer
```

### Backend API Structure

```
/api
├── /auth
│   ├── POST /register
│   ├── POST /login
│   ├── GET /me
│   └── PUT /update
├── /books
│   ├── GET / (list)
│   ├── GET /:id
│   ├── GET /search
│   ├── GET /category/:category
│   ├── POST / (create)
│   ├── PUT /:id (update)
│   └── DELETE /:id
└── /orders
    ├── POST / (create)
    ├── GET / (user's orders)
    ├── GET /:id
    ├── PUT /:id/cancel
    ├── GET /admin/all
    └── PATCH /:id/status
```

---

## Database Schema

### Users Collection

```
{
  _id: ObjectId,
  fullname: String,
  email: String (unique),
  phone: String,
  address: String,
  password: String (hashed),
  role: String (user/admin),
  createdAt: Date
}
```

### Books Collection

```
{
  _id: ObjectId,
  title: String,
  author: String,
  category: String (enum),
  description: String,
  price: Number,
  stock: Number,
  rating: Number (0-5),
  reviews: Number,
  isbn: String,
  publisher: String,
  pages: Number,
  language: String,
  emoji: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection

```
{
  _id: ObjectId,
  orderId: String (unique),
  userId: ObjectId (ref: User),
  userEmail: String,
  items: [
    {
      bookId: ObjectId,
      title: String,
      author: String,
      price: Number,
      quantity: Number
    }
  ],
  subtotal: Number,
  tax: Number,
  total: Number,
  status: String (enum),
  shippingAddress: String,
  paymentMethod: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## Authentication Flow

```
1. User Registration
   ├─ User submits form
   ├─ Frontend validates
   ├─ POST /api/auth/register
   ├─ Backend hashes password
   ├─ Saves to MongoDB
   ├─ Generates JWT token
   └─ Returns token

2. User Login
   ├─ User submits credentials
   ├─ Frontend validates
   ├─ POST /api/auth/login
   ├─ Backend finds user
   ├─ Compares password hash
   ├─ Generates JWT token
   └─ Returns token

3. Protected Requests
   ├─ Frontend stores token in localStorage
   ├─ Every protected request includes token
   ├─ Backend middleware verifies token
   ├─ If valid, processes request
   └─ If invalid, returns 401/403 error

4. Token Expiration
   ├─ Tokens expire after 7 days
   ├─ User must login again
   ├─ New token is issued
   └─ Cycle repeats
```

---

## File Organization

```
Web-based Book Store/
│
├─ frontend/
│  ├─ index.html
│  ├─ register.html
│  ├─ login.html
│  ├─ book.html
│  ├─ cart.html
│  │
│  ├─ css/
│  │  └─ styles.css (600+ lines, responsive design)
│  │
│  └─ js/
│     ├─ api.js (API client class)
│     ├─ auth.js (authentication logic)
│     ├─ books.js (books management)
│     └─ cart.js (cart operations)
│
├─ backend/
│  ├─ server.js (Express app setup)
│  ├─ seed.js (database seeding)
│  ├─ .env (environment variables)
│  ├─ package.json
│  │
│  ├─ config/
│  │  └─ db.js (MongoDB connection)
│  │
│  ├─ models/
│  │  ├─ User.js (user schema + methods)
│  │  ├─ Book.js (book schema)
│  │  └─ Order.js (order schema)
│  │
│  ├─ controllers/
│  │  ├─ authController.js (auth logic)
│  │  ├─ bookController.js (books CRUD)
│  │  └─ orderController.js (orders logic)
│  │
│  ├─ routes/
│  │  ├─ auth.js (auth endpoints)
│  │  ├─ books.js (books endpoints)
│  │  └─ orders.js (orders endpoints)
│  │
│  ├─ middleware/
│  │  └─ auth.js (JWT verification)
│  │
│  ├─ data/
│  │  └─ books.json (sample books)
│  │
│  ├─ README.md
│  └─ API_ENDPOINTS.md
│
├─ SETUP.md (comprehensive setup guide)
└─ PROJECT_ARCHITECTURE.md (this file)
```

---

## Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | HTML5, CSS3, JavaScript | User interface |
| **Backend** | Node.js, Express.js | API server |
| **Database** | MongoDB, Mongoose | Data persistence |
| **Authentication** | JWT, bcryptjs | User security |
| **Storage** | localStorage | Client-side data |
| **HTTP** | Fetch API | Client-server communication |
| **Dev Tools** | nodemon | Auto-reload development |

---

## Key Features by Component

### Frontend
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Form validation
- ✅ Search and filtering
- ✅ Shopping cart management
- ✅ Order placement
- ✅ Authentication state management

### Backend
- ✅ User registration and authentication
- ✅ JWT token generation and verification
- ✅ RESTful API endpoints
- ✅ Database CRUD operations
- ✅ Error handling and validation
- ✅ Pagination and filtering
- ✅ Stock management
- ✅ Order processing

### Database
- ✅ User data persistence
- ✅ Product catalog
- ✅ Order history
- ✅ Relationships between entities
- ✅ Data validation at schema level

---

## Deployment Considerations

### Frontend
- Static files can be hosted on Netlify, Vercel, or GitHub Pages
- Update API_URL in api.js to production backend
- Minify CSS and JavaScript
- Use CDN for assets

### Backend
- Deploy to Heroku, AWS, DigitalOcean, or similar
- Use environment variables for sensitive data
- Set up MongoDB Atlas for cloud database
- Enable HTTPS/SSL
- Implement rate limiting
- Add logging and monitoring

---

## Future Enhancements

1. **Payment Gateway** - Stripe, PayPal integration
2. **Email Notifications** - Order confirmation, shipment updates
3. **User Reviews** - Product ratings and comments
4. **Wishlist** - Save books for later
5. **Recommendations** - AI-based suggestions
6. **Admin Dashboard** - Analytics and management UI
7. **Inventory Management** - Stock alerts
8. **Multiple Payment Methods** - Credit card, digital wallets
9. **Real-time Updates** - WebSocket for live notifications
10. **Advanced Search** - Faceted search, autocomplete

---

For more details, see:
- [Backend README](./backend/README.md)
- [API Endpoints Reference](./backend/API_ENDPOINTS.md)
- [Setup Guide](./SETUP.md)
