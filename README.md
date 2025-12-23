# Secure User Profile & Access Control System

A complete end-to-end secure authentication system with encrypted user profiles, JWT-based access control, and comprehensive security measures.

## 📋 Project Overview

This project demonstrates a production-ready authentication and user profile management system with advanced security features. It implements secure password hashing, JWT-based stateless authentication, AES-256 encryption for sensitive data, and a protected API that only authorized users can access.

The system includes a full-stack implementation with:
- **Backend API** built with Node.js & Express.js
- **React Frontend** for user interaction
- **MongoDB Database** for persistent storage
- **JWT Authentication** for secure token-based access
- **AES-256 Encryption** for sensitive data like Aadhaar numbers
- **Jest Test Suite** for comprehensive unit testing

## ✨ Features

### Backend Features
- ✅ **User Registration** - Create new user accounts with validation
- ✅ **Secure Login** - Password verification using bcrypt hashing
- ✅ **JWT Authentication** - Stateless token-based authentication with expiration
- ✅ **Protected Routes** - Middleware-based access control for sensitive endpoints
- ✅ **Data Encryption** - AES-256 encryption for Aadhaar numbers
- ✅ **Error Handling** - Comprehensive error responses with proper HTTP status codes
- ✅ **CORS Support** - Secure cross-origin resource sharing
- ✅ **Environment Variables** - Configuration via `.env` file

### Frontend Features
- ✅ **Login Page** - User authentication interface
- ✅ **Registration Page** - New user account creation
- ✅ **Profile Dashboard** - Protected user profile view
- ✅ **Token Management** - Automatic token storage in localStorage
- ✅ **Session Persistence** - Maintain login state across page refreshes
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **Route Protection** - Unauthorized users redirected to login

### Security Features
- 🔐 **Password Hashing** - bcrypt with salt rounds for password security
- 🔐 **JWT Tokens** - Secure, stateless authentication tokens
- 🔐 **Token Expiration** - Default 1-hour token validity
- 🔐 **AES-256 Encryption** - Military-grade encryption for sensitive data
- 🔐 **Input Validation** - Server-side validation for all inputs
- 🔐 **Error Masking** - Generic error messages to prevent information leakage
- 🔐 **CORS** - Restricted origin access

## 🛠 Tech Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Backend Runtime** | Node.js | 14+ |
| **Backend Framework** | Express.js | ^4.18.2 |
| **Database** | MongoDB | 4.0+ |
| **Database ODM** | Mongoose | ^7.5.0 |
| **Authentication** | JWT (jsonwebtoken) | ^9.0.2 |
| **Password Hashing** | bcryptjs | ^2.4.3 |
| **Encryption** | crypto (Node.js built-in) | - |
| **Environment** | dotenv | ^16.3.1 |
| **Frontend** | React.js | ^18.2.0 |
| **Routing** | react-router-dom | ^6.14.2 |
| **HTTP Client** | axios | ^1.5.0 |
| **Testing** | Jest | ^29.7.0 |

## 📁 Project Structure

```
LenDenClubAssi1/
├── backend/
│   ├── controllers/
│   │   ├── authController.js       # Login & Register logic
│   │   └── profileController.js    # Profile retrieval logic
│   ├── models/
│   │   └── User.js                # MongoDB User schema
│   ├── routes/
│   │   ├── authRoutes.js          # Auth endpoints
│   │   └── profileRoutes.js       # Profile endpoints
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT validation
│   │   └── errorHandler.js        # Global error handling
│   ├── utils/
│   │   ├── encryption.js          # AES-256 encrypt/decrypt
│   │   └── tokenUtils.js          # JWT token generation/validation
│   ├── tests/
│   │   ├── encryption.test.js     # Encryption tests
│   │   ├── tokenUtils.test.js     # Token validation tests
│   │   └── authMiddleware.test.js # Middleware tests
│   ├── package.json               # Backend dependencies
│   ├── server.js                  # Express app setup
│   └── .env.example               # Environment variables template
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js           # Login page component
│   │   │   ├── Register.js        # Registration page component
│   │   │   └── Profile.js         # User profile page
│   │   ├── services/
│   │   │   └── authService.js     # API calls
│   │   ├── styles/
│   │   │   ├── Auth.css           # Login/Register styling
│   │   │   └── Profile.css        # Profile page styling
│   │   ├── App.js                 # Main app component & routing
│   │   ├── App.css                # Global styles
│   │   └── index.js               # React entry point
│   ├── public/
│   │   └── index.html             # HTML template
│   └── package.json               # Frontend dependencies
│
└── README.md                      # This file
```

