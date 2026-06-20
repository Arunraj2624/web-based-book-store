const { Sequelize } = require('sequelize');
require('dotenv').config();

// First connection without database to create it
const sequelizeAdmin = new Sequelize(
    'mysql',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: false
    }
);

// Main connection with database
const sequelize = new Sequelize(
    process.env.DB_NAME || 'bookstore',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3306,
        dialect: 'mysql',
        logging: false,
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

const connectDB = async () => {
    try {
        // First, create database if it doesn't exist
        await sequelizeAdmin.authenticate();
        await sequelizeAdmin.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'bookstore'}`);
        await sequelizeAdmin.close();
        console.log('✓ Database ensured');
        
        // Now connect to the database
        await sequelize.authenticate();
        console.log('✓ MySQL connected successfully');
        
        // Sync all models with database
        await sequelize.sync({ alter: false });
        console.log('✓ Database tables synchronized');
        
        return sequelize;
    } catch (error) {
        console.error('✗ Error connecting to MySQL:', error.message);
        process.exit(1);
    }
};

module.exports = { sequelize, connectDB };
