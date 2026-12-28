# Dear Data

Dear Data is a simple social media prototype where people can share their thoughts, express themselves, and connect with others through meaningful conversations. It was developed as an educational project to demonstrate frontend development, backend development, database management, API integration, and user authentication.

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript
- Axios

### Backend
- Python
- FastAPI
- SQLModel
- SQLite
- JWT Authentication
- Passlib (Password Hashing)

## Features

- User Registration
- User Login and Logout
- Password Hashing
- JWT Authentication
- Protected Routes
- Create and Display Posts
- Like and Unlike Posts
- User Profile Display

## Website Pages

- Home Page
- Login Page
- Register Page
- Main Feed
- Profile Page
- About Us Page

## Project Folder Structure

    Dear Data/
    │
    ├── backend/
    │   ├── routers/
    │   │   ├── __init__.py
    │   │   ├── users.py
    │   │   ├── auth.py
    │   │   └── posts.py
    │   │
    │   ├── __init__.py
    │   ├── app.py
    │   ├── database.py
    │   └── models.py
    │
    ├── frontend/
    │   ├── pages/
    │   │   ├── about.html
    │   │   ├── feed.html
    │   │   ├── login.html
    │   │   ├── profile.html
    │   │   └── register.html
    │   │
    │   ├── src/
    │   │   ├── css/
    │   │   │   └── style.css
    │   │   └── js/
    │   │       └── script.js
    │   │
    │   └── index.html
    │
    ├── requirements.txt
    ├── .env
    ├── .gitignore
    └── README.md

## Installation and Setup

### 1. Install Python Packages

Open the terminal and install the required packages:

    pip install -r requirements.txt

### 2. Configure Environment Variables

Create a `.env` file in the project root directory.

Add a secret key:

    SECRET_KEY=your-generated-secret-key

Generate your own secret key before running the application.

### 3. Run the Backend

Open the terminal and navigate to the backend folder:

    cd backend

Start the FastAPI server:

    uvicorn app:app --reload (for regular computer)
    uvicorn app:app —- reload --host 0.0.0.0 

The API documentation can be accessed through FastAPI's Swagger UI:

     http://localhost:8000/docs

Alternatively, you can use Postman to send HTTP requests and test the API endpoints.

### 4. Run the Frontend

Open another terminal and navigate to the frontend folder:

    cd frontend

Start the frontend server:

    python -m http.server 5500

Open the website through:

    http://localhost:5500

## Database Structure

Dear Data uses SQLite as its database.

The database contains three main tables:

- **Users** – Stores user information and hashed passwords.
- **Posts** – Stores posts created by users.
- **Likes** – Stores the relationship between users and the posts they like.

## API Endpoints

### Users

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/` | Register a new user |
| POST | `/users/login` | Log in a user |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | `/posts/` | Display all posts |
| GET | `/posts/liked` | Display posts liked by the logged-in user |
| POST | `/posts/` | Create a new post |
| POST | `/posts/{post_id}/like` | Like or unlike a post |

## Authentication and Security

Dear Data uses JWT (JSON Web Token) for user authentication.

- Passwords are hashed before being stored in the database.
- Successful login generates an access token.
- The token is used to access protected endpoints.
- Unauthorized requests to protected endpoints are rejected.

## How to Open the Website

1. Download the project repository.
2. Extract the ZIP file if needed.
3. Open the project folder.
4. Follow the installation and setup instructions.
5. Start both the backend and frontend servers.
6. Open the frontend in your browser.

## Limitations

- Profile editing is not yet available.
- Liked button appearance resets after refreshing the feed, although likes are stored in the database.

## Development Environment

Dear Data was developed using Visual Studio Code through GitHub Codespaces. The project can also be run in other environments that support Python and the required dependencies.
