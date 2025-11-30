# CardaSkins

A Web2.5 CS:GO skin marketplace built on the Cardano blockchain.

## Features

- 🎮 Mock Steam integration for CS:GO skins
- 💎 Cardano blockchain integration (testnet)
- 🚀 Marketplace for buying/selling skins
- 🔐 Wallet integration (Eternl, Nami, Lace)
- ⚡ Hydra Mode for instant transactions
- 📦 Inventory management

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Queue**: Redis, BullMQ
- **Blockchain**: Cardano (Blockfrost API)

## Getting Started

### Prerequisites

- Node.js 18-28
- MongoDB (or MongoDB Atlas)
- Redis (optional, for queue processing)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Karthik0956A/cardaskins.git
cd cardaskins
```

2. Install dependencies:
```bash
npm run install:all
```

3. Set up environment variables:

Create `.env` files in `backend/` and `mock-steam/` directories:

**backend/.env:**
```env
PORT=3001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/cardaskins
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
BLOCKFROST_PROJECT_ID=your_blockfrost_project_id
BLOCKFROST_NETWORK=preprod
FRONTEND_URL=http://localhost:5173
MOCK_STEAM_URL=http://localhost:3002
```

**mock-steam/.env:**
```env
PORT=3002
FRONTEND_URL=http://localhost:5173
```

4. Start development servers:

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Mock Steam
cd mock-steam
npm run dev

# Terminal 3: Frontend
cd frontend
npm run dev
```

## Deployment

This project is configured for single deployment on Render.com.

### Render Deployment

1. Connect your GitHub repository to Render
2. Render will automatically detect `render.yaml` and deploy
3. Set environment variables in Render dashboard:
   - `MONGODB_URI`
   - `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD` (if using Redis)
   - `BLOCKFROST_PROJECT_ID`
   - `BLOCKFROST_NETWORK` (default: preprod)

### Build Scripts

- `npm run build` - Builds frontend for production
- `npm start` - Starts production server (serves both frontend and backend)

## Login Credentials

For demo purposes:
- **Username**: `rg___72727`
- **Password**: `R@123`

## Project Structure

```
cardaskins/
├── backend/          # Express.js backend
├── frontend/         # React frontend
├── mock-steam/       # Mock Steam API service (integrated into backend in production)
└── render.yaml       # Render deployment configuration
```

## License

MIT
