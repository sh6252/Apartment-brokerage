# 🛒 Subscription Management System

A modern full-stack web application for managing subscriptions, products, and user purchases with a clean, responsive interface.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Contributing](#contributing)

## 🎯 Overview

This subscription management system provides a comprehensive solution for businesses to manage their products, packages, and customer subscriptions. Built with modern technologies, it offers a seamless user experience with robust backend functionality.

## ✨ Features

- 🔐 **User Authentication & Authorization**
- 👥 **User Management System**
- 📦 **Product & Package Management**
- 💳 **Purchase Tracking & History**
- 🎨 **Responsive Material-UI Design**
- 🔄 **Real-time State Management with Redux**
- 📊 **Admin Dashboard**
- 🛡️ **Secure API with Entity Framework**

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Material-UI (MUI)** - Component library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling
- **Formik & Yup** - Form validation

### Backend
- **ASP.NET Core 6** - Web API framework
- **Entity Framework Core** - ORM
- **SQL Server** - Database
- **AutoMapper** - Object mapping
- **Swagger** - API documentation

### Architecture
- **Layered Architecture** (DAL, BLL, DTO)
- **Repository Pattern**
- **Dependency Injection**

## 📁 Project Structure

```
project-fullstack/
├── client/                     # React Frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── features/          # Feature-based modules
│   │   │   ├── packages/      # Package management
│   │   │   ├── products/      # Product management
│   │   │   ├── purchases/     # Purchase tracking
│   │   │   └── users/         # User management
│   │   ├── pages/             # Page components
│   │   └── store/             # Redux store
│   └── package.json
├── WebApplication1/           # .NET Backend
│   ├── BLL/                   # Business Logic Layer
│   ├── DAL/                   # Data Access Layer
│   ├── DTO/                   # Data Transfer Objects
│   └── WebApplication1/       # Web API Controllers
└── README.md
```

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **.NET 6 SDK**
- **SQL Server** (LocalDB or full version)
- **Visual Studio** or **VS Code** (recommended)

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd project-fullstack
```

### 2. Backend Setup
```bash
cd WebApplication1
dotnet restore
```

### 3. Database Setup
```bash
# Update connection string in appsettings.json
# Run migrations
dotnet ef database update --project DAL
```

### 4. Frontend Setup
```bash
cd client
npm install
```

## 🏃‍♂️ Running the Application

### Start Backend (API)
```bash
cd WebApplication1/WebApplication1
dotnet run
```
The API will be available at `https://localhost:7xxx` (check console output)

### Start Frontend
```bash
cd client
npm run dev
```
The React app will be available at `http://localhost:5173`

## 📡 API Endpoints

### Users
- `GET /api/User` - Get all users
- `POST /api/User` - Create new user
- `PUT /api/User/{id}` - Update user
- `DELETE /api/User/{id}` - Delete user

### Products
- `GET /api/Product` - Get all products
- `POST /api/Product` - Create new product
- `PUT /api/Product/{id}` - Update product
- `DELETE /api/Product/{id}` - Delete product

### Packages
- `GET /api/Package` - Get all packages
- `POST /api/Package` - Create new package
- `PUT /api/Package/{id}` - Update package
- `DELETE /api/Package/{id}` - Delete package

### Purchases
- `GET /api/Purchase` - Get all purchases
- `POST /api/Purchase` - Create new purchase
- `GET /api/Purchase/user/{userId}` - Get user purchases

## 🗄️ Database Schema

The application uses the following main entities:

- **Users** - Customer information and authentication
- **Products** - Individual items for sale
- **Packages** - Bundled products with special pricing
- **Purchases** - Transaction records linking users to products/packages

## 🔧 Development

### Available Scripts

#### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

#### Backend
```bash
dotnet run                    # Start the API
dotnet build                  # Build the solution
dotnet ef migrations add <name>  # Add new migration
dotnet ef database update    # Update database
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ using React and ASP.NET Core**