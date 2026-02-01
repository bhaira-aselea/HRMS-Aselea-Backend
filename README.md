# HR Hub Backend

Simple backend server for HR Hub with login and logout functionality.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (already included) and update the JWT_SECRET

3. Run development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
npm start
```

## API Endpoints

### Login
- **POST** `/api/auth/login`
- Body:
```json
{
  "email": "admin@aselea.com",
  "password": "admin123"
}
```

### Logout
- **POST** `/api/auth/logout`
- Headers: `Authorization: Bearer <token>`

## Test Credentials

- **Admin**: admin@aselea.com / admin123
- **HR**: hr@aselea.com / hr123
- **Employee**: employee@aselea.com / emp123

## Server

Runs on `http://localhost:5000`
