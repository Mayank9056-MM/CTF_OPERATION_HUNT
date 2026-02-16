# CTF Application

- Building a CTF application to host a event in college

## Tech Stack

### Frontend

- Next.js (App Router)
- Tailwind CSS
- shadcn/ui (components)
- TanStack React Query (API state)
- Zustand (auth + global state)

### Backend

- Next.js Route Handlers (API routes)
- MongoDB Atlas
- Mongoose

### Auth

- NextAuth or jwt

## Project Structure

```bash
  ctf-platform/
│
├── app/
│   ├── page.tsx                 → landing page
│   ├── login/page.tsx
│   ├── register/page.tsx
│   ├── dashboard/page.tsx       → list of challenges
│   └── challenge/
│       └── [id]/page.tsx        → challenge detail page
│
├── components/
│   ├── Navbar.tsx
│   ├── ChallengeCard.tsx
│   ├── FlagInput.tsx
│   └── EvidenceFiles.tsx
│
├── lib/
│   ├── db.ts
│   ├── models/
│   │   ├── User.ts
│   │   ├── Challenge.ts
│   │   └── Submission.ts
│   └── auth.ts
│
├── app/api/
│   ├── auth/
│   ├── challenges/
│   └── submit/
│
├── public/files/               → OSINT evidence files
```

## Database Models

1. User Model

```bash
  {
  username,
  email,
  password,
  score: Number,
  solvedChallenges: [challengeId]
}
```

2. Challenge Model

```bash
   {
  title: "Operation Hunt",
  category: "OSINT",
  difficulty: "Easy",
  description: "Investigate the evidence files.",
  files: [
    "/files/courier.jpg",
    "/files/notes.txt",
    "/files/satellite.png"
  ],
  questions: [
    { id:1, question:"Find the city", flag:"flag{Abbottabad}", points:100 },
    { id:2, question:"Find operation name", flag:"flag{Neptune_Spear}", points:150 },
    { id:3, question:"Find the date", flag:"flag{2011_05_02}", points:200 }
  ]
}
```

3. Submission Model

```bash
  {
  userId,
  challengeId,
  questionId,
  isCorrect,
  submittedFlag,
  createdAt
}
```

## 🔄 App Flow (User Journey)

1. Landing Page

```bash
"Can you think like an investigator?"
[ Start Challenge ]
```

2. Dashboard Page

```bash
 🕵️ Operation Hunt
Difficulty: Easy
Points: 450
Status: Not Solved
```

3. Challenge Page Layout (Important)

Example:

```bash

------------------------------------------------
 Title: Operation Hunt
------------------------------------------------
 Story / Mission Brief

 Evidence Files:
 [ courier.jpg ] [ notes.txt ] [ satellite.png ]

 Questions:
 Q1 input → submit
 Q2 input → submit
 Q3 input → submit
------------------------------------------------
```

## 🎨 UI Ideas (Make it feel like hacking)

- dark theme + terminal vibe

### Colors

- Background: black / slate-950
- Accent: green or orange (hacker feel)
- Font: mono for flags (JetBrains Mono)

## 📡 Required APIs

```bash
  You need only 4 APIs to start:

Method | Endpoint        | Purpose
-----------------------------------
POST   | /api/register   |	create user
-----------------------------------
POST   | /api/login      | login
-----------------------------------
GET    | /api/challenges |	list challenges
-----------------------------------
POST   | /api/submit     | check flag
-----------------------------------
```
