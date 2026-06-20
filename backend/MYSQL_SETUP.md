# MySQL Setup Guide for Book Store

## Installation

### Windows

**Option 1: MySQL Community Server (Recommended)**

1. Download from: https://dev.mysql.com/downloads/mysql/
2. Choose "Windows (x86, 64-bit)" version
3. Run the installer
4. Follow setup wizard:
   - Choose "Developer Default" setup type
   - Install MySQL Server
   - Configure MySQL Server as Windows Service
   - Set port to 3306 (default)
   - Configure MySQL Server (Next)
   - MySQL Server Startup Options: Check "Configure MySQL Server as a Windows Service"
   - Check "Start MySQL Server at System Startup"
   - Set password for root user (remember this!)
   - Click "Execute" and "Finish"

**Option 2: Using Chocolatey**
```powershell
choco install mysql
```

**Option 3: Using Docker**
```bash
docker run --name mysql-bookstore -e MYSQL_ROOT_PASSWORD=password -p 3306:3306 -d mysql:latest
```

### macOS

```bash
# Using Homebrew
brew install mysql
brew services start mysql

# Set root password
mysql -u root
mysql> ALTER USER 'root'@'localhost' IDENTIFIED BY 'your_password';
mysql> FLUSH PRIVILEGES;
```

### Linux (Ubuntu/Debian)

```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
sudo systemctl start mysql
```

---

## Configuration

### Update .env File

Edit `backend/.env` and set your MySQL credentials:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=bookstore
DB_PORT=3306
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000,http://localhost:5000
```

### Create Database (Optional - Sequelize will create it)

If you want to manually create the database:

```bash
# Connect to MySQL
mysql -u root -p

# In MySQL shell
CREATE DATABASE bookstore;
EXIT;
```

---

## Verify Installation

### Windows PowerShell

```powershell
# Check if MySQL service is running
Get-Service MySQL*

# Start MySQL if not running
Start-Service MySQL80  # or your version number

# Connect to MySQL
mysql -u root -p
```

### Command Line (All OS)

```bash
# Test MySQL connection
mysql -u root -p -e "SELECT 1"

# Should output: 1
```

---

## Installation Verification

### Step 1: Check Node Dependencies

```bash
cd backend
npm install
```

Output should show Sequelize and mysql2 packages installed.

### Step 2: Start Backend Server

```bash
npm run dev
```

Expected output:
```
✓ MySQL connected successfully
✓ Database tables synchronized
🚀 Book Store API Server running on http://localhost:5000
```

### Step 3: Seed Sample Data

```bash
npm run seed
```

Expected output:
```
✓ MySQL connected
📚 Cleared existing books
✓ Inserted 10 books
📖 Seeded Books:
1. "The Great Gatsby" by F. Scott Fitzgerald - $12.99
...
✓ Database seeding completed successfully!
```

### Step 4: Test API

```bash
# In another terminal
curl http://localhost:5000/api/books
```

Should return JSON with book data.

---

## Troubleshooting

### "Connection refused" Error

**Problem**: `Error: connect ECONNREFUSED 127.0.0.1:3306`

**Solution**:
1. Check MySQL is running: `mysql -u root -p`
2. Check port 3306 is correct in `.env`
3. Restart MySQL service

### "Access denied" Error

**Problem**: `Error: Access denied for user 'root'@'localhost'`

**Solution**:
1. Verify credentials in `.env`
2. Reset MySQL password:

```bash
# Windows
mysql -u root -p
ALTER USER 'root'@'localhost' IDENTIFIED BY 'newpassword';
FLUSH PRIVILEGES;
EXIT;
```

### "Database/Table doesn't exist" Error

**Problem**: `Error: Table 'bookstore.users' doesn't exist`

**Solution**:
- This is normal on first run. Sequelize will create tables automatically
- Run: `npm run dev` to create tables
- Then run: `npm run seed` to populate data

### Port Already in Use

**Problem**: `Error: listen EADDRINUSE :::5000`

**Solution**:
1. Change PORT in `.env` to 5001 (or another free port)
2. Or kill process on port 5000:

```powershell
# Windows
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force

# Linux/Mac
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### "Unknown database" Error

**Problem**: `Error: Unknown database 'bookstore'`

**Solution**:
- Don't worry, Sequelize will create it automatically
- Just make sure MySQL is running and credentials are correct
- Sequelize will create `bookstore` database on first connection

### Connection Timeout

**Problem**: `Error: connect ETIMEDOUT`

**Solution**:
1. Increase timeout in config/db.js
2. Check firewall isn't blocking port 3306
3. Check MySQL service status

```bash
# Windows
Get-Service MySQL80 | Start-Service

# Linux
sudo systemctl status mysql
sudo systemctl start mysql
```

---

## Database Reset

To reset database to initial state:

```bash
# Connect to MySQL
mysql -u root -p

# Drop and recreate database
DROP DATABASE bookstore;
CREATE DATABASE bookstore;
EXIT;

# Seed new data
cd backend
npm run seed
```

---

## MySQL Command Reference

### Connect to MySQL
```bash
mysql -u root -p
```

### View Databases
```sql
SHOW DATABASES;
```

### Switch Database
```sql
USE bookstore;
```

### View Tables
```sql
SHOW TABLES;
```

### View Table Structure
```sql
DESCRIBE users;
DESCRIBE books;
DESCRIBE orders;
```

### View Data
```sql
SELECT * FROM users;
SELECT * FROM books;
SELECT * FROM orders;
```

### Count Records
```sql
SELECT COUNT(*) FROM books;
```

### Drop Database
```sql
DROP DATABASE bookstore;
```

---

## Quick Start (Fresh Installation)

```bash
# 1. Install MySQL (if not already installed)
# Follow installation steps above

# 2. Go to backend folder
cd backend

# 3. Install dependencies
npm install

# 4. Update .env with MySQL credentials
# Edit backend/.env

# 5. Start server (creates database & tables)
npm run dev

# 6. In another terminal, seed sample data
npm run seed

# 7. Test API
curl http://localhost:5000/api/books

# Success! Your SQL-based backend is ready
```

---

## Production Checklist

- [ ] Change JWT_SECRET in .env to something secure
- [ ] Change DB_PASSWORD to a strong password
- [ ] Set NODE_ENV=production
- [ ] Use managed MySQL service (AWS RDS, Azure Database, DigitalOcean)
- [ ] Enable MySQL user authentication
- [ ] Configure database backups
- [ ] Use SSL/TLS connections to database
- [ ] Enable query logging for debugging
- [ ] Set up database connection pooling

---

## References

- MySQL Official: https://dev.mysql.com/
- Sequelize Docs: https://sequelize.org/
- Node MySQL: https://github.com/mysqljs/mysql2

For more help, see the main [SETUP.md](../SETUP.md) guide.
