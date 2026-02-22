# ITD110 - Laboratory Exercise #1
## Exploring Document Stores NoSQL Databases Using MongoDB

A full-stack web application for managing student records using MongoDB, Node.js, and plain HTML/CSS/JS.

## Technologies Used
- **Database:** MongoDB (NoSQL Document Store)
- **Backend:** Node.js, Express.js, Mongoose
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)

## Features
- Add, view, edit, and delete student records (CRUD)
- Allowance numeric field (Challenge #1)
- Mongoose pre-save hook middleware (Challenge #2)
- Allowance displayed in frontend table (Challenge #3)

## How to Run

### Backend
```bash
cd backend
npm install
npm start
```

### Frontend
Open `frontend/index.html` in your browser.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students |
| POST | /api/students | Add a student |
| GET | /api/students/:id | Get one student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

## Author
Kylle Lemery — ITD110