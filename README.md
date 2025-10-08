# Loan Website Backend API

A Node.js + Express backend for a Loan Website with MongoDB integration, JWT authentication, and comprehensive validation.

## Features

- ✅ Express server setup with proper middleware
- ✅ MongoDB connection using Mongoose
- ✅ Loan inquiry management (CRUD operations)
- ✅ Admin authentication with JWT
- ✅ Input validation using Joi
- ✅ Rate limiting and security features
- ✅ Proper error handling and logging
- ✅ RESTful API design

## Project Structure

```
loan_backend/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   ├── inquiryController.js # Inquiry business logic
│   └── adminController.js   # Admin authentication logic
├── middleware/
│   ├── validation.js        # Input validation using Joi
│   └── auth.js             # JWT authentication middleware
├── models/
│   ├── Inquiry.js          # Loan inquiry schema
│   └── Admin.js            # Admin user schema
├── routes/
│   ├── inquiryRoutes.js    # Inquiry API routes
│   └── adminRoutes.js      # Admin API routes
├── server.js               # Main application entry point
├── package.json            # Dependencies and scripts
└── README.md              # Project documentation
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd loan_backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/loan_website
   JWT_SECRET=your_super_secret_jwt_key_here
   NODE_ENV=development
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your system or update the MONGODB_URI in `.env`

5. **Run the application**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Public Endpoints

#### Create Loan Inquiry
- **POST** `/api/inquiry`
- **Body:**
  ```json
  {
    "name": "John Doe",
    "dob": "1990-01-01",
      "phone": "9876543210",
  "email": "john@example.com",
  "loanType": "Personal",
  "monthlySalary": 50000,
    "city": "Mumbai",
    "message": "Need loan for home renovation"
  }
  ```

#### Get Single Inquiry
- **GET** `/api/inquiry/:id`

### Protected Endpoints (Admin Only)

#### Admin Authentication
- **POST** `/api/admin/signup`
- **POST** `/api/admin/login`

#### Inquiry Management
- **GET** `/api/inquiry` - Get all inquiries (with pagination)
- **PUT** `/api/inquiry/:id/status` - Update inquiry status
- **GET** `/api/inquiry/stats/overview` - Get inquiry statistics

#### Admin Profile
- **GET** `/api/admin/profile` - Get admin profile
- **PUT** `/api/admin/change-password` - Change admin password

## Data Models

### Inquiry Schema
```javascript
{
  name: String (required),
  dob: Date (required),
  phone: String (required, 10 digits),
  email: String (required, unique),
  loanType: String (enum: Personal, Business, Daily Use, Education, Home, Car),
  monthlySalary: Number (required, min: 1000),
  city: String (optional),
  message: String (optional),
  status: String (default: 'New', enum: New, In Progress, Contacted, Closed),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

### Admin Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Validation Rules

- **Name**: Required, 2-50 characters
- **DOB**: Required, valid date, not in future
- **Phone**: Required, exactly 10 digits
- **Email**: Required, valid email format
- **Loan Type**: Required, must be one of predefined values
- **Monthly Salary**: Required, positive number, minimum 1000
- **City**: Optional, max 50 characters
- **Message**: Optional, max 500 characters

## Security Features

- JWT-based authentication
- Password hashing using bcrypt
- Rate limiting (100 requests per 15 minutes per IP)
- Input validation and sanitization
- CORS enabled
- Request logging

## Testing with Postman

### 1. Create Admin Account
```http
POST http://localhost:5000/api/admin/signup
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@loanwebsite.com",
  "password": "admin123"
}
```

### 2. Admin Login
```http
POST http://localhost:5000/api/admin/login
Content-Type: application/json

{
  "email": "admin@loanwebsite.com",
  "password": "admin123"
}
```

### 3. Create Loan Inquiry
```http
POST http://localhost:5000/api/inquiry
Content-Type: application/json

{
  "name": "John Doe",
  "dob": "1990-01-01",
  "phone": "9876543210",
  "email": "john@example.com",
  "loanType": "Personal",
  "monthlySalary": 50000,
  "city": "Mumbai",
  "message": "Need loan for home renovation"
}
```

### 4. Get All Inquiries (Admin Only)
```http
GET http://localhost:5000/api/inquiry
Authorization: Bearer <JWT_TOKEN_FROM_LOGIN>
```

### 5. Update Inquiry Status (Admin Only)
```http
PUT http://localhost:5000/api/inquiry/<INQUIRY_ID>/status
Authorization: Bearer <JWT_TOKEN_FROM_LOGIN>
Content-Type: application/json

{
  "status": "In Progress"
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port number | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/loan_website |
| JWT_SECRET | Secret key for JWT tokens | your_jwt_secret_key_here |
| NODE_ENV | Environment mode | development |

## Development

### Available Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests (to be implemented)

### Adding New Features
1. Create model in `/models` directory
2. Add controller logic in `/controllers` directory
3. Define routes in `/routes` directory
4. Add validation in `/middleware/validation.js`
5. Update `server.js` to include new routes

## Error Handling

The API includes comprehensive error handling:
- Validation errors (400)
- Authentication errors (401)
- Not found errors (404)
- Server errors (500)
- Custom error messages for better debugging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
