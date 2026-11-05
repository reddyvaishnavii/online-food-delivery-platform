# 🍔 Online Food Delivery Platform

A full-stack food ordering and restaurant management application built using the **MERN stack (MongoDB, Express.js, React.js, and Node.js)**.

The platform supports two types of users — customers and restaurant owners — with dedicated authentication flows and role-specific functionality.

Customers can discover restaurants, explore menus, manage shopping carts, place orders, and submit feedback. Restaurant owners can manage their restaurant profiles, maintain menus, process incoming orders, and monitor business statistics through a dedicated dashboard.

---

## 🚀 Features

### 👤 Customer Features
- **User Authentication:** Customer registration and login with JWT-based authentication.
- **Restaurant Discovery:** Browse restaurants and explore their menus.
- **Search Functionality:** Search restaurants and food items.
- **Shopping Cart:** Add, remove, and update item quantities.
- **Cart Persistence:** Maintain cart data across sessions using localStorage.
- **Checkout:** Enter delivery details and select payment methods.
- **Order Management:** Place orders and view order history.
- **Order Tracking:** View order statuses throughout the fulfillment process.
- **Feedback System:** Rate restaurants, food quality, and delivery speed.
- **Help & Support:** Submit customer support requests.

### 🏪 Restaurant Owner Features
- **Restaurant Authentication:** Dedicated registration and login.
- **Restaurant Dashboard:** View order statistics, pending orders, revenue, and menu information.
- **Menu Management:** Add, update, delete, and manage menu item availability.
- **Profile Management:** Update restaurant information and contact details.
- **Order Management:** View incoming orders and update order statuses.
- **Dashboard Statistics:** Monitor restaurant activity and business performance.

### ⚡ Additional Features
- Responsive user interface.
- Role-based frontend route protection.
- RESTful API integration.
- MongoDB-backed data persistence.
- Password hashing using bcryptjs.
- JWT authentication and token verification.
- Centralized API communication using Axios.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js 18, JavaScript, HTML5, CSS3 |
| Routing | React Router DOM |
| State Management | React Context API, React Hooks |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, Fetch API |
| Development Tools | npm, Git, GitHub |
| CI/CD Configuration | GitHub Actions |

---

## 🏗️ System Architecture

The application follows a client-server architecture in which the React frontend communicates with the Express backend through REST APIs. MongoDB is used for persistent data storage, with Mongoose handling database models and queries.

```text
              CUSTOMER / RESTAURANT OWNER
                          |
                          v
                   REACT FRONTEND
                          |
          +---------------+---------------+
          |               |               |
          v               v               v
      AuthContext     CartContext    RestaurantContext
          |               |               |
          +---------------+---------------+
                          |
                          v
                   AXIOS / FETCH
                          |
                          v
                  EXPRESS REST API
                          |
          +---------------+---------------+
          |               |               |
          v               v               v
     Authentication   Restaurant         Orders
        Routes          Routes           Routes
          |               |               |
          +---------------+---------------+
                          |
                          v
                    MONGOOSE ODM
                          |
                          v
                       MONGODB
```

### Application Workflow

1. Customers and restaurant owners register or log in through separate authentication flows.
2. The backend validates credentials and generates JWT tokens containing account and role information.
3. The frontend maintains authentication state using React Context and localStorage.
4. Customers browse restaurants, explore menus, and add food items to their cart.
5. Cart operations update the application state and persist cart information locally.
6. Customers proceed to checkout, provide delivery details, and select a payment method.
7. The backend processes order creation and stores order information in MongoDB.
8. Restaurant owners manage menus and incoming orders through their dashboard.
9. Customers can view order history and submit feedback.

---

## 📂 Project Structure

