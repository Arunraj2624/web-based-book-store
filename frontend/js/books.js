// Books data and functionality

const books = [
    {
        id: 1,
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        category: 'fiction',
        price: 12.99,
        description: 'A classic American novel set in the Jazz Age.',
        rating: '★★★★★ (4.8)',
        emoji: '📖'
    },
    {
        id: 2,
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        category: 'science',
        price: 18.99,
        description: 'From the Big Bang to Black Holes - an exploration of space and time.',
        rating: '★★★★☆ (4.6)',
        emoji: '🌌'
    },
    {
        id: 3,
        title: '1984',
        author: 'George Orwell',
        category: 'fiction',
        price: 13.99,
        description: 'A dystopian masterpiece about totalitarianism.',
        rating: '★★★★★ (4.9)',
        emoji: '📕'
    },
    {
        id: 4,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        category: 'history',
        price: 20.99,
        description: 'A brief history of humankind from the Stone Age to Modern Age.',
        rating: '★★★★★ (4.7)',
        emoji: '👥'
    },
    {
        id: 5,
        title: 'Steve Jobs',
        author: 'Walter Isaacson',
        category: 'biography',
        price: 19.99,
        description: 'The exclusive biography of Steve Jobs written by Walter Isaacson.',
        rating: '★★★★☆ (4.5)',
        emoji: '💼'
    },
    {
        id: 6,
        title: 'Code Complete',
        author: 'Steve McConnell',
        category: 'technology',
        price: 59.99,
        description: 'A practical handbook of software construction.',
        rating: '★★★★★ (4.8)',
        emoji: '💻'
    },
    {
        id: 7,
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        category: 'fiction',
        price: 14.99,
        description: 'A gripping tale of racial injustice and childhood innocence.',
        rating: '★★★★★ (4.9)',
        emoji: '📗'
    },
    {
        id: 8,
        title: 'The Selfish Gene',
        author: 'Richard Dawkins',
        category: 'science',
        price: 16.99,
        description: 'A revolutionary look at evolution and natural selection.',
        rating: '★★★★☆ (4.6)',
        emoji: '🧬'
    },
    {
        id: 9,
        title: 'Clean Code',
        author: 'Robert C. Martin',
        category: 'technology',
        price: 49.99,
        description: 'A handbook of agile software craftsmanship.',
        rating: '★★★★★ (4.7)',
        emoji: '✨'
    },
    {
        id: 10,
        title: 'The Art of War',
        author: 'Sun Tzu',
        category: 'history',
        price: 11.99,
        description: 'Ancient Chinese military strategy and tactics.',
        rating: '★★★★☆ (4.4)',
        emoji: '⚔️'
    }
];

let filteredBooks = [...books];

// Display books
function displayBooks(booksToDisplay) {
    const booksContainer = document.getElementById('booksContainer');
    booksContainer.innerHTML = '';

    if (booksToDisplay.length === 0) {
        booksContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No books found.</p>';
        return;
    }

    booksToDisplay.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-image">${book.emoji}</div>
            <div class="book-content">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <span class="book-category">${book.category}</span>
                <p class="book-description">${book.description}</p>
                <div class="book-rating">${book.rating}</div>
                <div class="book-price">$${book.price.toFixed(2)}</div>
                <div class="book-actions">
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${book.id})">Add to Cart</button>
                    <button class="btn btn-secondary btn-sm" onclick="viewDetails(${book.id})">Details</button>
                </div>
            </div>
        `;
        booksContainer.appendChild(bookCard);
    });
}

// Search functionality
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.toLowerCase();
        filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(query) || 
            book.author.toLowerCase().includes(query)
        );
        displayBooks(filteredBooks);
    });
}

// Category filter
const categoryFilter = document.getElementById('categoryFilter');
if (categoryFilter) {
    categoryFilter.addEventListener('change', function(e) {
        const category = e.target.value;
        const query = searchInput ? searchInput.value.toLowerCase() : '';
        
        if (category) {
            filteredBooks = books.filter(book => 
                book.category === category && 
                (book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query))
            );
        } else {
            filteredBooks = books.filter(book => 
                book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query)
            );
        }
        displayBooks(filteredBooks);
    });
}

// Add to cart
function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if book already in cart
    const existingItem = cart.find(item => item.id === bookId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...book,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`"${book.title}" added to cart!`);
}

// Update cart count in navbar
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = total;
    }
}

// View book details
function viewDetails(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book) {
        alert(`"${book.title}" by ${book.author}\n\nPrice: $${book.price.toFixed(2)}\n${book.description}`);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayBooks(books);
    updateCartCount();
});
