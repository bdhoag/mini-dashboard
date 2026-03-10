## Tech Stack Choice

### Backend

I used **NestJS** because it provides a structured and scalable architecture.
Its module-based design helps separate concerns such as controllers and services, while built-in dependency injection and strong TypeScript support make the codebase easier to maintain.

For data storage, I used a **local JSON file with in-memory caching**.
Data is loaded into memory when the server starts, and create operations write back to the JSON file. This satisfies the requirement of avoiding a full database while still providing simple persistence.

### Frontend

The frontend was built using **React** with **Vite** for fast project setup and minimal configuration.

- **Tailwind CSS** – used for rapid UI development without writing separate CSS files.
- **Recharts** – a lightweight charting library designed for React, suitable for dashboard visualizations.

## Alternatives Considered

### Backend

- **Express.js** – simpler but less structured than NestJS.

### Frontend

- **Redux** – considered for state management but avoided due to low state complexity.

### UI

- **Shadcn UI** – provides polished components but requires extra setup time. I chose Tailwind directly to keep development fast within the 3–4 hour constraint.

## AI Tool Usage

### AI Tools

I used **Cursor** with the **Claude Sonnet model** for most coding tasks and **ChatGPT** for architecture ideas and documentation improvements.

Cursor helped generate and refine code directly inside the editor, while ChatGPT was mainly used for clarifying design decisions and improving written explanations.

### Example Prompts (with context)

1. **Backend API structure**
   Prompt: "Generate a NestJS controller for an analytics module with endpoints GET /analytics, POST /analytics, and GET /analytics/summary."

2. **JSON storage implementation**
   Prompt: "Show how to implement simple persistence in a NestJS service using a local JSON file."

3. **Summary metrics logic**
   Prompt: "Write a TypeScript function that calculates totalGames, averageScore, totalPlaytime, and winRate from analytics entries."

4. **Chart implementation**
   Prompt: "Create a React component using Recharts that displays score by game in a bar chart."

5. **Dashboard layout**
   Prompt: "Suggest a simple analytics dashboard layout using React and Tailwind."

6. **Frontend API integration**
   Prompt: "Create a small axios API client for fetching analytics data and summary metrics from a REST API."

7. **Documentation improvement**
   Prompt: "Rewrite this technical explanation to be clearer and more concise for a project README."

### What Worked Well

Cursor and Claude Sonnet were very effective for generating boilerplate code and React component scaffolding. They also helped quickly iterate on backend service logic and API structure.

### What Didn't Work

Some generated code required adjustments, especially around file paths for JSON storage and transforming data for chart visualization. I refined the prompts and manually simplified parts of the code.

### Time Saved Estimate

Using AI tools likely reduced development time by **40–50%**, mainly by accelerating boilerplate generation, component scaffolding, and documentation writing.

## Development Workflow

### Process

1. **Planning** – Reviewed the requirements and designed a simple architecture (NestJS backend, React dashboard, JSON storage).
2. **Setup** – Initialized the NestJS backend and React (Vite) frontend projects.
3. **Backend Development** – Implemented analytics endpoints, JSON-based storage, and summary metrics calculation.
4. **Frontend Development** – Built the dashboard UI with Tailwind, implemented charts using Recharts, and created a form to add analytics entries.
5. **Integration** – Connected the frontend to backend APIs and ensured data updates correctly.
6. **Testing** – Tested API endpoints and verified charts and dashboard metrics render correctly.

### Time Breakdown

- **Setup:** ~15 min
- **Backend:** ~40 min
- **Frontend:** ~45 min
- **Integration:** ~10 min
- **Testing:** ~10 min

**Total:** ~2 hours

## Technical Decisions

### Key Decisions

- **Backend Framework:** Used **NestJS** to provide a clear modular structure (controller, service) and keep the code organized.
- **Data Storage:** Used a **JSON file with in-memory caching** instead of a database to simplify setup and reduce development time.
- **State Management:** Used **React built-in state (useState/useEffect)** since the dashboard state is simple and does not require Redux.
- **UI Styling:** Used **TailwindCSS** for fast UI development without writing custom CSS.
- **Charts:** Used **Recharts** to quickly visualize analytics metrics in a dashboard-friendly way.

### Trade-offs

- Skipped a real database and authentication system to keep the implementation lightweight.
- Used minimal validation to focus on the core analytics features.
- Focused on functionality and clarity rather than advanced UI polish.

### What I'd Improve With More Time

- Replace JSON storage with a **database (PostgreSQL or SQLite)**.
- Add **proper validation and DTOs** for API requests.
- Improve the dashboard UI with better layout and filtering options.
- Add **more analytics metrics and interactive charts**.

## Results & Limitations

### What Works Well

- The backend API successfully supports creating and retrieving analytics entries.
- Summary metrics (total games, average score, playtime, win rate) are calculated and returned correctly.
- The React dashboard displays analytics data using charts and updates after new entries are added.
- The overall architecture (NestJS + React + JSON storage) works well for a lightweight demo.

### What Doesn't Work or Is Incomplete

- Data persistence is limited to a JSON file and is not suitable for production-scale usage.
- Input validation is minimal and could be improved with stricter DTO validation.
- The UI focuses on functionality rather than advanced styling or interactions.

### Known Bugs or Edge Cases

- Concurrent writes to the JSON file could cause inconsistencies if multiple requests happen at the same time.
- Charts may not render meaningful results if the dataset is very small.
- No error handling for corrupted JSON data or invalid file states.
