# Virtual Event Manager

A backend system for managing virtual events with user registration, event scheduling, and participant management.

## Features

- User Authentication (Register/Login)
- JWT-based session management
- Event Management (CRUD operations)
- Event Registration
- Email Notifications
- Role-based access control (Organizers/Attendees)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a .env file with the following variables:
```
PORT=3000
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
NODE_ENV=development
```

3. Start the server:
```bash
node src/index.js
```

## API Endpoints

### Authentication
- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user

### Events
- GET /api/events - Get all events
- GET /api/events/:id - Get specific event
- POST /api/events - Create new event (Organizers only)
- PUT /api/events/:id - Update event (Organizers only)
- DELETE /api/events/:id - Delete event (Organizers only)
- POST /api/events/:id/register - Register for an event

## Testing

Run tests using:
```bash
npm test
```

## Data Storage

This implementation uses in-memory data structures to store user and event information. In a production environment, this should be replaced with a proper database system.

## Email Configuration

The system uses Nodemailer with Gmail SMTP for sending emails. Make sure to:
1. Configure your Gmail account to allow less secure app access, or
2. Use Gmail App Password for better security

## Security

- Passwords are hashed using bcrypt
- JWT used for session management
- Role-based access control implemented
