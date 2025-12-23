# E-Commerce Dashboard

A Responsive e-commerce dashboard built with React, TypeScript, Redux, and Vite. This application allows users to view product details, and manage their shopping cart.

## Features

- **Product Listing**: View all available products with images, prices, and ratings
- **Product Search**: Search for products by name or description
- **Filtering**: Filter products by category and price range
- **Product Details**: Detailed view of each product with description and rating
- **Shopping Cart**: Add/remove items, adjust quantities, and view cart total
- **State Management**: Redux with Redux Persist for cart persistence
- **Type Safety**: Built with TypeScript for better developer experience
- **Modern UI**: Clean and intuitive user interface with Material-UI icons

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **State Management**: Redux Toolkit, Redux Persist
- **Styling**: CSS Modules, CSS Grid, Flexbox
- **Routing**: React Router DOM
- **Icons**: Material-UI Icons, React Icons
- **Build Tool**: Vite

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository:
   git clone <repository-url>
   cd EcommerceDashboard

2. Install dependencies:
   npm install

3. Start the development server:
   npm run dev

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── assets/           # Static assets
├── components/       # Reusable UI components
│   └── Header/       # Navigation and search header
├── pages/            # Page components
│   ├── Cart/         # Shopping cart page
│   ├── Home/         # Product listing page
│   └── ProductDetail/ # Product details page
├── reduxStore/       # Redux store configuration
│   └── slice/        # Redux slices
├── types/            # TypeScript type definitions
├── App.tsx           # Main application component
└── main.tsx          # Application entry point
```

## Time Spent

**Total Estimated Time**: 6 hours
