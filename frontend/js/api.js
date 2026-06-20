// Frontend API Client for communicating with backend

const API_URL = 'http://localhost:5000/api';

class APIClient {
    // Auth endpoints
    static async register(fullname, email, phone, address, password, confirmPassword) {
        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullname, email, phone, address, password, confirmPassword })
            });
            const data = await response.json();
            if (data.token) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('currentUser', JSON.stringify(data.user));
            }
            return data;
        } catch (error) {
            console.error('Register error:', error);
            return { error: error.message };
        }
    }

    static async login(email, password, rememberMe) {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, rememberMe })
            });
            const data = await response.json();
            if (data.token) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('currentUser', JSON.stringify(data.user));
                if (rememberMe) {
                    localStorage.setItem('rememberMe', 'true');
                }
            }
            return data;
        } catch (error) {
            console.error('Login error:', error);
            return { error: error.message };
        }
    }

    static async getCurrentUser() {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/auth/me`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            return await response.json();
        } catch (error) {
            console.error('Get user error:', error);
            return { error: error.message };
        }
    }

    static logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('rememberMe');
    }

    // Book endpoints
    static async getAllBooks(category, search, sort = 'createdAt', limit = 10, page = 1) {
        try {
            let url = `${API_URL}/books?limit=${limit}&page=${page}&sort=${sort}`;
            if (category) url += `&category=${category}`;
            if (search) url += `&search=${search}`;
            
            const response = await fetch(url);
            return await response.json();
        } catch (error) {
            console.error('Get books error:', error);
            return { error: error.message };
        }
    }

    static async searchBooks(query) {
        try {
            const response = await fetch(`${API_URL}/books/search?q=${query}`);
            return await response.json();
        } catch (error) {
            console.error('Search error:', error);
            return { error: error.message };
        }
    }

    static async getBook(id) {
        try {
            const response = await fetch(`${API_URL}/books/${id}`);
            return await response.json();
        } catch (error) {
            console.error('Get book error:', error);
            return { error: error.message };
        }
    }

    static async getBooksByCategory(category) {
        try {
            const response = await fetch(`${API_URL}/books/category/${category}`);
            return await response.json();
        } catch (error) {
            console.error('Get books by category error:', error);
            return { error: error.message };
        }
    }

    // Order endpoints
    static async createOrder(items, shippingAddress, paymentMethod) {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ items, shippingAddress, paymentMethod })
            });
            const data = await response.json();
            if (data.success) {
                localStorage.removeItem('cart');
            }
            return data;
        } catch (error) {
            console.error('Create order error:', error);
            return { error: error.message };
        }
    }

    static async getUserOrders() {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/orders`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            return await response.json();
        } catch (error) {
            console.error('Get orders error:', error);
            return { error: error.message };
        }
    }

    static async getOrder(id) {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/orders/${id}`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            return await response.json();
        } catch (error) {
            console.error('Get order error:', error);
            return { error: error.message };
        }
    }

    static async cancelOrder(id) {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(`${API_URL}/orders/${id}/cancel`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            return await response.json();
        } catch (error) {
            console.error('Cancel order error:', error);
            return { error: error.message };
        }
    }

    static isLoggedIn() {
        return !!localStorage.getItem('token');
    }

    static getToken() {
        return localStorage.getItem('token');
    }
}

// Export for use in frontend
if (typeof module !== 'undefined' && module.exports) {
    module.exports = APIClient;
}
