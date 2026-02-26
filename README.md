# 🛡️ CTF Hunt – Live Cybersecurity Challenge Platform

A real-time Capture The Flag (CTF) platform built using Next.js, Node.js, MongoDB, and Socket.IO, designed to host live competitive cybersecurity events with scoring, hints, penalties, and leaderboard tracking.

🚀 Successfully hosted a live event with 50+ concurrent users.

## 📷 Screenshots

1. Landing Page

2. Challenge Dashboard

3. Leaderboard

4. Admin Panel

## 🌍 Live Event Overview

- 🗓 Event Duration: 3–4 Hours
- 👥 Participants: ~50 Users
- ⚡ Real-time leaderboard updates
- 🧠 Multiple challenge categories
- 🏆 Final ranking system

## 🏗️ Tech Stack

### Frontend

- Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- ShadCN UI

### Backend

- Node.js
- Express.js (API routes)
- MongoDB
- Mongoose
- Socket.IO (Real-time updates)

### Deployment

- Vercel (Frontend + API)
- MongoDB Atlas

## ✨ Features

### 🔐 Authentication

- JWT-based authentication
- Secure HTTP-only cookies
- Protected routes with middleware

### 🧩 Challenges System

- Multiple categories
- Flag validation
- Case-sensitive verification
- Dynamic scoring

### 💡 Hint System

- Configurable hint penalty
- Automatic score deduction
- Hint usage tracking

### 🏆 Leaderboard

- Real-time rank updates
- Tie-breaking logic
- Optimized sorting queries

### 🛑 Rate Limiting

-Submission throttling
-Prevents brute-force attempts

### 📊 Admin Controls

- Event timing control
- Challenge seeding script
- Database reset support

## 📂 Project Structure

```
 ctf-hunt/
│
├── app/                # Next.js app router
├── components/         # Reusable UI components
├── models/             # Mongoose models
├── lib/                # Utility functions
├── api/                # Backend route handlers
├── scripts/            # Seed scripts
└── public/
```

## ⚙️ Environment Variables

```bash
 MONGODB_URI =
ACCESS_TOKEN_SECRET = ITS_A_SECRET_KEY_BRO
ACCESS_TOKEN_EXPIRY = 7d
NODE_ENV = development

NEXT_PUBLIC_WEBSITE_URL =

 # email config
EMAIL_USER =
EMAIL_PASS =

```

## 🚀 Installation & Setup

```bash
  # Clone the repository
git clone https://github.com/Mayank9056-MM/ctf-hunt.git

# Install dependencies
npm install

# Run development server
npm run dev
```

## 🧠 Scoring Logic

- Correct flag → Adds challenge points
- Wrong submission → No penalty (or configurable)
- Hint used → Score deducted automatically
- Duplicate solve → Ignored

## 📈 Performance & Scaling

-Successfully handled 50 concurrent users on Vercel Free Tier

- Optimized MongoDB queries
- Indexed score and leaderboard fields
- Reduced unnecessary re-renders on frontend

## 🧪 Lessons Learned

- Importance of rate limiting in live events
- Handling race conditions in leaderboard updates
- Preventing double-score bugs
- Managing event state reliably

## 🔮 Future Improvements

- Team mode support
- Admin dashboard UI
- Docker support
- Analytics dashboard
- WebSocket scaling via Redis

# 👨‍💻 Author

`Mayank Mahajan`
`Full-Stack Developer`
`Building scalable real-time applications 🚀`
