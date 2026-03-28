Here is a comprehensive `README.md` template tailored for your **Drevenge E-Commerce** frontend project. It covers the features, tech stack, and setup instructions to help developers and visitors understand your repository.

-----

# Drevenge E-Commerce (Frontend)

Drevenge is a modern, responsive, full-stack e-commerce web application designed to provide a seamless shopping experience for customers and a powerful management dashboard for administrators. This repository contains the **Frontend** built with React and Vite.

## 🚀 Features

### Customer Experience

  * **Product Discovery:** Browse a curated collection of products with an intuitive search and filtering system.
  * **Product Details & Reviews:** View rich product information, interactive image galleries, and customer reviews/ratings.
  * **Shopping Cart:** Persistent local-storage-based cart with dynamic subtotal, discount calculations, and selective checkout.
  * **Secure Checkout & Order Tracking:** Place orders seamlessly and track order statuses (Preparing, Shipped, Delivered) from the user dashboard.
  * **Authentication:** Secure login and sign-up featuring **Google OAuth** integration alongside standard email/password authentication.

### Admin Dashboard

  * **Product Management:** Add, edit, and delete products.
  * **Media Uploads:** Upload product images seamlessly, powered by **Supabase Storage**.
  * **Order Management:** View all customer orders, filter by status, and update order progress in real-time.
  * **Role-Based Access:** Protected admin routes ensuring only authorized personnel can manage the store.

## 🛠️ Tech Stack

  * **Core Framework:** [React 19](https://react.dev/) + [Vite](https://vitejs.dev/)
  * **Routing:** [React Router DOM v7](https://reactrouter.com/)
  * **Styling:** [Tailwind CSS](https://tailwindcss.com/)
  * **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
  * **API Requests:** [Axios](https://axios-http.com/)
  * **Authentication:** [@react-oauth/google](https://www.npmjs.com/package/@react-oauth/google)
  * **Cloud Storage:** [Supabase](https://supabase.com/) (For product image uploads)
  * **Notifications:** [React Hot Toast](https://react-hot-toast.com/)

## 📂 Project Structure

```text
src/
├── assets/         # Static images and icons
├── components/     # Reusable UI components (ProductCard, CartCard, Header, Footer, etc.)
├── pagers/         # Page-level components
│   ├── Admin/      # Admin dashboard pages (Products, Orders, Add/Edit forms)
│   ├── Home, Products, Cart, Checkout, OrderHistory
│   └── Legal/Informational (About, Contact, Privacy, Terms)
├── utils/          # Helper functions (Cart logic, Supabase media upload)
├── App.jsx         # Main application router setup
└── main.jsx        # React DOM entry point
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` installed on your machine.

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/Drevenge_E-Commerce_web.git
    cd Drevenge_E-Commerce_web/frontend
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up Environment Variables:**
    Create a `.env` file in the root of the `frontend` directory and add your backend URL:

    ```env
    VITE_BACKEND_URL=http://localhost:5000  # Replace with your actual backend URL
    ```

    *(Note: Ensure your backend server is running concurrently for data fetching and authentication to work).*

4.  **Run the development server:**

    ```bash
    npm run dev
    ```

    The application will typically be available at `http://localhost:5173`.

## 🔒 Security Note to Developers

Currently, the Supabase connection keys for image uploading are hardcoded in `src/utils/mediaUpload.js`. Before deploying to production, it is highly recommended to move these keys to your `.env` file (e.g., `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`) to prevent exposing sensitive credentials.

## 📜 License

This project is open-source and available under the [MIT License](https://www.google.com/search?q=LICENSE).

Based on the frontend code you shared, I can deduce exactly what your backend needs to look like. Your frontend is making API calls to a backend running on `http://localhost:5000`, using JWT for authentication, and expecting MongoDB-style IDs (`_id`). 

Since you asked for "backend", here is a comprehensive **Backend README.md** template, along with a breakdown of the architecture and endpoints your frontend expects.

***

# Drevenge E-Commerce (Backend)

This is the backend REST API for the **Drevenge E-Commerce** platform. It serves as the bridge between the React frontend and the database, handling user authentication, product management, order processing, and reviews.

## 🚀 Tech Stack

* **Runtime:** [Node.js](https://nodejs.org/)
* **Framework:** [Express.js](https://expressjs.com/)
* **Database:** [MongoDB](https://www.mongodb.com/) (with Mongoose ORM)
* **Authentication:** JSON Web Tokens (JWT) & Google OAuth verification
* **Environment Management:** dotenv
* **CORS:** Enabled for frontend communication

## 📂 Project Structure (Recommended)

```text
backend/
├── controllers/    # Route logic (productController, userController, orderController)
├── middleware/     # Custom middleware (authMiddleware for verifying JWTs, adminCheck)
├── models/         # Mongoose schemas (User, Product, Order, Review)
├── routes/         # Express routes (api/products, api/user, api/orders)
├── .env            # Environment variables (Database URI, JWT Secret)
├── server.js       # Entry point for the Express application
└── package.json    # Dependencies and scripts
```

## 🔗 API Endpoints

Based on the frontend integration, the backend provides the following endpoints:

### Users & Authentication (`/api/user`)
* `POST /api/user/login` - Authenticates a user with email/password and returns a JWT.
* `POST /api/user` - Registers a new user (customer or admin).
* `POST /api/user/google` - Verifies a Google OAuth token and logs in / registers the user.
* `GET /api/user` - Fetches the currently authenticated user's details (requires JWT).

### Products (`/api/products`)
* `GET /api/products` - Retrieves all products.
* `GET /api/products/product/:id` - Retrieves a single product by its `productId`.
* `POST /api/products` - Adds a new product (Admin only).
* `PUT /api/products/:id` - Updates an existing product (Admin only).
* `DELETE /api/products/:id` - Deletes a product (Admin only).

### Orders (`/api/orders`)
* `POST /api/orders/quote` - Calculates the total and discount for items in the cart.
* `POST /api/orders` - Creates a new customer order (requires JWT).
* `GET /api/orders` - Retrieves orders for the logged-in user OR all orders if the user is an Admin.
* `PUT /api/orders/:id` - Updates order status (e.g., Preparing, Shipped, Delivered) (Admin only).

### Reviews (`/api/reviews`)
* `GET /api/reviews/:productId` - Gets all reviews for a specific product.
* `POST /api/reviews` - Adds a new review (requires JWT, rating 1-5, and comment).

## ⚙️ Getting Started

### Prerequisites
* Node.js (v18+ recommended)
* MongoDB (Local instance or MongoDB Atlas cluster)

### Installation

1. **Clone the repository and navigate to the backend:**
   ```bash
   git clone https://github.com/your-username/Drevenge_E-Commerce_web.git
   cd Drevenge_E-Commerce_web/backend
   ```

2. **Install dependencies:**
   ```bash
   npm install express mongoose dotenv cors jsonwebtoken google-auth-library
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root of the `backend` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/drevenge?retryWrites=true&w=majority
   JWT_SECRET=your_super_secret_jwt_key
   GOOGLE_CLIENT_ID=236313337164-nl06a4de2311gad7grmlg2f085n879fd.apps.googleusercontent.com
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   # or
   node server.js
   ```
   The server will start on `http://localhost:5000`.

## 💡 Notes on Image Handling
Images are **not** uploaded directly to this Node.js backend. The frontend handles image uploads directly to **Supabase Storage** and passes the resulting public URLs to the backend to be stored in MongoDB.

***

