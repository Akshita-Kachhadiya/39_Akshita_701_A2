# Q5 - Employee Site (JWT) with JAM Frontend

## Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
# seed a test employee:
npm run seed
```

## Frontend
Serve `frontend/` as static files (e.g., VSCode Live Server or `npx serve`). Pages:
- index.html → Login
- profile.html → Profile (Page1)
- leave.html → Leave application Add + List (Page2)

Configure API base in `frontend/config.js` (defaults to http://localhost:4000/api).
