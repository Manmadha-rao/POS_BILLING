# 4AM Biryani POS - Full Project

## Overview
This package contains a minimal POS system:
- `server/` - Node.js + Express backend (MySQL)
- `client/` - React (Vite) frontend (minimal)

## Quick start
1. Run `server/schema.sql` in your MySQL server to create database and sample items.
2. Create `.env` in `server/` using `.env.example` and fill DB credentials.
3. In `server/` run:
   - `npm install`
   - `npm run seed` (creates cashier1 / password123)
   - `npm run dev`
4. In `client/` run:
   - `npm install`
   - `npm run dev`
5. Open `http://localhost:5173` and login with `cashier1 / password123`.
