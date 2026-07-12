# After5

After5 is an AI-powered group outing planner that helps people answer one simple question:

> **"What should we actually do tonight?"**

Instead of searching through endless restaurant or activity options, After5 collects everyone's preferences and generates realistic outing plans that work for the group. Users can create either a solo or group outing, invite friends using a unique invite code, submit preferences such as budget, transportation, dietary restrictions, preferred environment, and energy level, and receive personalized recommendations generated through an AI-assisted recommendation engine.

---

## Features

- Create solo or group outings
- Generate unique invite codes for group outings
- Join outings using an invite code
- Waiting room for participants
- Preference collection including:
  - Budget
  - Transportation
  - Dietary restrictions
  - Indoor/Outdoor preference
  - Energy level
- AI-assisted recommendation generation
- Rule-based recommendation fallback
- Final itinerary selection
- Responsive modern UI built with React

---

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Lucide React Icons

### Backend

- FastAPI
- SQLAlchemy
- SQLite

### AI

- OpenAI API
- Rule-based recommendation engine (fallback)

---

## Project Structure

```
After5/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app/
│   ├── requirements.txt
│   └── after5.db
│
└── README.md
```

---

## Application Flow

### Organizer

```
Landing
      ↓
Create Outing
      ↓
Receive Invite Code
      ↓
Share Code
      ↓
Waiting Room
      ↓
Preferences
      ↓
Generate Plans
      ↓
Select Plan
      ↓
Final Itinerary
```

### Participant

```
Landing
      ↓
Join with Invite Code
      ↓
Enter Display Name
      ↓
Waiting Room
      ↓
Preferences
      ↓
View Generated Plans
```

---

## AI Recommendation Flow

1. Users submit their preferences.
2. Preferences are stored in the backend.
3. The recommendation engine analyzes all submitted constraints.
4. Three candidate outing plans are generated.
5. If an OpenAI API key is available, the application enhances the recommendations using generative AI.
6. If AI is unavailable, the application automatically falls back to a deterministic recommendation engine.

---

## Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/After5.git
cd After5
```

---

### Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run backend

```bash
python -m uvicorn app.main:app --reload --port 8001
```

Backend will run on

```
http://127.0.0.1:8001
```

---

### Frontend

Open another terminal.

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run development server

```bash
npm run dev
```

Frontend will run on

```
http://localhost:5173
```

(or whichever port Vite assigns)

---

## Project Architecture

```
React Frontend
        │
        │ REST API
        ▼
FastAPI Backend
        │
        ├──────── SQLite Database
        │
        └──────── OpenAI API
                    │
                    ▼
          AI-generated outing plans
```

---

## Future Improvements

- Google Places API integration for real restaurants and activities
- Live synchronization using WebSockets
- Group voting
- Maps integration
- User authentication
- Saved outing history
- Personalized recommendation learning
- Mobile application

---

## Authors

**Shruthi Anbazhagan**

Illinois Institute of Technology

Computer Science

Summer 2026

---

## License

This project was developed for educational purposes as part of a university software engineering final project.