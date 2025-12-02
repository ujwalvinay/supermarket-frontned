# FoodMart - Supermarket E-commerce Frontend

A modern, responsive React.js frontend for the FoodMart supermarket e-commerce platform, built with React Router, styled-components, and integrated with a MERN stack backend.

## Features

- 🛒 **Shopping Cart** - Add, update, and remove items with persistent storage
- 🔐 **Authentication** - User registration, login, and JWT token management
- 📦 **Product Catalog** - Browse products by category with search and filtering
- 🛍️ **Product Details** - Detailed product pages with images, reviews, and related products
- 💳 **Checkout** - Complete checkout flow with delivery address and payment options
- 👤 **User Profile** - Manage profile information and view order history
- 📱 **Responsive Design** - Mobile-first design that works on all devices
- 🎨 **Modern UI** - Clean, modern interface matching the provided designs

## Tech Stack

- **React 18** - UI library
- **React Router v6** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Axios** - HTTP client for API requests
- **React Context API** - State management for auth and cart
- **React Toastify** - Toast notifications
- **Vite** - Build tool and dev server

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── ProductCard/
│   │   ├── Banner/
│   │   ├── CategoryCard/
│   │   ├── Section/
│   │   └── Layout/
│   ├── pages/               # Page components
│   │   ├── Home/
│   │   ├── ProductListing/
│   │   ├── ProductDetails/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── Login/
│   │   ├── Register/
│   │   └── Profile/
│   ├── context/             # React Context providers
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── services/            # API service layer
│   │   └── api.js
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Configuration

The frontend is configured to connect to the backend API running on `http://localhost:5000` by default. The Vite proxy is set up in `vite.config.js` to forward `/api` requests to the backend.

If your backend runs on a different port or URL, update the proxy configuration in `vite.config.js`:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:5000', // Change this to your backend URL
      changeOrigin: true
    }
  }
}
```

## Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

Build the application for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Backend API Integration

The frontend expects the following API endpoints:

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products (supports query params: `category`, `search`, `limit`)
- `GET /api/products/:id` - Get product by ID

### Categories
- `GET /api/categories` - Get all categories

### Orders
- `GET /api/orders` - Get user orders (protected)
- `POST /api/orders` - Create new order (protected)

### API Response Format

The frontend expects responses in the following format:

**Products:**
```json
{
  "products": [...],
  "total": 100
}
```
or
```json
[...]
```

**Authentication:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "_id": "...",
    "name": "...",
    "email": "..."
  }
}
```

## Features Overview

### Authentication
- JWT token stored in localStorage
- Automatic token refresh on page load
- Protected routes for authenticated users
- Redirect to login when accessing protected routes

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent cart using localStorage
- Real-time total calculation
- Cart badge in header

### Product Features
- Product listing with filtering and sorting
- Product search functionality
- Product details with image gallery
- Related products section
- Category-based navigation

### Checkout Flow
- Delivery address form
- Delivery time slot selection
- Payment method selection
- Order summary with cost breakdown
- Promo code support (UI ready)

## Environment Variables

Create a `.env` file in the frontend directory if needed:

```env
VITE_API_URL=http://localhost:5000
```

## Troubleshooting

### CORS Issues
If you encounter CORS errors, ensure your backend has CORS enabled and allows requests from `http://localhost:3000`.

### API Connection Issues
- Verify the backend server is running on port 5000
- Check the proxy configuration in `vite.config.js`
- Ensure the backend API endpoints match the expected format

### Authentication Issues
- Clear localStorage if experiencing token issues
- Check browser console for API errors
- Verify JWT token format in backend response

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

This project is part of the FoodMart e-commerce platform.

## Support

For issues or questions, please check the backend README or contact the development team.

