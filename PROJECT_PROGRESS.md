# Student LMS API — Project Progress

> **Project:** Student LMS API  
> **Package:** `student-lms-api`  
> **Root folder:** `Project_01 - Student lms`  
> **Backend:** Node.js, Express 5, MongoDB, Mongoose  
> **Language:** JavaScript (ES Modules)  
> **Architecture:** Modular Monolith  
> **API prefix:** `/api/v1`  
> **Current phase:** Student Signup  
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

The backend is being developed first. Frontend development will begin after the initial backend features are implemented and manually tested.

## 2. Technology Stack

### Currently used

- Node.js
- Express 5
- JavaScript (ES Modules)
- MongoDB
- Mongoose
- dotenv
- CORS
- Argon2

### Installed dependencies for planned features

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
├── routes/
│   └── index.js
│
├── shared/
│   └── utils/
│       ├── errorResponse.js
│       └── successResponse.js
│
├── app.js
└── server.js
```

The auth controller, auth routes, and user model have been implemented. The other listed module files are currently placeholders.

## 4. Project Configuration Progress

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
- [x] `npm run check` passed according to the latest user verification.

## 5. Application Foundation

### Express application

File: `src/app.js`

- [x] Express application created.
- [x] JSON request parsing configured.
- [x] CORS middleware registered.
- [x] Basic health-check route created.
- [x] Main API router registered at `/api/v1`.
- [x] Not-found middleware registered.
- [x] Central error middleware registered.

### Not-found middleware

File: `src/middlewares/notFound.middleware.js`

- [x] Detects unmatched routes.
- [x] Creates a 404 error.
- [x] Passes the error to central error middleware.
- [x] Unknown-route behavior tested successfully.

### Central error middleware

File: `src/middlewares/error.middleware.js`

- [x] Receives errors through Express error handling.
- [x] Handles HTTP status codes.
- [x] Provides a default 500 response.
- [x] Checks whether response headers have already been sent.
- [x] Uses a consistent error response format.

### Server and database

Files:
- `src/server.js`
- `src/config/database.js`

- [x] dotenv configuration loaded.
- [x] Mongoose connection function created.
- [x] MongoDB connection uses `MONGODB_URI`.
- [x] Database connection errors are caught and rethrown.
- [x] Database connection is awaited before starting the server.
- [x] Server startup error handling added.
- [x] MongoDB connection verified successfully.
- [x] Server startup verified successfully.

### Foundation verification

- [x] Server starts successfully.
- [x] MongoDB connects successfully.
- [x] Health-check endpoint tested in Postman.
- [x] Unknown-route endpoint tested in Postman.
- [x] `npm run check` passed.

**Feature 1 — Complete Server and Database Setup: COMPLETE.**

## 6. Reusable Response Utilities

### Success response

File: `src/shared/utils/successResponse.js`

- [x] Reusable success-response function created.
- [x] Supports HTTP status code.
- [x] Supports response message.
- [x] Supports response data.
- [x] Used in the signup controller.

Response format:

```json
{
  "status": true,
  "message": "Operation successful",
  "data": null
}
```

### Error response

File: `src/shared/utils/errorResponse.js`

- [x] Reusable error creation function created.
- [x] Supports HTTP status code.
- [x] Supports error message.
- [x] Used in the signup controller.
- [x] Works with the central error middleware.

Current function signature:

```javascript
errorResponse(statusCode, message)
```

Example:

```javascript
throw errorResponse(400, "All fields are required");
```

The helper creates an Error object and attaches the HTTP status code. The central error middleware sends the HTTP response.

### Response consistency

The project uses `status` as the response boolean key.

- Success: `status: true`
- Error: `status: false`

Keep this response format consistent throughout the backend.

## 7. Environment Variables

File: `.env.example`

Current variables include:

- `NODE_ENV`
- `PORT`
- `API_PREFIX`
- `MONGODB_URI`
- `CORS_ORIGIN`
- `JWT_SECRET`
- `JWT_ACCESS_EXPIRES_IN`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `EMAIL_FROM`
- `OTP_EXPIRES_IN_MINUTES`

Local development configuration should use the intended database:

```env
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1

MONGODB_URI=mongodb://127.0.0.1:27017/student-lms