## 🚀 How to Run

### Prerequisites
- Node.js (v14 or higher) installed
- MongoDB running locally or connection string to cloud MongoDB
- npm or yarn package manager

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file from template:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/secure-profile-db
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-minimum-32-characters
   JWT_EXPIRATION=1h
   ENCRYPTION_KEY=your-encryption-secret-key-change-this-in-production-32-characters
   PORT=5000
   NODE_ENV=development
   ```

   **Important:** Change `JWT_SECRET` and `ENCRYPTION_KEY` to strong random values in production.

5. **Start MongoDB** (if running locally):
   ```bash
   # Windows
   mongod
   
   # macOS with Homebrew
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   ```

6. **Run the backend server:**
   ```bash
   npm start
   ```
   
   Server will run on `http://localhost:5000`

7. **Run tests:**
   ```bash
   npm test
   ```

### Frontend Setup

1. **Open new terminal and navigate to frontend:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```
   
   Frontend will open at `http://localhost:3000`

## 📡 API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "aadhaarNumber": "123456789012"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Logged in successfully",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Profile Endpoints

#### Get User Profile (Protected)
```http
GET /api/profile
Authorization: Bearer <JWT_TOKEN>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Profile retrieved successfully",
  "data": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "aadhaarNumber": "123456789012",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "No token provided. Please login first."
}
```

### Health Check
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## 🔒 Security Measures

### 1. **Password Security**
- Passwords hashed using bcryptjs with 10 salt rounds
- Passwords never stored in plain text
- Passwords never returned in API responses

### 2. **Token Security**
- JWT tokens with 1-hour expiration
- Tokens validated on every protected route
- Invalid/expired tokens rejected with 401 status
- Token stored client-side in localStorage (XSS protected in production with httpOnly cookies)

### 3. **Data Encryption**
- Aadhaar numbers encrypted with AES-256-CBC before database storage
- Random initialization vector (IV) generated for each encryption
- IV included in encrypted data for decryption
- Aadhaar automatically decrypted on profile retrieval

### 4. **Input Validation**
- Email format validation
- Password minimum length requirement (6 characters)
- Aadhaar number format validation (12 digits)
- Server-side validation on all endpoints

### 5. **Error Handling**
- Generic error messages to prevent information leakage
- No sensitive information in error responses
- Proper HTTP status codes (400, 401, 404, 500)
- Duplicate email detection with user-friendly message

### 6. **Database Security**
- MongoDB connection string from environment variables
- Unique index on email field prevents duplicates
- Mongoose schema validation
- Data timestamps for audit trail

### 7. **CORS Protection**
- CORS enabled for frontend development
- Can be restricted to specific origins in production

## 🧪 Testing

### Run All Tests
```bash
cd backend
npm test
```

### Test Coverage

The project includes Jest unit tests for:

1. **Encryption Tests** (`encryption.test.js`)
   - ✅ Encrypt string successfully
   - ✅ Decrypt encrypted string
   - ✅ Handle empty/null data
   - ✅ Encrypt/decrypt round trip
   - ✅ Special characters handling

2. **Token Utility Tests** (`tokenUtils.test.js`)
   - ✅ Generate valid JWT token
   - ✅ Validate token correctly
   - ✅ Handle token expiration
   - ✅ Reject invalid tokens
   - ✅ Handle Bearer prefix