```text
online-food-delivery-platform/
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserNavbar.js
│   │   │   ├── RestaurantNavbar.js
│   │   │   └── Navbar.css
│   │   │
│   │   ├── context/
│   │   │   ├── AuthContext.js
│   │   │   ├── CartContext.js
│   │   │   └── RestaurantContext.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Landing.js
│   │   │   ├── Home.js
│   │   │   ├── Restaurants.js
│   │   │   ├── RestaurantDetail.js
│   │   │   ├── Cart.js
│   │   │   ├── Payment.js
│   │   │   ├── Orders.js
│   │   │   ├── Feedback.js
│   │   │   ├── Help.js
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   ├── RestaurantLogin.js
│   │   │   ├── RestaurantSignup.js
│   │   │   ├── RestaurantDashboard.js
│   │   │   ├── RestaurantMenu.js
│   │   │   ├── RestaurantOrders.js
│   │   │   └── RestaurantProfile.js
│   │   │
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   │
│   └── package.json
│
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Restaurant.js
│   │   ├── Order.js
│   │   ├── Feedback.js
│   │   └── Support.js
│   │
│   ├── routes/
│   │   ├── auth.js
│   │   ├── restaurants.js
│   │   ├── restaurantRoutes.js
│   │   ├── orders.js
│   │   ├── Feedback.js
│   │   └── Support.js
│   │
│   ├── test/
│   ├── tests/
│   ├── server.js
│   └── package.json
│
├── .github/
│   └── workflow/
│       └── cicd.yml
│
├── .gitignore
├── package.json
└── README.md
```

---

## 🗄️ Database Design

The application uses MongoDB with Mongoose schemas to organize and persist application data.

| Model | Description |
|---|---|
| **User** | Stores customer information, credentials, contact details, and delivery address. |
| **Restaurant** | Stores restaurant owner credentials, restaurant information, cuisine, menu items, and availability. |
| **Order** | Stores customer orders, restaurant references, ordered items, quantities, totals, delivery addresses, and payment statuses. |
| **Feedback** | Stores customer ratings, food quality ratings, delivery speed ratings, and comments. |
| **Support** | Stores customer support requests, issue descriptions, and ticket statuses. |

The application uses Mongoose references to associate orders and feedback with their respective users and restaurants.

---

## 🔌 REST API Endpoints

**Base URL:** `http://localhost:5001`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/user/register` | Register a customer |
| POST | `/api/auth/user/login` | Customer login |
| POST | `/api/auth/restaurant/register` | Register a restaurant |
| POST | `/api/auth/restaurant/login` | Restaurant login |

### Restaurant APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/restaurants` | Retrieve restaurants |
| GET | `/api/restaurants/:id` | Retrieve restaurant details |
| GET | `/api/restaurants/search/:query` | Search restaurants and menu items |
| PUT | `/api/restaurants/:id` | Update restaurant information |
| POST | `/api/restaurants/:id/menu` | Add a menu item |
| PUT | `/api/restaurants/:id/menu/:menuItemId` | Update a menu item |
| DELETE | `/api/restaurants/:id/menu/:menuItemId` | Delete a menu item |

### Restaurant Dashboard APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/restaurant/menu` | Retrieve restaurant menu |
| POST | `/api/restaurant/menu` | Add a menu item |
| PUT | `/api/restaurant/menu/:menuItemId` | Update a menu item |
| DELETE | `/api/restaurant/menu/:menuItemId` | Delete a menu item |
| GET | `/api/restaurant/stats` | Retrieve dashboard statistics |
| GET | `/api/restaurant/orders` | Retrieve restaurant orders |
| PUT | `/api/restaurant/profile` | Update restaurant profile |

### Order APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/orders` | Create an order |
| GET | `/api/orders/user/:userId` | Retrieve customer orders |
| GET | `/api/orders/restaurant/:restaurantId` | Retrieve restaurant orders |
| PATCH | `/api/orders/:id/status` | Update order status |

### Feedback APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/feedback` | Submit feedback |
| GET | `/api/feedback/order/:orderId` | Retrieve order feedback |
| GET | `/api/feedback/restaurant/:restaurantId` | Retrieve restaurant feedback |

