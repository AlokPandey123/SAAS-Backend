# Frontend-Backend Integration Guide

This guide explains how to connect your React frontend to the Node.js/MongoDB backend.

## 📋 Overview

Your current frontend uses localStorage for data persistence. We'll replace this with API calls to the backend.

### What Changes:
```
BEFORE (Frontend Only):
User Input → localStorage → Frontend State → UI

AFTER (With Backend):
User Input → API Call → Backend Processing → Database → API Response → Frontend State → UI
```

## 🔄 Integration Steps

### 1. Update Frontend Environment

Create a `.env` file in your frontend directory:

**frontend/.env**
```
VITE_API_BASE_URL=http://localhost:5000/api
```

Update your API service file:

**src/services/api.js** (create this new file)
```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'API request failed');
  }

  return await response.json();
};
```

### 2. Update Authentication Context

**src/context/AuthContext.jsx** - Replace localStorage auth with API:

```javascript
import { createContext, useReducer, useContext } from 'react';
import { apiCall } from '../services/api';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isLoggedIn: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isLoggedIn: false,
      };
    case 'ADD_BOOKING':
      return {
        ...state,
        bookings: [...state.bookings, action.payload],
      };
    case 'SET_BOOKINGS':
      return {
        ...state,
        bookings: action.payload,
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    token: localStorage.getItem('authToken'),
    isLoggedIn: !!localStorage.getItem('authToken'),
    bookings: [],
  });

  const register = async (mobileNumber, password, firstName, lastName) => {
    try {
      const response = await apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          mobileNumber,
          password,
          firstName,
          lastName,
        }),
      });

      // Save token to localStorage
      localStorage.setItem('authToken', response.data.token);
      
      dispatch({
        type: 'LOGIN',
        payload: response.data,
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const login = async (mobileNumber, password) => {
    try {
      const response = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          mobileNumber,
          password,
        }),
      });

      localStorage.setItem('authToken', response.data.token);

      dispatch({
        type: 'LOGIN',
        payload: response.data,
      });

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    dispatch({ type: 'LOGOUT' });
  };

  const getProfile = async () => {
    try {
      const response = await apiCall('/auth/profile');
      return response.data;
    } catch (error) {
      console.error('Profile fetch error:', error);
      return null;
    }
  };

  const updateProfile = async (updates) => {
    try {
      const response = await apiCall('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
      return response.data;
    } catch (error) {
      console.error('Profile update error:', error);
      throw error;
    }
  };

  const saveBooking = async (bookingData) => {
    try {
      const response = await apiCall('/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingData),
      });

      dispatch({
        type: 'ADD_BOOKING',
        payload: response.data,
      });

      return { success: true, data: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const getBookings = async () => {
    try {
      const response = await apiCall('/bookings/user');
      dispatch({
        type: 'SET_BOOKINGS',
        payload: response.data || [],
      });
      return response.data || [];
    } catch (error) {
      console.error('Bookings fetch error:', error);
      return [];
    }
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        register,
        login,
        logout,
        getProfile,
        updateProfile,
        saveBooking,
        getBookings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### 3. Update Cart Context

**src/context/CartContext.jsx** - Replace with API calls:

```javascript
import { createContext, useReducer, useContext } from 'react';
import { apiCall } from '../services/api';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return action.payload;
    case 'ADD_ITEM':
      // Backend handles this
      return action.payload;
    case 'REMOVE_ITEM':
      return action.payload;
    case 'UPDATE_QUANTITY':
      return action.payload;
    case 'CLEAR':
      return {
        items: [],
        totalItems: 0,
        totalPrice: 0,
      };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    totalItems: 0,
    totalPrice: 0,
  });

  const getCart = async () => {
    try {
      const response = await apiCall('/cart');
      dispatch({
        type: 'SET_CART',
        payload: response.data,
      });
      return response.data;
    } catch (error) {
      console.error('Get cart error:', error);
    }
  };

  const addItem = async (product, color, size, quantity = 1) => {
    try {
      const response = await apiCall('/cart/add', {
        method: 'POST',
        body: JSON.stringify({
          productId: product._id || product.id,
          color,
          size,
          quantity,
        }),
      });

      dispatch({
        type: 'SET_CART',
        payload: response.data,
      });

      return response.data;
    } catch (error) {
      console.error('Add to cart error:', error);
      throw error;
    }
  };

  const removeItem = async (itemId) => {
    try {
      const response = await apiCall(`/cart/item/${itemId}`, {
        method: 'DELETE',
      });

      dispatch({
        type: 'SET_CART',
        payload: response.data,
      });

      return response.data;
    } catch (error) {
      console.error('Remove from cart error:', error);
      throw error;
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    try {
      const response = await apiCall(`/cart/item/${itemId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
      });

      dispatch({
        type: 'SET_CART',
        payload: response.data,
      });

      return response.data;
    } catch (error) {
      console.error('Update quantity error:', error);
      throw error;
    }
  };

  const clearCart = async () => {
    try {
      const response = await apiCall('/cart/clear', {
        method: 'DELETE',
      });

      dispatch({
        type: 'SET_CART',
        payload: response.data,
      });

      return response.data;
    } catch (error) {
      console.error('Clear cart error:', error);
      throw error;
    }
  };

  return (
    <CartContext.Provider
      value={{
        ...state,
        getCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
```

### 4. Update Product Fetching

Create a service for product API calls:

**src/services/productService.js** (create new file)
```javascript
import { apiCall } from './api';

export const getProducts = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.category) params.append('category', filters.category);
  if (filters.subCategory) params.append('subCategory', filters.subCategory);
  if (filters.trending) params.append('trending', filters.trending);

  const response = await apiCall(`/products?${params}`);
  return response.data;
};

export const getProductBySlug = async (slug) => {
  const response = await apiCall(`/products/slug/${slug}`);
  return response.data;
};

export const getProductsByCategory = async (category) => {
  const response = await apiCall(`/products/category/${category}`);
  return response.data;
};

export const getTrendingProducts = async (category) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);

  const response = await apiCall(`/products/trending?${params}`);
  return response.data;
};

export const searchProducts = async (query) => {
  const response = await apiCall(`/products/search?q=${encodeURIComponent(query)}`);
  return response.data;
};
```

### 5. Update Components to Use Backend

Example: Update ProductDetailsPage to fetch from backend:

```javascript
import { useEffect, useState } from 'react';
import { getProductBySlug } from '../services/productService';

const ProductDetailsPage = () => {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductBySlug(slug);
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      }
    };

    fetchProduct();
  }, [slug]);

  // Rest of component...
};
```

### 6. CORS Configuration

The backend already has CORS enabled, but make sure your frontend requests have:
- Correct API URL
- Proper Content-Type headers
- Authorization token for protected routes

## ✅ Checklist for Integration

- [ ] Backend is running (`npm run dev` in backend folder)
- [ ] MongoDB is connected
- [ ] Sample products are seeded (`npm run seed`)
- [ ] Frontend `.env` file is created with API URL
- [ ] API service file created (`src/services/api.js`)
- [ ] AuthContext updated to use backend API
- [ ] CartContext updated to use backend API
- [ ] Product service created for product API calls
- [ ] Components updated to fetch from backend
- [ ] Test register/login flow
- [ ] Test add to cart flow
- [ ] Test product browsing
- [ ] Test bookings

## 🧪 Testing the Integration

### Test Register
1. Go to Register page
2. Enter: mobile number (10 digits), password, name
3. Should register and redirect to home
4. Check browser console for successful response

### Test Login
1. Go to Login page
2. Enter credentials
3. Should authenticate and show profile
4. Token saved to localStorage

### Test Add to Cart
1. View a product
2. Select color and size
3. Click "Add to Cart"
4. Cart badge should update
5. Go to cart page - product should be there

### Test Bookings
1. Login first
2. Go to product details
3. Click "Book This Item"
4. Should show booking confirmation
5. Go to profile - booking should appear

## 🔗 API Response Format

All API responses follow this format:
```json
{
  "success": true,
  "message": "Description",
  "data": { /* response data */ }
}
```

Handle in frontend:
```javascript
try {
  const response = await apiCall('/endpoint');
  // response.data contains the actual data
  // response.message contains description
} catch (error) {
  // error.message contains error description
}
```

## 📚 Reference

- Backend API docs: `backend/API_DOCUMENTATION.md`
- Backend setup: `backend/QUICKSTART.md`
- Backend README: `backend/README.md`

## 🚀 Deployment

When deploying to production:
1. Update `VITE_API_BASE_URL` to production server URL
2. Update backend `JWT_SECRET` to strong key
3. Update backend `MONGODB_URI` to production database
4. Set `NODE_ENV=production`
5. Update CORS origin if needed

---

**Now your e-commerce app uses a full-stack architecture with:**
- React frontend with modern hooks
- Express backend with modular structure
- MongoDB for data persistence
- JWT for authentication
- Complete cart and booking system
