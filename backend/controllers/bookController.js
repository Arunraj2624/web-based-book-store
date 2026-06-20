const Book = require('../models/Book');
const { Op } = require('sequelize');

// Get all books
exports.getAllBooks = async (req, res) => {
    try {
        const { category, search, sort = 'createdAt', limit = 10, page = 1 } = req.query;
        let where = {};

        if (category) where.category = category;

        if (search) {
            where[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { author: { [Op.like]: `%${search}%` } },
                { description: { [Op.like]: `%${search}%` } }
            ];
        }

        const offset = (page - 1) * limit;

        const { count, rows: books } = await Book.findAndCountAll({
            where,
            order: [[sort, 'ASC']],
            limit: parseInt(limit),
            offset: offset
        });

        res.json({
            success: true,
            books,
            pagination: {
                total: count,
                pages: Math.ceil(count / limit),
                currentPage: parseInt(page),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Get books error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch books' });
    }
};

// Get single book
exports.getBook = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.json({ success: true, book });
    } catch (error) {
        console.error('Get book error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch book' });
    }
};

// Create book
exports.createBook = async (req, res) => {
    try {
        const { title, author, category, description, price, stock, isbn, publisher, pages, language, emoji } = req.body;

        if (!title || !author || !price) {
            return res.status(400).json({ error: 'Title, author, and price are required' });
        }

        const book = await Book.create({
            title, author, category, description, price, stock, isbn, publisher, pages, language, emoji
        });

        res.status(201).json({
            success: true,
            message: 'Book created successfully',
            book
        });
    } catch (error) {
        console.error('Create book error:', error);
        res.status(500).json({ error: error.message || 'Failed to create book' });
    }
};

// Update book
exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        await book.update(req.body);

        res.json({
            success: true,
            message: 'Book updated successfully',
            book
        });
    } catch (error) {
        console.error('Update book error:', error);
        res.status(500).json({ error: error.message || 'Failed to update book' });
    }
};

// Delete book
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByPk(req.params.id);

        if (!book) {
            return res.status(404).json({ error: 'Book not found' });
        }

        await book.destroy();

        res.json({
            success: true,
            message: 'Book deleted successfully'
        });
    } catch (error) {
        console.error('Delete book error:', error);
        res.status(500).json({ error: error.message || 'Failed to delete book' });
    }
};

// Search books
exports.searchBooks = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q) {
            return res.status(400).json({ error: 'Search query is required' });
        }

        const books = await Book.findAll({
            where: {
                [Op.or]: [
                    { title: { [Op.like]: `%${q}%` } },
                    { author: { [Op.like]: `%${q}%` } },
                    { description: { [Op.like]: `%${q}%` } }
                ]
            }
        });

        res.json({
            success: true,
            results: books.length,
            books
        });
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: error.message || 'Search failed' });
    }
};

// Get books by category
exports.getByCategory = async (req, res) => {
    try {
        const { category } = req.params;

        const books = await Book.findAll({ where: { category } });

        res.json({
            success: true,
            category,
            count: books.length,
            books
        });
    } catch (error) {
        console.error('Get by category error:', error);
        res.status(500).json({ error: error.message || 'Failed to fetch books by category' });
    }
};
