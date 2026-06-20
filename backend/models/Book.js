const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Book = sequelize.define('Book', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        trim: true
    },
    author: {
        type: DataTypes.STRING,
        allowNull: false,
        trim: true
    },
    category: {
        type: DataTypes.ENUM('fiction', 'science', 'history', 'biography', 'technology', 'other'),
        defaultValue: 'other'
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        validate: { min: 0 }
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 10,
        validate: { min: 0 }
    },
    rating: {
        type: DataTypes.DECIMAL(3, 1),
        defaultValue: 4.5,
        validate: { min: 0, max: 5 }
    },
    reviews: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    isbn: {
        type: DataTypes.STRING,
        unique: true
    },
    publisher: DataTypes.STRING,
    pages: DataTypes.INTEGER,
    language: {
        type: DataTypes.STRING,
        defaultValue: 'English'
    },
    emoji: {
        type: DataTypes.STRING,
        defaultValue: '📖'
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    timestamps: true,
    tableName: 'books'
});

module.exports = Book;

