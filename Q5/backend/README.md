# Q5 Employee Site (JWT + JAM)

## Quick start
```bash
cd backend
npm install
cp .env.example .env    # update if needed
npm run dev             # starts on http://localhost:4000
# in another terminal (after Mongo is running):
npm run seed            # creates alice@example.com / pass123
```

## API
- `POST /api/auth/login` { email, password } -> { token, employee }
- `GET /api/me` (Bearer token) -> employee profile
- `POST /api/leaves` (Bearer) { date, reason } -> creates a leave (grant default 'no')
- `GET /api/leaves` (Bearer) -> list my leaves (with grant yes/no)