3. **Auth Middleware Tests** (`authMiddleware.test.js`)
   - ✅ Validate token and attach user info
   - ✅ Reject missing token
   - ✅ Reject invalid token
   - ✅ Handle token expiration
   - ✅ Preserve request properties

### Test Commands
```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- encryption.test.js

# Run tests in watch mode
npm test -- --watch
```

## 📝 API Testing with cURL or Postman

### 1. Register a User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "aadhaarNumber": "123456789012"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Get Profile (use token from login response)
```bash
curl -X GET http://localhost:5000/api/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🤖 AI-Assisted Development Section

This project was developed with AI assistance, leveraging AI capabilities for code generation, testing, and architectural guidance. Below is a detailed breakdown of how AI contributed to the project.

### Tasks Where AI Was Used

#### 1. **Generated JWT Authentication Middleware**
- **Task**: Create middleware to validate JWT tokens on protected routes
- **AI Assistance**: Generated the `authMiddleware.js` with proper error handling and Bearer token prefix support
- **Outcome**: Robust middleware that extracts user information from tokens and attaches it to requests
- **Quality**: Production-ready with comprehensive error messages

#### 2. **Generated AES-256 Encryption Utility**
- **Task**: Create encryption/decryption functions for sensitive data
- **AI Assistance**: Generated `encryption.js` with cryptographic best practices
- **Outcome**: Secure encryption using SHA-256 key derivation and random IVs
- **Quality**: Handles edge cases, proper error handling, base64 encoding for storage

#### 3. **Created Express Server Configuration**
- **Task**: Set up Express.js server with MongoDB connection
- **AI Assistance**: Generated `server.js` with proper middleware ordering and error handling
- **Outcome**: Clean, well-organized server with health check endpoint
- **Quality**: Follows Node.js/Express best practices

#### 4. **Generated MongoDB User Schema**
- **Task**: Create Mongoose schema with validation and hooks
- **AI Assistance**: Generated `User.js` model with password hashing and encryption hooks
- **Outcome**: Secure schema with automatic password hashing and Aadhaar encryption
- **Quality**: Pre-save hooks for security, password comparison method

#### 5. **Created Jest Unit Tests**
- **Task**: Write comprehensive test suite for utilities and middleware
- **AI Assistance**: Generated test files with 25+ test cases
- **Outcome**: 
  - `encryption.test.js` - 8 test cases for crypto functions
  - `tokenUtils.test.js` - 10+ test cases for JWT operations
  - `authMiddleware.test.js` - 8+ test cases for middleware
- **Quality**: Edge case coverage, error scenario handling

#### 6. **Generated React Authentication Pages**
- **Task**: Create Login, Register, and Profile components
- **AI Assistance**: Generated `Login.js`, `Register.js`, `Profile.js` with form handling
- **Outcome**: User-friendly forms with validation and error handling
- **Quality**: Form state management, API integration, responsive design

#### 7. **Created API Service Layer**
- **Task**: Build axios-based service for API calls
- **AI Assistance**: Generated `authService.js` with interceptors and token management
- **Outcome**: Centralized API calls with automatic token injection
- **Quality**: Reusable, clean error handling

#### 8. **Generated Styling**
- **Task**: Create responsive CSS for all pages
- **AI Assistance**: Generated `Auth.css` and `Profile.css` with gradient backgrounds
- **Outcome**: Modern, mobile-responsive design
- **Quality**: Accessibility-friendly, smooth transitions

#### 9. **Created Controllers**
- **Task**: Implement business logic for auth and profile
- **AI Assistance**: Generated `authController.js` and `profileController.js`
- **Outcome**: Clean, well-documented controller functions
- **Quality**: Proper error handling, validation, security measures

#### 10. **Generated Routing Configuration**
- **Task**: Set up Express routes with proper HTTP methods
- **AI Assistance**: Generated `authRoutes.js` and `profileRoutes.js`
- **Outcome**: Clean route definitions with comments
- **Quality**: Organized by feature, clear intent

### AI Effectiveness Analysis

| Aspect | Effectiveness | Score | Justification |
|--------|---|-------|---------------|
| **Code Quality** | Excellent | 5/5 | AI-generated code follows best practices, is well-documented, and production-ready |
| **Security Implementation** | Excellent | 5/5 | Proper encryption, hashing, and authentication patterns implemented correctly |
| **Test Coverage** | Very Good | 4.5/5 | Comprehensive tests covering happy paths and edge cases |
| **Documentation** | Excellent | 5/5 | Well-commented code with clear function descriptions |
| **Architecture Design** | Excellent | 5/5 | Clean separation of concerns, modular design |
| **Error Handling** | Very Good | 4.5/5 | Proper HTTP status codes and error messages throughout |
| **Time Efficiency** | Excellent | 5/5 | Reduced development time significantly, from days to hours |
| **Debugging Support** | Very Good | 4/5 | AI provided good suggestions for debugging, though some manual verification needed |
| **Learning Value** | Excellent | 5/5 | Generated code serves as excellent learning resource for security practices |
| **Maintainability** | Excellent | 5/5 | Clear, well-structured code that's easy to understand and modify |

### Overall Effectiveness Score: **4.8/5**

**Summary**: AI-assisted development proved highly effective for this project. AI successfully generated production-quality code across the entire stack, from secure backend utilities to responsive frontend components. The generated code demonstrates understanding of security best practices, proper error handling, and architectural patterns. The main areas where manual review added value were security verification and business logic customization.

## 🚀 Deployment Considerations

### For Production:

1. **Environment Variables**
   ```env
   JWT_SECRET=<use strong random key>
   ENCRYPTION_KEY=<use strong random key>
   MONGODB_URI=<production MongoDB URL>
   NODE_ENV=production
   ```

2. **Frontend Configuration**
   - Update API_BASE_URL to production backend URL
   - Use httpOnly cookies instead of localStorage for tokens
   - Enable HTTPS

3. **Backend Security**
   - Enable HTTPS/TLS
   - Use rate limiting
   - Enable CORS restrictions
   - Use helmet for HTTP headers
   - Implement request validation schema

4. **Database**
   - Use MongoDB Atlas for managed cloud database
   - Enable authentication
   - Use IP whitelisting
   - Regular backups

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Introduction](https://jwt.io/introduction)
- [React Router Documentation](https://reactrouter.com/)
- [Node.js Crypto Module](https://nodejs.org/api/crypto.html)

## 🤝 Contributing

Feel free to fork, modify, and improve this project. Some ideas for enhancement:

- [ ] Add refresh token mechanism
- [ ] Implement rate limiting for login attempts
- [ ] Add user profile update functionality
- [ ] Implement email verification
- [ ] Add role-based access control (RBAC)
- [ ] Implement two-factor authentication (2FA)
- [ ] Add logging and monitoring
- [ ] Implement database indexing optimization

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer Notes

### Key Security Implementations:
1. Password never logged or displayed
2. Aadhaar encrypted at rest in database
3. JWT tokens validated on every protected request
4. CORS protection enabled
5. Input validation on server side
6. Proper HTTP status codes for different error scenarios

### Testing Commands:
```bash
# Backend
cd backend
npm install
npm test
npm start

# Frontend
cd frontend
npm install
npm start
```

### Common Issues & Solutions:

**MongoDB Connection Error:**
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- Verify network connectivity

**Token Expired Error:**
- Tokens default to 1-hour expiration
- Login again to get a new token
- Update JWT_EXPIRATION in .env to extend duration

**CORS Error:**
- Backend proxy configured in frontend package.json
- Ensure backend is running on port 5000

**Encryption Key Issues:**
- Keep ENCRYPTION_KEY exactly 32+ characters
- Same key must be used for encryption and decryption
- Don't share encryption key in version control

---

**Made with ❤️ using AI-Assisted Development**

For questions or support, refer to the API documentation above or review the well-commented source code.
