// Shopping cart functionality

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <a href="book.html" class="btn btn-primary" style="margin-top: 1rem;">Continue Shopping</a>
            </div>
        `;
        updateSummary([]);
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">${item.emoji}</div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-author">by ${item.author}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-control">
                    <button onclick="decreaseQuantity(${index})">−</button>
                    <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)">
                    <button onclick="increaseQuantity(${index})">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    updateSummary(cart);
}

// Update summary calculations
function updateSummary(cart) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.10;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Increase quantity
function increaseQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index]) {
        cart[index].quantity += 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Decrease quantity
function decreaseQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index] && cart[index].quantity > 1) {
        cart[index].quantity -= 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Update quantity directly
function updateQuantity(index, value) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const quantity = parseInt(value);
    
    if (quantity < 1) {
        alert('Quantity must be at least 1');
        displayCart();
        return;
    }

    if (quantity > 100) {
        alert('Maximum quantity is 100');
        displayCart();
        return;
    }

    if (cart[index]) {
        cart[index].quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Remove from cart
function removeFromCart(index) {
    if (confirm('Are you sure you want to remove this item?')) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCart();
        updateCartCount();
    }
}

// Checkout
const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));

        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        if (!currentUser) {
            alert('Please login to checkout!');
            window.location.href = 'login.html';
            return;
        }

        // Calculate total
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.10;
        const total = subtotal + tax;

        // Create order
        const order = {
            orderId: 'ORD-' + Date.now(),
            user: currentUser.email,
            items: cart,
            subtotal: subtotal,
            tax: tax,
            total: total,
            date: new Date().toLocaleString()
        };

        // Store order
        let orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));

        // Download receipt
        downloadReceipt(order);

        // Clear cart
        localStorage.removeItem('cart');

        alert(`Order placed successfully!\n\nOrder ID: ${order.orderId}\nTotal: $${total.toFixed(2)}\n\nThank you for your purchase!`);
        window.location.href = 'book.html';
    });
}

function formatReceiptText(order) {
    const lines = [];
    lines.push('Book Store Receipt');
    lines.push('--------------------------');
    lines.push(`Order ID: ${order.orderId}`);
    lines.push(`Customer: ${order.user}`);
    lines.push(`Date: ${order.date}`);
    lines.push('');
    lines.push('Items:');
    order.items.forEach(item => {
        lines.push(`- ${item.title} (x${item.quantity}) @ $${item.price.toFixed(2)} = $${(item.price * item.quantity).toFixed(2)}`);
    });
    lines.push('');
    lines.push(`Subtotal: $${order.subtotal.toFixed(2)}`);
    lines.push(`Tax (10%): $${order.tax.toFixed(2)}`);
    lines.push(`Total: $${order.total.toFixed(2)}`);
    lines.push('');
    lines.push('Thank you for shopping with Book Store!');
    return lines.join('\n');
}

function downloadReceipt(order) {
    if (!order || !order.items || order.items.length === 0) {
        alert('No receipt available to download.');
        return;
    }

    const receiptText = formatReceiptText(order);
    const blob = new Blob([receiptText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `receipt-${order.orderId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(element => {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        element.textContent = total;
    });
}

function updateReceiptButton() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const downloadReceiptBtn = document.getElementById('downloadReceiptBtn');
    if (downloadReceiptBtn) {
        downloadReceiptBtn.disabled = cart.length === 0;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
    updateCartCount();
    updateReceiptButton();

    const downloadReceiptBtn = document.getElementById('downloadReceiptBtn');
    if (downloadReceiptBtn) {
        downloadReceiptBtn.addEventListener('click', function() {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const currentUser = JSON.parse(localStorage.getItem('currentUser')) || { email: 'Guest' };
            if (cart.length === 0) {
                alert('Your cart is empty. Add items before downloading a receipt.');
                return;
            }

            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.10;
            const total = subtotal + tax;
            const order = {
                orderId: 'CART-' + Date.now(),
                user: currentUser.email,
                items: cart,
                subtotal,
                tax,
                total,
                date: new Date().toLocaleString()
            };

            downloadReceipt(order);
        });
    }
});
