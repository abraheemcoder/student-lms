# Student LMS API — Project Progress

> **Project:** Student LMS API  
> **Package:** `student-lms-api`  
> **Root folder:** `Project_01 - Student lms`  
> **Backend:** Node.js, Express 5, MongoDB, Mongoose  
> **Architecture:** Modular Monolith  
> **API prefix:** `/api/v1`  
> **Current phase:** Backend Foundation  
> **Frontend:** Planned after the initial backend implementation.

---

## 1. Project Overview

Student LMS API is the backend for a Learning Management System.

The project will support:

- Student registration and authentication.
- Email verification using OTP.
- Password management.
- Admin and trainer role management.
- Assignment creation and management.
- Student assignment submissions.
- Trainer and admin submission reviews.

The backend is being developed first. Frontend development will begin after the initial backend features are implemented and tested.

## 2. Technology Stack

### Currently used

- Node.js
- Express 5
- JavaScript (ES Modules)
- MongoDB
- Mongoose
- dotenv
- CORS

### Installed dependencies for planned features

- Argon2 — password hashing.
- jose — JWT authentication.
- Nodemailer — email delivery.
- express-rate-limit — request rate limiting.
- Zod — request validation (learn and introduce later).
- Helmet — HTTP security headers (introduce later).
- Pino and pino-http — logging (introduce later).

**Learning rule:** Introduce tools and concepts when they become necessary. Do not add advanced abstractions before understanding the fundamentals.

### Development tools

- ESLint
- Prettier
- Git and GitHub
- Postman

## 3. Current Project Structure

```text
src/
├── config/
│   └── database.js
│
├── middlewares/
│   ├── error.middleware.js
│   └── notFound.middleware.js
│
├── modules/
│   ├── assignments/
│   │   ├── assignment.controller.js
│   │   ├── assignment.model.js
│   │   ├── assignment.routes.js
│   │   ├── assignment.service.js
│   │   └── assignment.validation.js
│   │
│   ├── auth/
│   │   ├── auth.controller.js
│   │   ├── auth.routes.js
│   │   ├── auth.service.js
│   │   └── auth.validation.js
│   │
│   ├── submissions/
│   │   ├── submission.controller.js
│   │   ├── submission.model.js
│   │   ├── submission.routes.js
│   │   ├── submission.service.js
│   │   └── submission.validation.js
│   │
│   └── users/
│       ├── user.controller.js
│       ├── user.model.js
│       ├── user.routes.js
│       ├── user.service.js
│       └── user.validation.js
│
├── shared/
│   └── utils/
│       └── apiResponse.js
│
├── app.js
└── server.js
```

The module files are currently placeholders and have not yet been implemented.

## 4. Foundation Progress

### Project configuration

- [x] Node.js project initialized.
- [x] Package name configured as `student-lms-api`.
- [x] ES Modules enabled.
- [x] Express 5 installed.
- [x] Mongoose installed.
- [x] dotenv installed.
- [x] Package lock file present.
- [x] Development script configured.
- [x] Production start script configured.
- [x] ESLint configured.
- [x] Prettier configured.
- [x] Git repository initialized.
- [x] `.gitignore` created.
- [x] `.env.example` created.

### Application foundation

- [x] Express application created in `src/app.js`.
- [x] JSON request parsing configured.
- [x] CORS middleware configured.
- [x] Basic health-check route created.
- [x] Not-found middleware created.
- [x] Central error middleware created.
- [x] Reusable success-response function created.
- [x] MongoDB connection function created.
- [x] Server startup function created.
- [x] Database connection is awaited before starting the server.

### Verification still required

- [ ] Review and clean `.gitignore` future-file entries.
- [ ] Change `.env.example` database name from `lernzora` to `student-lms`.
- [ ] Confirm local `.env` configuration.
- [ ] Confirm MongoDB service or Atlas connection.
- [ ] Run the server successfully.
- [ ] Test health-check route in Postman.
- [ ] Test unknown-route response in Postman.
- [ ] Test error middleware.
- [ ] Run `npm run check` and fix any issues.

**Important:** Source code being present does not mean it has passed runtime testing.

## 5. Reusable Functions and Middleware

### Success response

File: `src/shared/utils/apiResponse.js`

Current implementation:

- [x] Reusable success-response function.
- [x] Supports HTTP status code.
- [x] Supports response message.
- [x] Supports response data.
- [ ] Test it through a controller.

Current response format:

```json
{
  "status": true,
  "message": "Operation successful",
  "data": null
}
```

### Not-found middleware

File: `src/middlewares/notFound.middleware.js`

- [x] Detects unmatched routes.
- [x] Creates a 404 error.
- [x] Passes the error to the central error middleware.
- [ ] Test using Postman.

### Central error middleware

File: `src/middlewares/error.middleware.js`

- [x] Receives errors through Express error handling.
- [x] Handles HTTP status codes.
- [x] Provides a default 500 response.
- [x] Checks whether response headers have already been sent.
- [ ] Test normal and unexpected errors.

### Response consistency

The current project uses `status` as the response boolean key. Keep this format consistent across success and error responses.