CORS_ORIGIN=http://localhost:5173
```

**Remaining configuration review:**

- [ ] Put the local MongoDB URI in `.env.example` as a safe development example.
- [ ] Confirm the local `.env` has the correct database URI.
- [ ] Later, configure CORS to use the `CORS_ORIGIN` environment variable. The current `cors()` call does not use that variable yet.
- [ ] Keep real credentials and secrets out of Git.

## 8. User Roles and Permissions

Three roles:

| Role | Permissions |
|---|---|
| Student | Register, verify email, log in and use student features. |
| Trainer | Create and manage own assignments and review submissions for own assignments. |
| Admin | Manage users, promote students to trainers and manage all assignments and submissions. |

Business rules:

- Public signup always creates a student.
- Users cannot choose their role during public signup.
- Initial admin is created through a secure seed script.
- Only admins can promote students to trainers.
- Trainers and admins can create assignments.
- Trainers can review submissions for assignments they created.
- Admins can review all submissions.
- Students can access only their own submissions.

## 9. Backend Development Roadmap

### Feature 1 — Complete Server and Database Setup

**Status: COMPLETE**

- [x] Express application.
- [x] Database connection function.
- [x] Server startup.
- [x] Health-check route.
- [x] Not-found middleware.
- [x] Error middleware.
- [x] MongoDB connection verified.
- [x] Server startup verified.
- [x] Health-check tested in Postman.
- [x] Unknown-route tested in Postman.
- [x] Project checks passed.

### Feature 2 — User Model

**Status: IMPLEMENTED — MODEL TESTING PENDING**

File: `src/modules/users/user.model.js`

- [x] Understand basic Mongoose schema and model concepts.
- [x] Create User schema.
- [x] Add `fullName`.
- [x] Add `email`.
- [x] Add `password`.
- [x] Add `role`.
- [x] Add `isEmailVerified`.
- [x] Configure required fields.
- [x] Configure basic field validation.
- [x] Configure unique email index.
- [x] Configure `timestamps: true`.
- [x] Configure password field with `select: false`.
- [ ] Test saving a user.
- [ ] Test retrieving a user.
- [ ] Verify password is excluded from normal query results.
- [ ] Verify duplicate email is rejected by MongoDB.

### Feature 3 — Student Signup

**Status: IMPLEMENTED — CODE REVIEW AND POSTMAN TESTING PENDING**

Files:

- `src/modules/auth/auth.controller.js`
- `src/modules/auth/auth.routes.js`
- `src/routes/index.js`
- `src/shared/utils/errorResponse.js`
- `src/shared/utils/successResponse.js`

Implemented:

- [x] Create signup controller.
- [x] Create signup route.
- [x] Register auth routes in the main router.
- [x] Use `/api/v1/auth/signup`.
- [x] Validate required fields.
- [x] Validate input types.
- [x] Normalize full name and email.
- [x] Validate full name length.
- [x] Validate email format.
- [x] Validate minimum password length.
- [x] Check for an existing email.
- [x] Hash password using Argon2.
- [x] Create user in MongoDB.
- [x] Use student as the default role.
- [x] Set email verification status to false.
- [x] Return safe user information.
- [x] Use reusable success response.
- [x] Use reusable error response with central error middleware.
- [x] Handle MongoDB duplicate-key error code `11000`.

**Code review issue to fix before Postman testing:**

In `auth.controller.js`, the `catch` block handles duplicate-key errors but currently does not rethrow other errors.

Add `throw error;` after the duplicate-key condition:

```javascript
} catch (error) {
  if (error.code === 11000) {
    throw errorResponse(409, "Email is already registered");
  }

  throw error;
}
```

Without this fix, unexpected database errors can be swallowed and the request may remain unanswered.

**Additional model review note:**

The User schema currently has `minlength: 8` on the password field. Signup already validates the original password before hashing it. Since the database stores the Argon2 hash, consider removing this schema-level password `minlength` rule to avoid confusing validation of the stored hash with validation of the user's original password.

**Remaining signup tasks:**

- [ ] Fix the error-handling issue described above.
- [ ] Run `npm run check`.
- [ ] Test valid signup → 201 Created.
- [ ] Test missing fields → 400 Bad Request.
- [ ] Test invalid email → 400 Bad Request.
- [ ] Test short password → 400 Bad Request.
- [ ] Test duplicate email → 409 Conflict.
- [ ] Test that sending `role: "admin"` still creates a student.
- [ ] Verify the password is hashed in MongoDB.
- [ ] Verify the password is not included in the API response.
- [ ] Verify `isEmailVerified` is false.
- [ ] Verify the user is saved in MongoDB.

### Feature 4 — Email Verification Using OTP

**Status: NOT STARTED**

- [ ] Understand OTP generation.
- [ ] Generate a secure OTP.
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
- [ ] Retrieve password using `.select("+password")`.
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

## 10. Initial API Endpoint Plan

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/signup` | Public |
| POST | `/api/v1/auth/verify-email` | Public |
| POST | `/api/v1/auth/resend-otp` | Public |
| POST | `/api/v1/auth/login` | Public |
| POST | `/api/v1/auth/forgot-password` | Public |
| POST | `/api/v1/auth/reset-password` | Public |
| POST | `/api/v1/auth/change-password` | Authenticated |
| PATCH | `/api/v1/admin/users/:userId/promote-to-trainer` | Admin |
| POST | `/api/v1/assignments` | Trainer/Admin |

