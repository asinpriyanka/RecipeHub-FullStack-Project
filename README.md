# 🍳 RecipeHub

A full-stack recipe sharing web application where users can create accounts, share recipes, upload food images, like recipes, search recipes, and manage their own recipes.

## ✨ Features

### 👤 User Authentication

- User registration
- User login
- JWT authentication
- Protected routes
- User logout

### 🍳 Recipe Management

- Add new recipes
- Add recipe title and description
- Add recipe category
- Add cooking time
- Add ingredients
- Add cooking instructions
- Upload recipe images
- View all recipes
- Edit own recipes
- Delete own recipes

### ❤️ Recipe Interaction

- Like recipes
- Unlike recipes
- View recipe like count

### 🔍 Search

- Search recipes by title
- Dynamically filter recipes

### 🖼️ Image Upload

- Upload recipe images using Multer
- Display uploaded images on recipe cards

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB
- Mongoose

### Other Technologies

- JWT
- bcrypt
- Multer
- CORS
- dotenv
- Nodemon

## 📁 Project Structure

```text
RecipeHub
│
├── frontend
│   ├── index.html
│   ├── login.html
│   ├── signup.html
│   ├── add-recipe.html
│   ├── my-recipes.html
│   │
│   ├── css
│   │   └── style.css
│   │
│   └── js
│       ├── auth.js
│       └── recipes.js
│
├── backend
│   ├── config
│   │   └── db.js
│   │
│   ├── middleware
│   │   └── authMiddleware.js
│   │
│   ├── models
│   │   ├── User.js
│   │   └── Recipe.js
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   └── recipeRoutes.js
│   │
│   ├── uploads
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md