## 6. Server and Database

### Database connection

File: `src/config/database.js`

- [x] Mongoose imported.
- [x] Reusable `connectDB()` function created.
- [x] MongoDB connection uses `MONGODB_URI`.
- [x] Connection errors are caught and rethrown.
- [ ] Verify successful database connection locally.

### Server startup

File: `src/server.js`

- [x] dotenv configuration loaded.
- [x] Express application imported.
- [x] Database connection imported.
- [x] Database connection awaited before listening.
- [x] Server startup error handling added.
- [ ] Verify server startup locally.

### Environment variables

Expected local `.env`:

```env
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1

MONGODB_URI=mongodb://127.0.0.1:27017/student-lms

CORS_ORIGIN=http://localhost:5173
```

Do not commit `.env` or real credentials.

## 7. User Roles and Permissions

Three roles:

| Role    | Permissions                                                                            |
| ------- | -------------------------------------------------------------------------------------- |
| Student | Register, verify email, log in and use student features.                               |
| Trainer | Create and manage own assignments and review submissions for own assignments.          |
| Admin   | Manage users, promote students to trainers and manage all assignments and submissions. |

Business rules:

- Public signup always creates a student.
- Users cannot choose their role during public signup.
- Initial admin is created through a secure seed script.
- Only admins can promote students to trainers.
- Trainers and admins can create assignments.
- Trainers can review submissions for assignments they created.
- Admins can review all submissions.
- Students can access only their own submissions.

## 8. Backend Development Roadmap

### Feature 1 — Complete Server and Database Setup

**Status: IMPLEMENTED — TESTING PENDING**

- [x] Express application.
- [x] Database connection function.
- [x] Server startup.
- [x] Health-check route.
- [x] Not-found middleware.
- [x] Error middleware.
- [x] Local server test.
- [x] MongoDB connection test.
- [ ] Postman verification.

### Feature 2 — User Model

**Status: NOT STARTED**

- [ ] Understand Mongoose schemas and models.
- [ ] Create User schema.
- [ ] Add full name.
- [ ] Add email.
- [ ] Add password hash.
- [ ] Add role.
- [ ] Add email verification status.
- [ ] Configure required fields and basic validation.
- [ ] Configure unique email index.
- [ ] Test saving and retrieving a user.

### Feature 3 — Student Signup

**Status: NOT STARTED**

- [ ] Understand request body and controller flow.
- [ ] Create signup route.
- [ ] Validate required fields.
- [ ] Validate email.
- [ ] Validate password.
- [ ] Check duplicate email.
- [ ] Hash password using Argon2.
- [ ] Create student in MongoDB.
- [ ] Set email verification status to false.
- [ ] Return safe user information.
- [ ] Test using Postman.

### Feature 4 — Email Verification Using OTP

**Status: NOT STARTED**

- [ ] Understand OTP generation.
- [ ] Generate secure OTP.
- [ ] Store hashed OTP.
- [ ] Configure OTP expiration.
- [ ] Configure Nodemailer.
- [ ] Send verification email.
- [ ] Validate submitted OTP.
- [ ] Handle incorrect and expired OTP.
- [ ] Prevent OTP reuse.
- [ ] Implement resend OTP.
- [ ] Mark email as verified.
- [ ] Test using Postman.

### Feature 5 — Student Login

**Status: NOT STARTED**

- [ ] Create login route.
- [ ] Validate email and password.
- [ ] Find user in MongoDB.
- [ ] Check email verification.
- [ ] Compare password using Argon2.
- [ ] Understand JWT fundamentals.
- [ ] Generate JWT using jose.
- [ ] Return safe user information and token.
- [ ] Test login scenarios.

### Feature 6 — Forgot and Reset Password

**Status: NOT STARTED**

- [ ] Create forgot-password route.
- [ ] Generate reset OTP.
- [ ] Store hashed OTP and expiration.
- [ ] Send reset email.
- [ ] Verify reset OTP.
- [ ] Validate new password.
- [ ] Hash new password.
- [ ] Update password in MongoDB.
- [ ] Prevent OTP reuse.
- [ ] Test password reset.

### Feature 7 — Initial Admin Creation

**Status: NOT STARTED**

- [ ] Understand Node.js seed scripts.
- [ ] Create admin seed script.
- [ ] Read admin credentials from environment variables.
- [ ] Hash admin password.
- [ ] Create admin user.
- [ ] Prevent duplicate admin creation.
- [ ] Test admin login.

### Feature 8 — Promote Student to Trainer

**Status: NOT STARTED**

- [ ] Create admin-only endpoint.
- [ ] Understand authentication middleware.
- [ ] Understand authorization middleware.
- [ ] Validate target user ID.
- [ ] Find target student.
- [ ] Update role to trainer.
- [ ] Return safe user information.
- [ ] Test admin and non-admin access.

### Feature 9 — Trainer Creates Assignment

**Status: NOT STARTED**

