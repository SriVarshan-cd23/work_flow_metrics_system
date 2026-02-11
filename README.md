# Smart Workflow Success Metrics

A comprehensive web-based workflow management system that tracks tasks, completion time, delays, efficiency scores, and workflow bottlenecks. Built with React, Node.js, Express, and MySQL.

## 🚀 Features

- **Task Management**: Create, update, and track tasks with assignments and priorities
- **Analytics Dashboard**: Real-time metrics on task completion and efficiency
- **User Roles**: Manager and User role-based access control
- **Workflow Metrics**: Track efficiency scores, delay times, and completion rates
- **Activity Logging**: Comprehensive audit trail of all system actions

## 🛠️ Technology Stack

### Frontend
- **React.js** (with Vite) - Component-based UI framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Custom styling with dark/light theme support

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MySQL** - Relational database
- **bcryptjs** - Password hashing
- **jsonwebtoken** - Authentication (Phase 2)

## 📁 Project Structure

```
workflow-metrics-system/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components (Dashboard, Login)
│   │   ├── layout/        # Layout components (Sidebar, Navbar)
│   │   ├── services/      # API service layer
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   ├── public/
│   └── package.json
│
├── server/                # Express backend
│   ├── config/           # Configuration files (db.js)
│   ├── controllers/      # Route controllers
│   ├── routes/           # API routes
│   ├── models/           # Database models (Phase 2)
│   ├── middleware/       # Custom middleware (Phase 2)
│   ├── index.js          # Server entry point
│   └── package.json
│
├── .env.example          # Environment variables template
├── .gitignore
└── README.md
```

## 🗄️ Database Schema

### Tables
1. **users** - User accounts and roles
2. **tasks** - Task information and assignments
3. **workflow_metrics** - Performance metrics for each task
4. **activity_logs** - System activity audit trail

See `database_schema.md` for complete schema details.

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd workflow-metrics-system
```

### 2. Database Setup
```bash
# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE workflow_metrics;

# Use the database
USE workflow_metrics;

# Create tables (run the SQL from database_schema.md)
# Or import the schema file if provided
```

### 3. Server Setup
```bash
cd server

# Install dependencies
npm install

# Create .env file from example
copy .env.example .env

# Edit .env and add your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=workflow_metrics

# Start the server
npm start

# For development with auto-restart
npm run dev
```

The server will run on `http://localhost:5000`

### 4. Client Setup
```bash
cd client

# Install dependencies
npm install

# Create .env file from example (optional)
copy .env.example .env

# Start the development server
npm run dev
```

The client will run on `http://localhost:5173`

## 🎯 Usage

### Running the Application

1. **Start the MySQL database**
2. **Start the backend server**:
   ```bash
   cd server
   npm run dev
   ```
3. **Start the frontend client**:
   ```bash
   cd client
   npm run dev
   ```
4. **Open browser** to `http://localhost:5173`

### Default Login
Phase 1 uses simplified authentication. Use any email and password to access the dashboard.

## 📊 API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

## 🌿 Git Branching Strategy

```
main          # Production-ready code
  ├── dev     # Development branch
      ├── feature/task-management
      ├── feature/analytics
      └── feature/user-auth
```

### Workflow
1. Create feature branch from `dev`
2. Make changes and commit
3. Push to remote and create pull request
4. Review and merge to `dev`
5. Test on `dev`, then merge to `main` for release

## 📝 Phase 1 Deliverables

✅ System architecture documentation  
✅ Database schema design (MySQL)  
✅ UI/UX wireframe descriptions  
✅ Folder structure and boilerplate code  
✅ React dashboard with sidebar navigation  
✅ Express REST API with sample routes  
✅ MySQL connection configuration  
✅ GitHub-ready setup with .gitignore  

## 🔮 Future Enhancements (Phase 2+)

- [ ] JWT-based authentication middleware
- [ ] Real-time updates with WebSocket
- [ ] Advanced analytics with charts (Recharts/Chart.js)
- [ ] Task filtering and search
- [ ] File attachments for tasks
- [ ] Email notifications
- [ ] User profile management
- [ ] Dark/Light theme toggle implementation

## 👥 Team Members

- [Your Name] - Full Stack Developer

## 📄 License

This project is part of an academic assignment.

## 🙏 Acknowledgments

Built as Phase-1 submission for "Smart Workflow Success Metrics" mini project.
