# SwiftParcel Courier Booking & Tracking System

**Course:** ITUE301 — Advanced Web Development Frameworks (Set A)  
**Tech Stack:** React (Vite) · Express.js · MongoDB + Mongoose · JWT · bcrypt · node-cache · Node.js EventEmitter

---

## Project Structure

```text
itue301-exam-24IT064-C1/
├── .env.example
├── README.md
├── backend/
│   ├── config/db.js
│   ├── events/parcelEvents.js
│   ├── listeners/notificationListener.js
│   ├── middleware/
│   │   ├── authGuard.js
│   │   ├── authorize.js
│   │   ├── errorHandler.js
│   │   ├── notFound.js
│   │   ├── requestLogger.js
│   │   └── validateParcel.js
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Hub.js
│   │   └── Parcel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── hubRoutes.js
│   │   └── parcelRoutes.js
│   ├── utils/
│   │   ├── cache.js
│   │   └── chargeCalculator.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── NavBar.jsx
    │   │   ├── ParcelCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/AuthContext.jsx
    │   ├── pages/
    │   │   ├── AgentPanel.jsx
    │   │   ├── BookParcelPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   └── MyParcelsPage.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## Setup & Run Instructions

### 1. MongoDB Setup
1. Ensure MongoDB Community Server is installed and running locally on `mongodb://127.0.0.1:27017` (or use a MongoDB Atlas connection string).
2. Create `backend/.env` from `backend/.env.example`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
   JWT_SECRET=your_super_secret_jwt_key_here
   PORT=5000
   ```
3. Seed initial hubs (4 hubs including 1 with `isOperational: false`) and demo accounts:
   ```bash
   cd backend
   npm install
   npm run seed
   ```
   - Demo customer: `customer@swiftparcel.com` / `customer123` (`role: "customer"`)
   - Demo agent: `agent@swiftparcel.com` / `agent123` (`role: "agent"`)

### 2. Run the Backend
The backend starts using either `node server.js` or `npm start`:
```bash
cd backend
npm start
# or: node server.js
```
Server runs on `http://localhost:5000`.

### 3. Run the Frontend
1. Create `frontend/.env` from `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000
   ```
2. Install dependencies and start the Vite dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Frontend runs on `http://localhost:5173`.

---

## Task 2: Lazy Loading Bundle Size Evidence

Measured using `npm run build` (`vite build`) in `/frontend` before and after wrapping `AgentPanel` with `React.lazy` + `Suspense`:

| Build State | Main JS Bundle File | Size (Raw) | Size (Gzip) | Separate `AgentPanel` Chunk |
| --- | --- | --- | --- | --- |
| Before lazy loading | `dist/assets/index-4GGUVb1Q.js` | 175.75 kB | 56.79 kB | None (bundled in main) |
| After lazy loading | `dist/assets/index-BOda-oXz.js` | 176.56 kB | 57.25 kB | `dist/assets/AgentPanel-DJUDXlaY.js` (0.46 kB / 0.32 kB gzip) |

`AgentPanel` is emitted into its own chunk (`AgentPanel-DJUDXlaY.js`) and only downloaded when a user with role `agent` navigates to `/agent`. (The main entry grew slightly by ~0.8 kB due to Vite's async chunk loader helper, while `AgentPanel` code is excluded from initial load.)

---

## Task 3: Richardson Maturity Model Level

This API reaches **Level 2** of the Richardson Maturity Model.  
It exposes plural, resource-oriented URIs (`/api/v1/auth`, `/api/v1/hubs`, `/api/v1/parcels`) combined with distinct HTTP verbs (`GET`, `POST`, `PATCH`) and accurate HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing Level 3 HATEOAS hypermedia links in responses.

---

## Task 5: Caching Performance, Event Logs & Scaling Analysis

### (b) `GET /api/v1/hubs` Cache Response-Time Measurements

Measured across 3 `MISS` requests (after cache invalidation via `PATCH /api/v1/hubs/:id`) and 3 `HIT` requests (60s TTL via `node-cache`):

| Run | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
| --- | --- | --- |
| Run 1 | 7.49 | 1.62 |
| Run 2 | 21.04 | 17.51 |
| Run 3 | 20.31 | 17.03 |
| **Average** | **16.28 ms** | **12.05 ms** |

**Interpretation:** Cache HITs are faster on average (`12.05 ms` vs `16.28 ms`, and `0–1 ms` on the server logger) because `node-cache` serves the serialized hub array directly from RAM instead of executing a MongoDB query round-trip.

### (c) Non-Blocking EventEmitter Console Evidence

```text
[NOTIFY] start | 2026-12-08T09:02:14.493Z | Preparing SMS for SP1796720534488403 to Mumbai (customer@swiftparcel.com)
[POST] /api/v1/parcels 201 9 ms
...
[NOTIFY] done  | 2026-12-08T09:02:16.504Z | SMS notification sent for SP1796720534488403
```

The `requestLogger` line (`[POST] /api/v1/parcels 201 9 ms`) is logged immediately when the HTTP response finishes, ~2 seconds before `[NOTIFY] done`.

### (d) Scaling Analysis (3 Backend Instances Behind a Load Balancer)

With 3 instances behind a load balancer, `node-cache` creates isolated per-instance memory caches, so invalidating `hubs:all` on Instance A leaves Instances B and C serving stale hub data until their TTLs expire. Similarly, an in-process `EventEmitter` only notifies listeners inside the emitting instance and loses pending 2-second notification tasks if that process crashes or restarts. To achieve **stateless service design**, replace `node-cache` with a centralized external cache such as **Redis** (shared state and single-point invalidation), and replace the in-process `EventEmitter` with a durable distributed message queue such as **RabbitMQ** or **BullMQ (Redis)** so background jobs survive restarts and scale across workers.
