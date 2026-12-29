# 🎓 ScholarHub – Full-Stack Scholarship Portal

ScholarHub is a full-stack web application designed to help students discover and explore scholarship opportunities in India and abroad. It provides an easy-to-use platform for finding scholarships based on eligibility, course, country, and other relevant criteria.

## 🚀 Features

- **Scholarship Discovery:** Browse available scholarship opportunities.
- **Smart Filtering:** Filter scholarships based on eligibility, country, course, and deadlines.
- **User Authentication:** Secure registration and login using JWT.
- **Student Profiles:** Manage student information.
- **Search Functionality:** Easily find relevant scholarships.
- **Responsive UI:** User-friendly interface across devices.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| JWT | Authentication |

## 📁 Project Structure

```text
ScholarHub/
├── client/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone <your-repository-url>
cd ScholarHub
```

**2. Install frontend dependencies**

```bash
cd client
npm install
npm run dev
```

**3. Install backend dependencies**

Open another terminal:

```bash
cd server
npm install
npm start
```

## 🔐 Environment Variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## 🎯 Project Objective

To simplify scholarship discovery by providing students with a centralized platform to explore educational funding opportunities and identify scholarships relevant to their academic profiles.

## 👩‍💻 Developed By

**Latha Sri Gattupalli**

Full-Stack Developer | Aspiring Software Engineer

---

⭐ If you find this project useful, consider giving it a star!
