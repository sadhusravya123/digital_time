Digital Time Capsule

A full-stack web application that allows users to create digital time capsules containing messages and unlock them on a selected future date. Capsules remain locked until their scheduled unlock date, creating a fun and meaningful way to preserve memories.

Features

- Create digital time capsules
- Set a future unlock date
- Live countdown timer
- Automatically unlocks messages on the selected date
- Delete unwanted capsules

Tech Stack

Frontend
- React
- Vite
- Axios
- CSS

Backend
- Node.js
- Express.js
- CORS

 Storage
- Local JSON File

Project Structure

digital-time-capsule/
├── src/
├── public/
├── server/
│   ├── routes/
│   ├── data/
│   └── server.js
├── package.json
└── README.md


Installation

Frontend
npm install
npm run dev

Backend
cd server
npm install
node server.js


API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/capsules` | Get all capsules |
| POST | `/api/capsules` | Create a new capsule |
| DELETE | `/api/capsules/:id` | Delete a capsule |

