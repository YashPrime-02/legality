# Leegality Frontend Engineer Assessment

A responsive Amazon-style Product Listing Application built with React and Vite using the DummyJSON Products API.

## Live Demo

**Demo:** https://legality-eta.vercel.app/

## GitHub Repository

**Repository:** https://github.com/YashPrime-02/legality

---

## Features

* Product Listing Page
* Product Detail Page
* Dynamic Categories
* Category Filter
* Brand Filter
* Price Range Filter
* Search Products
* Combined Filtering
* Pagination
* Loading & Error Handling
* Responsive Design
* React Router Navigation
* Filter Preservation on Back Navigation

---

## Tech Stack

* React
* Vite
* React Router DOM
* Axios
* CSS3

---

## API Endpoints Used

* `GET /products`
* `GET /products/categories`
* `GET /products/category/:category`
* `GET /products/:id`

API Base URL:

```text
https://dummyjson.com
```

---

## Project Structure

```text
src
│
├── App.jsx
├── main.jsx
├── api.js
├── Home.jsx
├── ProductDetail.jsx
├── ProductCard.jsx
├── Filters.jsx
├── Pagination.jsx
├── Navbar.jsx
└── App.css
```

---

## Setup Instructions

### Clone the repository

```bash
git clone https://github.com/YashPrime-02/legality.git
```

### Navigate to the project

```bash
cd legality
```

### Install dependencies

```bash
npm install
```

### Create Environment File

Create a `.env` file in the project root.

```env
VITE_API_BASE_URL=https://dummyjson.com
```

### Run the development server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

---

## Architectural Decisions

* Used React Functional Components with Hooks.
* Separated the application into reusable components (Navbar, Filters, Product Card, Pagination, Product Detail).
* Created a centralized Axios instance for API communication.
* Used React Router for navigation between pages.
* Used `useMemo` to optimize client-side filtering.
* Implemented reusable filtering logic for category, brand, price, and search.
* Used environment variables for API configuration.
* Configured Vercel rewrites to support React Router routes.

---

## Assumptions Made

* Category filtering uses the dedicated category endpoint provided by DummyJSON.
* Brand and price filtering are performed client-side after fetching the product data.
* Search functionality filters products by title.
* The DummyJSON API is publicly accessible and does not require authentication.
* Pagination is applied after all active filters.

---

## Improvements if Given More Time

* Sorting (Price, Rating, Name)
* Skeleton loading placeholders
* Wishlist/Favorites
* Product image gallery
* Debounced search input
* Unit and integration tests
* Accessibility improvements (ARIA labels & keyboard navigation)
* Global state management using Context API or Redux Toolkit
* Performance optimization with lazy loading and code splitting

---

## Deployment

The application is deployed on Vercel.

For React Router support, a `vercel.json` rewrite configuration is included.

---

## Author

**Yash Mishra**
