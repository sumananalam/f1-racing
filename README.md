# Formula 1 Racing Fan & Standings Web Application

A production-ready full-stack Formula 1 Racing fan web application featuring modern dark carbon-fiber designs, responsive rankings, full CRUD dashboards for administrators, race schedules, and interactive user favorites.

## Tech Stack

*   **Frontend**: React.js, React Router, Context API, Vanilla CSS (Outfit & Space Grotesk typography, glassmorphism, responsive CSS Grid).
*   **Backend**: Node.js, Express.js (REST APIs, CORS configuration, central error boundaries).
*   **Database**: MongoDB & Mongoose schemas (Users, Drivers, Teams, Calendar Races, News posts, Favorites).
*   **Authentication**: JSON Web Tokens (JWT) signed and attached in Authorization headers.

---

## Key Features

1.  **Championship Standings**: Real-time driver rankings and constructor standings sorted by points, highlighting leaderboards with red champion glow effects.
2.  **Interactive Profiles**: Visual biographies, specification cards, and career statistics for individual drivers and constructors.
3.  **Race Calendar**: Comprehensive list of race rounds, track schematics (rendered using inline SVG vectors), and winner info.
4.  **Newsroom**: Searching and reading feed for articles.
5.  **User Dashboard**: Signed-in members can toggle favorite drivers/constructors and manage account details.
6.  **Administrator Portal**: Complete database CRUD panel (Forms inside modular dialogs) to add, edit, or delete drivers, constructors, calendar rounds, and news articles on the fly.

---

## Project Folder Structure

```text
f1-racing-app/
├── backend/
│   ├── config/             # DB Connection Config
│   ├── controllers/        # Express logic controllers (Auth, CRUD, Favorites)
│   ├── middleware/         # Auth verification and Error bounds
│   ├── models/             # Mongoose schemas
│   ├── routes/             # REST route endpoints
│   ├── scripts/            # Seed utility script
│   ├── F1_Racing_API.postman_collection.json # Ready-to-import Postman collections
│   └── postman_collection_guide.md           # API testing instruction guide
├── frontend/
│   ├── src/
│   │   ├── components/     # Navbar, Footer, SearchBar, Spinner, Toast Alert
│   │   ├── context/        # Auth & Theme states
│   │   ├── pages/          # Home, Calendar, Profiles, Standings, Admin
│   │   └── styles/         # CSS design systems
└── README.md
```

---

## Local Setup & Installation

Follow these steps to run the application on Windows from scratch.

### Prerequisites
*   [Node.js](https://nodejs.org/) (LTS recommended)
*   [MongoDB Community Server](https://www.mongodb.com/try/download/community) installed and running locally on port `27017` (or MongoDB Atlas account).

### 1. Database Configuration
By default, the backend connects to a local MongoDB instance.
Ensure your MongoDB service is running on Windows:
```powershell
net start MongoDB
```

To configure MongoDB Atlas instead, create a `backend/.env` file with your connection string:
```ini
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/f1db?retryWrites=true&w=majority
JWT_SECRET=supersecretf1keyvalue
```

### 2. Populate Sample Data (Seeding)
Navigate to the `backend` folder, install packages, and run the seed script:
```powershell
cd backend
npm install
node scripts/seed.js
```
*   *Seeded Accounts*:
    *   **Administrator**: `admin@f1.com` / Password: `admin123`
    *   **Regular User**: `user@f1.com` / Password: `user123`

### 3. Launch the Backend Server
Start the Express server on port `5000` (runs in development mode with nodemon autostart):
```powershell
npm run dev
```

### 4. Launch the React Client
Open a **separate terminal window**, navigate to the `frontend` folder, install packages, and start the Vite server:
```powershell
cd ../frontend
npm install
npm run dev
```
Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

---

## REST API Reference

### 👤 Authentication & Profiles
*   `POST /api/auth/register` - Create new user account.
*   `POST /api/auth/login` - Verify credentials and return JWT.
*   `GET /api/auth/profile` - Retrieve logged-in profile details + favorite lists (Private).
*   `PUT /api/auth/profile` - Update profile name, email, or change password (Private).

### ❤️ Favorites Management (Private)
*   `GET /api/favorites` - Retrieve favorites list.
*   `POST /api/favorites/drivers/:driverId` - Add driver to favorites.
*   `DELETE /api/favorites/drivers/:driverId` - Remove driver from favorites.
*   `POST /api/favorites/teams/:teamId` - Add constructor to favorites.
*   `DELETE /api/favorites/teams/:teamId` - Remove constructor from favorites.

### 🏁 Public Lookups
*   `GET /api/drivers` - Drivers standings (sorted by points descending).
*   `GET /api/drivers/:id` - Individual driver biography & stats.
*   `GET /api/teams` - Constructor standings (sorted by points descending).
*   `GET /api/teams/:id` - Constructor specs and associated drivers list.
*   `GET /api/races` - Race calendar (sorted by round).
*   `GET /api/races/:id` - Track specifications and winner details.
*   `GET /api/news` - News articles feed (sorted by date descending).
*   `GET /api/news/:id` - Full news article text.

### 🛡️ Admin Dashboard (Private/Admin)
*   `GET /api/admin/stats` - Fetch database collections count.
*   `POST /api/drivers` - Add a new driver.
*   `PUT /api/drivers/:id` - Update driver details.
*   `DELETE /api/drivers/:id` - Remove driver.
*   `POST /api/teams` - Add a new constructor.
*   `PUT /api/teams/:id` - Update constructor.
*   `DELETE /api/teams/:id` - Remove constructor.
*   `POST /api/races` - Add race calendar round.
*   `PUT /api/races/:id` - Update race round/stats.
*   `DELETE /api/races/:id` - Remove race round.
*   `POST /api/news` - Publish news article.
*   `PUT /api/news/:id` - Edit news article.
*   `DELETE /api/news/:id` - Remove news article.