## 11. Security Requirements

- [ ] Never store plaintext passwords.
- [x] Hash signup passwords using Argon2.
- [x] Exclude password from normal user query results.
- [x] Do not return password in signup response.
- [x] Do not accept public role selection during signup.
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

## 12. Postman Testing Plan

### Server and middleware

- [x] Test health-check endpoint.
- [x] Test unknown route.
- [ ] Test a normal error response.
- [ ] Test success response format.

### User model and signup

- [ ] Create and save a user.
- [ ] Retrieve a user.
- [ ] Verify password is excluded by default.
- [ ] Signup with valid data.
- [ ] Signup with missing fields.
- [ ] Signup with invalid input types.
- [ ] Signup with invalid email.
- [ ] Signup with weak password.
- [ ] Signup with duplicate email.
- [ ] Verify role remains student if client sends another role.
- [ ] Verify password is hashed.
- [ ] Verify password is not returned in the response.
- [ ] Verify email verification status is false.

### Email verification

- [ ] Verify correct OTP.
- [ ] Reject incorrect OTP.
- [ ] Reject expired OTP.
- [ ] Resend OTP.
- [ ] Prevent OTP reuse.

### Login and password management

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

## 13. Later Development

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

### Submission business rules

- Trainers may review submissions only for assignments they created.
- Admins may review all submissions.
- Students can access only their own submissions.
- Each student has one submission record per assignment.
- Rejected submissions can be updated repeatedly in the same record.
- Updating a rejected submission resets its status to pending and clears previous review feedback, reviewer, and review date.
- Approved submissions are locked.
- A submission requires a source code URL, live demo URL, and description.
- Late submissions are accepted and automatically marked late.
- Important changes and reviews should be audited.

Automated testing is deferred until after the initial manual Postman testing.

## 14. Frontend Plan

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

## 15. Development Rules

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
13. Do not introduce advanced tools before learning the fundamentals.
14. Keep implementation, code review, and manual testing as separate completion checkpoints.

**Completion rule:** A feature is marked COMPLETE only after implementation, code review, and required manual tests have passed.

---

## Current Overall Status

| Area | Status |
|---|---|
| Project configuration | Configured |
| Express application | Implemented and tested |
| MongoDB connection | Implemented and verified |
| Server startup | Implemented and verified |
| Not-found middleware | Implemented and tested |
| Central error middleware | Implemented |
| Success response utility | Implemented |
| Error response utility | Implemented |
| User model | Implemented; model tests pending |
| Student signup | Implemented; code fix and Postman tests pending |
| OTP verification | Not started |
| Login | Not started |
| Password reset | Not started |
| Initial admin creation | Not started |
| Trainer promotion | Not started |
| Assignment creation | Not started |
| Submission management | Planned |
| Frontend | Planned |

**Immediate next task:**

1. Fix the missing `throw error;` in the signup controller's catch block.
2. Remove or reconsider the password `minlength` rule on the stored hash field.
3. Run `npm run check`.
4. Test the signup endpoint and all listed signup scenarios in Postman.
5. Mark Feature 2 and Feature 3 complete only after their required tests pass.
6. Move to Feature 4 — Email Verification Using OTP.
