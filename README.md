<<<<<<< HEAD
=======

>>>>>>> 779f6ed66c6e4ba0ecb7baff8ae271940dab3502
# Personal Portfolio Management System

## Assignment 2 – Web Application Architecture with Express.js

**Student:** Mariyam Baltabaeva  
<<<<<<< HEAD
**Group:** SE-2510
=======
**Group:** [Your Group]
>>>>>>> 779f6ed66c6e4ba0ecb7baff8ae271940dab3502

## 1. Project Description

This project is a Personal Portfolio Management System developed using Node.js and Express.js.

<<<<<<< HEAD
The application provides REST API endpoints for managing personal profiles and their skills using CRUD (Create, Read, Update, Delete) operations.

Users can create, retrieve, update, and delete profile information and manage skills associated with profiles.
=======
The application provides REST API endpoints for managing personal portfolio profiles using CRUD operations.
>>>>>>> 779f6ed66c6e4ba0ecb7baff8ae271940dab3502

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- Postman
- Visual Studio Code

## 3. Project Architecture

<<<<<<< HEAD
The project follows the MVC (Model-View-Controller) architecture.

- **Models:** Manage profile and skill data.
- **Controllers:** Handle application logic and HTTP responses.
- **Routes:** Define API endpoints and connect requests to controllers.
- **Middleware:** Validate incoming data and handle errors.

The project has a modular structure that separates application logic into different files and folders.

## 4. API Endpoints

### Profile Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/profiles` | Get all profiles |
| GET | `/api/profiles/:id` | Get a profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

### Skill Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/skills` | Get all skills |
| GET | `/api/skills/:id` | Get a skill by ID |
| POST | `/api/skills` | Create a new skill |
| PUT | `/api/skills/:id` | Update an existing skill |
| DELETE | `/api/skills/:id` | Delete a skill |

### Additional Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server status |

## 5. Validation and Error Handling

The application uses middleware to validate incoming profile and skill data before creating or updating records.

Profile validation checks that all required fields are provided and that the email address has a valid format.

The application handles HTTP status codes as follows:

- **200 OK** – Request completed successfully.
- **201 Created** – A new profile or skill was created.
- **400 Bad Request** – Invalid or missing input data.
- **404 Not Found** – Requested resource or route does not exist.
- **500 Internal Server Error** – Unexpected server error.

A centralized error-handling middleware is used to manage application errors.

## 6. How to Run the Project

### Prerequisites

- Node.js installed
- Visual Studio Code

### Installation

1. Open the project folder in Visual Studio Code.
2. Open the terminal in the project directory.
3. Install the dependencies:

```bash
npm install
```

### Start the Server

Run the following command:

```bash
node app.js
```

The server uses port `3000` by default.

If port `3000` is unavailable, you can use port `3001` in PowerShell:

```powershell
$env:PORT=3001
node app.js
```

The API will then be available at:

`http://localhost:3001`

Health check endpoint:

`http://localhost:3001/api/health`

## 7. Testing

The API endpoints were tested using Postman.

The following operations were tested successfully:

### Profile Testing

=======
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

>>>>>>> 779f6ed66c6e4ba0ecb7baff8ae271940dab3502
- Retrieving all profiles.
- Retrieving a profile by ID.
- Creating a new profile.
- Updating an existing profile.
- Deleting a profile.
<<<<<<< HEAD
- Validating incorrect input data.
- Handling missing profiles.
- Handling unknown routes.

### Skill Testing

- Retrieving all skills.
- Retrieving a skill by ID.
- Creating a new skill.
- Updating an existing skill.
- Deleting a skill.

### Additional Testing

- Checking server status using the health endpoint.
- Verifying successful responses (`200 OK` and `201 Created`).
- Verifying error responses (`400 Bad Request` and `404 Not Found`).

## 8. Screenshots

Postman screenshots are in the [`screenshots`](screenshots/) folder:

1. [Health check](screenshots/01-health-check.png)
2. [GET all profiles](screenshots/02-get-all-profiles.png)
3. [GET profile by ID](screenshots/03-get-profile-by-id.png)
4. [POST create profile](screenshots/04-post-create-profile.png)
5. [PUT update profile](screenshots/05-put-update-profile.png)
6. [DELETE profile](screenshots/06-delete-profile.png)
7. [Invalid profile (400)](screenshots/07-invalid-profile-400.png)
8. [Missing profile (404)](screenshots/08-missing-profile-404.png)
9. [Unknown route (404)](screenshots/09-unknown-route-404.png)
10. [GET all skills](screenshots/10-get-all-skills.png)
11. [GET skill by ID](screenshots/11-get-skill-by-id.png)
12. [POST create skill](screenshots/12-post-create-skill.png)
13. [PUT update skill](screenshots/13-put-update-skill.png)
14. [DELETE skill](screenshots/14-delete-skill.png)

## 9. Conclusion

This project helped me gain practical experience in developing REST APIs using Node.js and Express.js.

I learned how to organize an application using MVC architecture, implement CRUD operations, create routes and controllers, use middleware for input validation, and handle errors with appropriate HTTP status codes.

I also gained experience testing API endpoints using Postman.
=======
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
>>>>>>> 779f6ed66c6e4ba0ecb7baff8ae271940dab3502
