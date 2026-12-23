
# Personal Portfolio Management System

## Assignment 2 – Web Application Architecture with Express.js

**Student:** Mariyam Baltabaeva  
**Group:** [Your Group]

## 1. Project Description

This project is a Personal Portfolio Management System developed using Node.js and Express.js.

The application provides REST API endpoints for managing personal portfolio profiles using CRUD operations.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- Postman
- Visual Studio Code

## 3. Project Architecture

The project follows the MVC architecture:

- **Models:** Manage profile data.
- **Controllers:** Handle application logic and HTTP responses.
- **Routes:** Define API endpoints.
- **Middleware:** Validate incoming data and handle errors.

## 4. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/profiles | Get all profiles |
| GET | /api/profiles/:id | Get profile by ID |
| POST | /api/profiles | Create a profile |
| PUT | /api/profiles/:id | Update a profile |
| DELETE | /api/profiles/:id | Delete a profile |
| GET | /api/health | Check server status |

## 5. Validation and Error Handling

The application validates required profile fields and email format.

- 200 – Successful request
- 201 – Profile created
- 400 – Invalid input
- 404 – Resource or route not found
- 500 – Internal server error

## 6. How to Run the Project

1. Install Node.js.
2. Open the project folder in VS Code.
3. Install dependencies:

   npm install

4. Start the server:

   node app.js

5. Open the API at:

   http://localhost:3000

If port 3000 is unavailable, set another port in PowerShell:

   $env:PORT=3001

   node app.js

## 7. Testing

The API was tested using PowerShell HTTP requests.

The following operations were tested successfully:

- Retrieving all profiles.
- Retrieving a profile by ID.
- Creating a new profile.
- Updating an existing profile.
- Deleting a profile.
- Validating incorrect input.
- Handling missing profiles.
- Handling unknown routes.

## 8. Screenshots

Add screenshots of the following tests:

1. GET all profiles
2. GET profile by ID
3. POST create profile
4. PUT update profile
5. DELETE profile
6. 400 validation error
7. 404 profile not found
8. 404 unknown route
9. Health check

## 9. Conclusion

This project helped me understand REST API development, Express.js, MVC architecture, middleware, CRUD operations, input validation, and error handling.
