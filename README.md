# Analytics Dashboard Demo

A simple full-stack analytics dashboard built with **NestJS** (backend) and **React + Vite** (frontend).
The project demonstrates basic analytics tracking, summary metrics, and chart visualization.

## Tech Stack

- **Backend:** NestJS
- **Frontend:** React (Vite)
- **Styling:** TailwindCSS
- **Charts:** Recharts
- **Storage:** JSON file (local persistence)

### 1. Clone repository

```bash
git clone https://github.com/bdhoag/mini-dashboard.git
cd analytics-dashboard
```

### 2. Install dependencies

Backend

```bash
cd backend
npm install
```

Frontend

```bash
cd frontend
npm install
```

## Running the Project

### Start Backend

```bash
cd backend
npm run dev
```

Backend runs on:

```
http://localhost:3000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

## API Endpoints

### Get analytics entries

```
GET /analytics
```

### Create analytics entry

```
POST /analytics
```

Example request body:

```json
{
  "game": "Valorant",
  "player": "Player1",
  "score": 1200,
  "duration": 45,
  "result": "win"
}
```

### Get analytics summary

```
GET /analytics/summary
```

Returns metrics such as total games, average score, total playtime, and win rate.

## Notes

- Data is stored in a **local JSON file** for simplicity.
- This project is intended as a **demo implementation**, not a production-ready system.

## Screenshot

![Analytics Dashboard UI](./screencapture-localhost-5173-2026-03-11-01_33_59.png)