- [ ] Create Assignment model.
- [ ] Understand assignment fields.
- [ ] Define title and description.
- [ ] Define instructions.
- [ ] Define deadline.
- [ ] Define assignment status.
- [ ] Create assignment service.
- [ ] Create assignment controller.
- [ ] Create assignment routes.
- [ ] Store creator's user ID.
- [ ] Allow trainers and admins.
- [ ] Test using Postman.

## 9. Initial API Endpoint Plan

| Method | Endpoint                                         | Access        |
| ------ | ------------------------------------------------ | ------------- |
| POST   | `/api/v1/auth/signup`                            | Public        |
| POST   | `/api/v1/auth/verify-email`                      | Public        |
| POST   | `/api/v1/auth/resend-otp`                        | Public        |
| POST   | `/api/v1/auth/login`                             | Public        |
| POST   | `/api/v1/auth/forgot-password`                   | Public        |
| POST   | `/api/v1/auth/reset-password`                    | Public        |
| POST   | `/api/v1/auth/change-password`                   | Authenticated |
| PATCH  | `/api/v1/admin/users/:userId/promote-to-trainer` | Admin         |
| POST   | `/api/v1/assignments`                            | Trainer/Admin |

## 10. Security Requirements

- [ ] Never store plaintext passwords.
- [ ] Hash passwords using Argon2.
- [ ] Never store plaintext OTPs.
- [ ] Enforce OTP expiration and attempt limits.
- [ ] Prevent OTP reuse.
- [ ] Keep JWT secrets in environment variables.
- [ ] Prevent public admin registration.
- [ ] Validate incoming request data.
- [ ] Protect authenticated routes.
- [ ] Enforce role-based permissions.
- [ ] Do not expose password hashes or OTP data.
- [ ] Never commit `.env` or real secrets.

Security features will be introduced step by step as their related concepts are learned.

## 11. Postman Testing Plan

### Server and middleware

- [ ] Test health-check endpoint.
- [ ] Test unknown route.
- [ ] Test error response.
- [ ] Test success response format.

### Authentication

- [ ] Signup with valid data.
- [ ] Signup with missing fields.
- [ ] Signup with invalid email.
- [ ] Signup with weak password.
- [ ] Signup with duplicate email.
- [ ] Verify correct OTP.
- [ ] Reject incorrect OTP.
- [ ] Reject expired OTP.
- [ ] Resend OTP.
- [ ] Login with correct credentials.
- [ ] Reject incorrect credentials.
- [ ] Reject login before email verification.
- [ ] Request password reset.
- [ ] Reset password successfully.
- [ ] Login with the new password.

### Admin and trainer

- [ ] Create initial admin.
- [ ] Admin login.
- [ ] Promote student to trainer.
- [ ] Reject promotion by student.
- [ ] Reject promotion by trainer.
- [ ] Reject invalid user ID.

### Assignments

- [ ] Create assignment as trainer.
- [ ] Create assignment as admin.
- [ ] Reject assignment creation by student.
- [ ] Reject unauthenticated request.
- [ ] Reject invalid assignment data.

Automated testing is planned for a later stage. Manual Postman testing is the first testing milestone.

## 12. Later Development

- Assignment listing and details.
- Assignment editing and archiving.
- Student assignment submissions.
- Source code URL and live demo URL.
- Trainer submission review.
- Admin submission review.
- Approval and rejection with feedback.
- Submission ownership and permissions.
- Audit history.
- Automated backend testing.
- API documentation.
- Deployment and production configuration.

## 13. Frontend Plan

Frontend development starts after the initial backend API is implemented and manually tested.

Planned stack:

- React
- TypeScript
- Tailwind CSS
- Axios
- React Hook Form
- Zod

Initial frontend features:

- Student signup.
- Email verification.
- Login.
- Forgot password.
- Password reset.
- Student dashboard.
- Trainer dashboard.
- Admin dashboard.

## 14. Development Rules

1. Build one feature at a time.
2. Understand the concept before using it.
3. Prefer simple code while learning backend fundamentals.
4. Use reusable functions and middleware from the beginning.
5. Keep controllers responsible for HTTP handling.
6. Keep business logic in services when the feature requires it.
7. Handle errors consistently.
8. Protect sensitive information.
9. Review code before marking features complete.
10. Test endpoints with Postman.
11. Fix failed tests before moving forward.
12. Update this document after each completed feature.

**Completion rule:** A feature is marked COMPLETE only after implementation, code review, and required manual tests have passed.

---

## Current Overall Status

| Area                         | Status                                    |
| ---------------------------- | ----------------------------------------- |
| Project configuration        | Configured                                |
| Express application          | Implemented                               |
| MongoDB connection code      | Implemented, runtime verification pending |
| Server startup               | Implemented, runtime verification pending |
| Reusable response function   | Implemented                               |
| Error middleware             | Implemented                               |
| Not-found middleware         | Implemented                               |
| User model                   | Not started                               |
| Signup and authentication    | Not started                               |
| OTP verification             | Not started                               |
| Admin and trainer management | Not started                               |
| Assignment creation          | Not started                               |
| Postman testing              | Pending                                   |
| Frontend                     | Planned                                   |

**Next task:** Run the server, verify the MongoDB connection, and test the health-check and middleware responses in Postman. Then build the User model.
