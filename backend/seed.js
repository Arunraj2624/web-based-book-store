const { connectDB, sequelize } = require('./config/db');
const Book = require('./models/Book');
const booksData = require('./data/books.json');

async function seedDatabase() {
    try {
        await connectDB();
        console.log('✓ MySQL connected');

        // Clear existing books
        await Book.destroy({ where: {} });
        console.log('📚 Cleared existing books');

        // Insert new books
        const insertedBooks = await Book.bulkCreate(booksData);
        console.log(`✓ Inserted ${insertedBooks.length} books`);

        // Display inserted books
        console.log('\n📖 Seeded Books:');
        insertedBooks.forEach((book, index) => {
            console.log(`${index + 1}. "${book.title}" by ${book.author} - $${book.price}`);
        });

        console.log('\n✓ Database seeding completed successfully!');
        await sequelize.close();
        process.exit(0);
    } catch (error) {
        console.error('✗ Error seeding database:', error.message);
        process.exit(1);
    }
}

seedDatabase();