### Support APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/support` | Submit a support request |
| GET | `/api/support` | Retrieve support requests |

### Utility Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API information |
| GET | `/health` | Server and database health status |

---

## 🔐 Authentication & Security

The application implements several authentication and security mechanisms:

- **JWT Authentication:** Generates JSON Web Tokens containing account identifiers and role information.
- **Password Hashing:** Uses bcryptjs with a salt factor of 12 to hash passwords before storage.
- **Token Verification:** Backend middleware verifies restaurant authentication tokens for protected restaurant operations.
- **Role-Based Frontend Routing:** Restricts access to customer and restaurant-specific frontend pages.
- **Protected Restaurant Operations:** Applies authentication middleware to restaurant dashboard and management routes.
- **CORS Configuration:** Configures allowed development origins and request methods.

---

## 💳 Payment Processing

The application includes a checkout interface with three payment options:

- Credit/Debit Card
- UPI
- Cash on Delivery (COD)

**Note:** Payment processing is simulated for demonstration purposes. The application does not currently integrate with an external payment gateway or process real financial transactions.

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- MongoDB (local installation or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/reddyvaishnavii/online-food-delivery-platform.git

cd online-food-delivery-platform
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/food-delivery
JWT_SECRET=your_secure_jwt_secret
```

For MongoDB Atlas, replace the local MongoDB URI with your Atlas connection string.

### 4. Start the Backend Server

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5001
```

Health check:

```text
http://localhost:5001/health
```

### 5. Install Frontend Dependencies

Open a new terminal window from the project root:

```bash
cd frontend
npm install
```

### 6. Configure Frontend Environment (Optional)

If the backend runs on a different address, create a `.env` file inside the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5001/api
```

### 7. Start the Frontend

```bash
npm start
```

The frontend will run at:

```text
http://localhost:3000
```

---

## 🧪 Testing

The repository contains backend test suites organized into:

- **Unit Tests:** Authentication middleware and database model behavior.
- **Integration Tests:** Authentication, restaurant, order, feedback, and support API workflows.
- **System Tests:** End-to-end application workflow tests.

The frontend also uses the Create React App testing infrastructure.

**Note:** The backend currently has a placeholder `npm test` script. The test suites are present in the repository, but the backend test runner and corresponding scripts need configuration before they can be executed through the standard npm test command.

---

## 🔄 CI/CD Configuration

The repository includes a GitHub Actions workflow configuration intended to automate:

1. Dependency installation.
2. Backend build verification.
3. Automated testing.
4. Code coverage checks.
5. Static code analysis.
6. Dependency security auditing.

The workflow configuration currently needs path and script corrections before it can be relied upon as an active CI/CD pipeline.

---

## 🎯 Engineering Concepts Demonstrated

Through this project, the team gained practical experience with:

- Full-stack web development using the MERN stack.
- RESTful API design and integration.
- JWT-based authentication and password hashing.
- Role-based application workflows.
- MongoDB schema design and Mongoose relationships.
- React Context API and client-side state management.
- Persistent cart management using localStorage.
- Asynchronous frontend-backend communication.
- Order lifecycle and restaurant management workflows.
- Git-based version control and collaborative development.

---

## 👩‍💻 Contributors

**Team Agile Coders**

This project was collaboratively developed by four contributors:

1. **Vaishnavi Reddy** — [GitHub Profile](https://github.com/reddyvaishnavii)
2. **Thanushree**
3. **Vidyashree**
4. **Soundarya**

---

## 📌 Project Status

- Full-stack application developed.
- Customer and restaurant owner workflows implemented.
- Local development setup available.
- Payment gateway integration not implemented.
- Production deployment not yet configured.
- Screenshots and live demo to be added in future updates.

---

## 📄 License

This project was developed for educational purposes and is showcased as part of a software development portfolio.
