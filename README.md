# TalentTrack — Internship Recruitment & Applicant Tracking System

TalentTrack is a full-stack internship recruitment and applicant tracking platform built with the MERN stack. The system helps students find internships, apply with CVs, track application progress, and receive skill-based internship recommendations. Companies can post internship opportunities, manage applicants, view CVs, and update recruitment status. The platform also includes an admin panel to manage users, companies, internships, and applications.

---

## Live Demo

Frontend Live Demo: https://talenttrack-puce.vercel.app 
Backend API:  https://talenttrack-api-6vwu.onrender.com
GitHub Repository: https://github.com/MAHESHISAGARIKA/talenttrack
---

## Project Highlights

- Full-stack MERN web application
- Student, Company, and Admin role-based system
- JWT authentication and protected routes
- Student profile and company profile management
- Internship posting and application tracking
- CV upload using Multer
- Skill-based internship match score
- Recommended internships based on student skills
- Company applicant management
- Admin dashboard for platform monitoring
- Backend validation, security middleware, and error handling
- Backend testing with Jest and Supertest
- GitHub Actions CI workflow
- Deployed frontend and backend
---

## Features

### Student Features

- Student registration and login
- Student profile creation
- Add university, degree, skills, GitHub, LinkedIn, portfolio, and CV
- Upload CV
- Browse available internships
- Search and filter internships
- View recommended internships based on skills
- View match score, matched skills, and missing skills
- Apply for internships
- Track application status

### Company Features

- Company registration and login
- Company profile creation
- Post internship opportunities
- Manage internship posts
- View applicants
- View applicant CVs
- View applicant match scores
- Update application status
- Track recent applicants from company dashboard

### Admin Features

- Admin dashboard
- View platform statistics
- Manage users
- Block or activate users
- Approve, reject, or set companies as pending
- Manage internship status
- Monitor all applications
- View overall platform activity

---

## Tech Stack

### Frontend

- React
- Vite
- React Router DOM
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt.js
- Multer
- Express Validator
- Helmet
- Express Rate Limit

### DevOps and Quality

- GitHub Actions
- Jest
- Supertest
- CI workflow
- Environment variable configuration

---

## Project Structure

```txt
talenttrack/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── uploads/
│   ├── package.json
│   └── .env.example
│
├── docs/
│   └── screenshots/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── README.md
└── .gitignore
```
---

## Security and Quality Features

- Password hashing using bcrypt
- JWT-based authentication
- Role-based access control
- Protected API routes
- Request validation using Express Validator
- Helmet security middleware
- Rate limiting
- Central error handling
- Environment variable protection
- Backend testing with Jest and Supertest
- GitHub Actions CI workflow

## Author

Developed by **Maheshi Sagarika**  
Computer Engineering Undergraduate  

GitHub: [MAHESHISAGARIKA](https://github.com/MAHESHISAGARIKA)