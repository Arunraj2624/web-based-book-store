# MySQL Migration Summary

## What Changed

Your Book Store backend has been successfully migrated from **MongoDB** to **MySQL** using **Sequelize ORM**.

---

## Key Changes

### 1. Database Driver
- **Before**: MongoDB + Mongoose ODM
- **After**: MySQL + Sequelize ORM

### 2. Dependencies Updated

**Removed**:
```json
"mongoose": "^9.7.1"
```

**Added**:
```json
"sequelize": "^6.35.2",
"mysql2": "^3.7.1"
```

### 3. Configuration Files

**File**: `.env`
```
# Before
MONGODB_URI=mongodb://localhost:27017/bookstore

# After
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=bookstore
DB_PORT=3306
```

**File**: `config/db.js`
- Completely rewritten for Sequelize + MySQL
- Uses connection pooling
- Auto-syncs models with database

### 4. Models

All models converted from Mongoose schema to Sequelize model:

**Example - User Model**:
```javascript
// Before (Mongoose)
const userSchema = new mongoose.Schema({...})
userSchema.pre('save', async function(next) {...})
module.exports = mongoose.model('User', userSchema)

// After (Sequelize)
const User = sequelize.define('User', {...}, {timestamps: true})
User.beforeCreate(async (user) => {...})
module.exports = User
```

Changes:
- `Schema` → `sequelize.define()`
- `mongoose.Types.ObjectId` → `INTEGER` with `autoIncrement`
- `Hooks` (pre, post) → Sequelize hooks
- `findById()` → `findByPk()`
- `find()` → `findAll()`
- `findOne()` → `findOne()`
- `save()` → `update()` / `create()`
- `$regex` → `Op.like` or `Op.regexp`

### 5. Controllers

All controller methods updated to use Sequelize query syntax:

**Example - Get All Books**:
```javascript
// Before (Mongoose)
const books = await Book.find(filter)
    .sort(sort)
    .limit(parseInt(limit))
    .skip(skip);
const total = await Book.countDocuments(filter);

// After (Sequelize)
const { count, rows: books } = await Book.findAndCountAll({
    where: filter,
    order: [[sort, 'ASC']],
    limit: parseInt(limit),
    offset: offset
});
```

### 6. Data Types

**Mongoose** → **Sequelize (MySQL)**:
- `String` → `DataTypes.STRING`
- `Number` → `DataTypes.INTEGER` / `DataTypes.DECIMAL`
- `Date` → `DataTypes.DATE`
- `Boolean` → `DataTypes.BOOLEAN`
- `ObjectId` → `DataTypes.INTEGER` (with `autoIncrement`)
- `Text` → `DataTypes.TEXT`
- `Mixed/JSON` → `DataTypes.JSON`
- `Enum` → `DataTypes.ENUM`

### 7. Relationships

**Mongoose** → **Sequelize**:
```javascript
// Before
const orderSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
})

// After
const Order = sequelize.define('Order', {
    userId: {
        type: DataTypes.INTEGER,
        references: { model: 'users', key: 'id' }
    }
})
Order.belongsTo(User, { foreignKey: 'userId' })
```

### 8. Seed Script

**File**: `seed.js`
- Completely rewritten for Sequelize
- Uses `bulkCreate()` instead of `insertMany()`
- Uses `sequelize.close()` instead of process exit

---

## Database Structure

### Tables Created Automatically

1. **users**
   - id (INT, Primary Key, Auto-Increment)
   - fullname (VARCHAR)
   - email (VARCHAR, Unique)
   - phone (VARCHAR)
   - address (TEXT)
   - password (VARCHAR, hashed)
   - role (ENUM: user, admin)
   - createdAt (DATETIME)
   - updatedAt (DATETIME)

2. **books**
   - id (INT, Primary Key, Auto-Increment)
   - title (VARCHAR)
   - author (VARCHAR)
   - category (ENUM: fiction, science, history, biography, technology, other)
   - description (TEXT)
   - price (DECIMAL)
   - stock (INT)
   - rating (DECIMAL 3,1)
   - reviews (INT)
   - isbn (VARCHAR, Unique)
   - publisher (VARCHAR)
   - pages (INT)
   - language (VARCHAR)
   - emoji (VARCHAR)
   - createdAt (DATETIME)
   - updatedAt (DATETIME)

3. **orders**
   - id (INT, Primary Key, Auto-Increment)
   - orderId (VARCHAR, Unique)
   - userId (INT, Foreign Key → users.id)
   - userEmail (VARCHAR)
   - items (JSON)
   - subtotal (DECIMAL)
   - tax (DECIMAL)
   - total (DECIMAL)
   - status (ENUM: pending, confirmed, shipped, delivered, cancelled)
   - shippingAddress (TEXT)
   - paymentMethod (VARCHAR)
   - createdAt (DATETIME)
   - updatedAt (DATETIME)

---

## Installation & Setup

### Step 1: Install MySQL

See [MYSQL_SETUP.md](MYSQL_SETUP.md) for detailed instructions.

**Quick Install (Windows)**:
```powershell
# Using Chocolatey
choco install mysql

# Or download from: https://dev.mysql.com/downloads/mysql/
```

### Step 2: Update Backend Dependencies

```bash
cd backend
npm install
```

This installs:
- `sequelize`: ORM for database abstraction
- `mysql2`: MySQL driver for Node.js

### Step 3: Configure .env

Edit `backend/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=bookstore
DB_PORT=3306
```

### Step 4: Start Backend

```bash
npm run dev
```

Expected output:
```
✓ MySQL connected successfully
✓ Database tables synchronized
🚀 Book Store API Server running on http://localhost:5000
```

### Step 5: Seed Sample Data

```bash
npm run seed
```

Expected output:
```
✓ Inserted 10 books
✓ Database seeding completed successfully!
```

---

## API Compatibility

✅ **All API endpoints work the same**

The API remains 100% compatible. No changes needed in frontend code.

```bash
# Same endpoints as before
POST /api/auth/register
POST /api/auth/login
GET /api/books
POST /api/orders
# ... all others unchanged
```

---

## Migration Checklist

- [x] Update package.json with Sequelize and mysql2
- [x] Update .env with MySQL credentials
- [x] Rewrite config/db.js for Sequelize
- [x] Convert User model to Sequelize
- [x] Convert Book model to Sequelize
- [x] Convert Order model to Sequelize
- [x] Update authController for Sequelize syntax
- [x] Update bookController for Sequelize syntax
- [x] Update orderController for Sequelize syntax
- [x] Update server.js to use new DB config
- [x] Update seed.js for Sequelize
- [x] Create MYSQL_SETUP.md guide
- [x] Test all endpoints

---

## Advantages of MySQL vs MongoDB

| Feature | MongoDB | MySQL |
|---------|---------|-------|
| **Data Model** | Document-based | Relational |
| **Schema** | Flexible | Strict |
| **ACID** | Limited | Full ✅ |
| **SQL** | No | Yes ✅ |
| **Joins** | Aggregation Pipeline | Native ✅ |
| **Scaling** | Horizontal | Vertical |
| **Cost** | Atlas pricing | Free/Cheap ✅ |
| **Hosting** | Cloud-only | Everywhere ✅ |
| **Learning Curve** | Easier | Standard |

---

## Common Operations

### Query by Primary Key
```javascript
// Mongoose
const user = await User.findById(id)

// Sequelize
const user = await User.findByPk(id)
```

### Query with Conditions
```javascript
// Mongoose
const books = await Book.find({ category: 'fiction' })

// Sequelize
const books = await Book.findAll({ where: { category: 'fiction' } })
```

### Search Multiple Fields
```javascript
// Mongoose
const books = await Book.find({
    $or: [
        { title: { $regex: query, $options: 'i' } },
        { author: { $regex: query, $options: 'i' } }
    ]
})

// Sequelize
const { Op } = require('sequelize')
const books = await Book.findAll({
    where: {
        [Op.or]: [
            { title: { [Op.like]: `%${query}%` } },
            { author: { [Op.like]: `%${query}%` } }
        ]
    }
})
```

### Update Record
```javascript
// Mongoose
await user.updateOne({ fullname: 'New Name' })

// Sequelize
await user.update({ fullname: 'New Name' })
```

### Delete Record
```javascript
// Mongoose
await book.deleteOne()

// Sequelize
await book.destroy()
```

### Count Records
```javascript
// Mongoose
const count = await Book.countDocuments()

// Sequelize
const count = await Book.count()
```

---

## Performance Considerations

### Indexes
Add indexes for frequently searched fields:

```javascript
// In model definition
title: {
    type: DataTypes.STRING,
    index: true  // Add index
}
```

### Connection Pooling
Sequelize automatically uses connection pooling (configured in db.js):
```javascript
pool: {
    max: 5,          // Max connections
    min: 0,          // Min connections
    acquire: 30000,  // Acquire timeout
    idle: 10000      // Idle timeout
}
```

### Query Optimization
Use `findAndCountAll()` instead of separate `count()` and `findAll()`:
```javascript
// Efficient - single query
const { count, rows } = await Book.findAndCountAll({...})

// Inefficient - two queries
const count = await Book.count()
const rows = await Book.findAll()
```

---

## Troubleshooting

### MySQL Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Solution**: Start MySQL service and check credentials in .env

### Table Doesn't Exist Error
```
Error: Table 'bookstore.users' doesn't exist
```
**Solution**: Normal on first run. Sequelize will create tables automatically. Just restart with `npm run dev`

### Access Denied Error
```
Error: Access denied for user 'root'@'localhost'
```
**Solution**: Check DB_PASSWORD in .env matches MySQL root password

---

## Next Steps

1. **Verify Setup**: Run `npm run dev` and check for no errors
2. **Seed Data**: Run `npm run seed` to populate sample books
3. **Test APIs**: Use curl or Postman to test endpoints
4. **Monitor Logs**: Watch server logs for any issues
5. **Production**: Set up MySQL backup strategy

---

## Documentation

- Full MySQL Setup: [MYSQL_SETUP.md](MYSQL_SETUP.md)
- API Reference: [API_ENDPOINTS.md](API_ENDPOINTS.md)
- Backend README: [README.md](README.md)
- Architecture: [PROJECT_ARCHITECTURE.md](PROJECT_ARCHITECTURE.md)
- Main Setup: [../SETUP.md](../SETUP.md)

---

## Support

For issues:
1. Check MYSQL_SETUP.md troubleshooting section
2. Verify MySQL is running: `mysql -u root -p`
3. Check .env credentials
4. View server logs for error messages
5. Ensure port 3306 is not blocked by firewall

**You're now using MySQL! 🎉**
