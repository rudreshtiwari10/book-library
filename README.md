# 📚 Book Library Management System

A full-stack web application for managing a digital book library with advanced features including search, filtering, sorting, pagination, and full CRUD operations. Built with React, Node.js, Express, and MongoDB.

![License](https://img.shields.io/badge/license-ISC-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-19.2.0-blue.svg)
![MongoDB](https://img.shields.io/badge/mongodb-required-green.svg)

## 🌟 Features

### Core Functionality
- **📖 Complete CRUD Operations** - Create, Read, Update, and Delete books
- **🔍 Advanced Search** - Search books by title with real-time filtering
- **🎯 Genre Filtering** - Filter books by genre (Biography, Classic, Dystopian, Fantasy, Fiction, Horror, Non-Fiction, Sci-Fi, Self-Help)
- **📊 Multi-field Sorting** - Sort by Title, Author, Genre, Price, or Published Date
- **📄 Pagination** - Navigate through large book collections with ease (5 books per page)
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

### User Experience
- **🎨 Modern UI/UX** - Beautiful gradient backgrounds and glassmorphism effects
- **✨ Smooth Animations** - Fade-in modals, hover effects, and transitions
- **⚡ Real-time Updates** - Instant feedback on all operations
- **🎭 Modal Forms** - Clean, intuitive forms for adding and editing books
- **🔄 Dynamic State Management** - React hooks for optimal performance

## 🏗️ Tech Stack

### Frontend
- **React 19.2.0** - Modern UI library with hooks
- **Axios 1.13.2** - HTTP client for API requests
- **CSS3** - Custom styling with gradients and animations
- **React Scripts 5.0.1** - Build tooling

### Backend
- **Node.js** - JavaScript runtime
- **Express 5.1.0** - Web application framework
- **MongoDB 7.0+** - NoSQL database
- **Mongoose 8.20.0** - MongoDB object modeling
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 17.2.3** - Environment variable management

## 📁 Project Structure

```
booklibrary/
├── backend/
│   ├── node_modules/
│   ├── .env                    # Environment variables
│   ├── package.json            # Backend dependencies
│   ├── server.js              # Express server & API routes
│   └── seed.js                # Database seeding script
├── frontend/
│   ├── public/
│   │   ├── index.html         # HTML template
│   │   ├── favicon.ico
│   │   └── manifest.json
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   ├── App.css            # Component styles
│   │   ├── index.js           # React entry point
│   │   ├── index.css          # Global styles
│   │   └── reportWebVitals.js
│   ├── node_modules/
│   └── package.json           # Frontend dependencies
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** (v7.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **Git** (for cloning) - [Download](https://git-scm.com/)

### Verify Installation

```bash
node --version    # Should show v14.0.0 or higher
npm --version     # Should show 6.0.0 or higher
mongod --version  # Should show MongoDB version
```

## 📥 Installation Guide

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd booklibrary
```

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install backend dependencies:
```bash
npm install
```

3. Create environment configuration file:
```bash
touch .env
```

4. Open `.env` file and add the following configuration:
```env
MONGO_URI=mongodb://localhost:27017/booklibrary
PORT=5001
```

**Important Notes:**
- If using **MongoDB Atlas** (cloud), replace `MONGO_URI` with your Atlas connection string:
  ```
  MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/booklibrary?retryWrites=true&w=majority
  ```
- Port `5001` is used instead of `5000` to avoid conflicts with macOS AirPlay service
- Change the port if `5001` is already in use on your system

### Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install frontend dependencies:
```bash
npm install
```

### Step 4: Database Setup

1. **Start MongoDB:**

   **For macOS (with Homebrew):**
   ```bash
   brew services start mongodb-community
   ```

   **For Windows:**
   ```bash
   net start MongoDB
   ```

   **For Linux:**
   ```bash
   sudo systemctl start mongod
   ```

2. **Seed the database** (from the backend directory):
```bash
cd backend
node seed.js
```

You should see: `Data seeded successfully!`

This will populate your database with 15 sample books.

## 🎬 Running the Application

### Development Mode

You need to run both backend and frontend servers simultaneously.

#### Terminal 1 - Start Backend Server

```bash
cd backend
node server.js
```

Expected output:
```
[dotenv@17.2.3] injecting env (2) from .env
Server is running on port 5001
Connected to MongoDB
```

#### Terminal 2 - Start Frontend Development Server

```bash
cd frontend
npm start
```

The React app will automatically open in your browser at `http://localhost:3000`

### Production Build

To create an optimized production build of the frontend:

```bash
cd frontend
npm run build
```

This creates a `build/` directory with optimized static files ready for deployment.

## 🔌 API Documentation

### Base URL
```
http://localhost:5001/api
```

### Endpoints

#### 1. Get All Books (with filtering, sorting, pagination)

```http
GET /api/books
```

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `search` | string | - | Search books by title (case-insensitive) |
| `genre` | string | - | Filter by genre |
| `sortBy` | string | `title` | Sort field: `title`, `author`, `genre`, `price`, `publishedDate` |
| `order` | string | `asc` | Sort order: `asc` or `desc` |
| `page` | number | `1` | Page number |
| `limit` | number | `10` | Items per page |

**Example Request:**
```bash
curl "http://localhost:5001/api/books?search=Harry&genre=Fantasy&sortBy=price&order=desc&page=1&limit=5"
```

**Response:**
```json
{
  "data": [
    {
      "_id": "...",
      "title": "Harry Potter",
      "author": "J.K. Rowling",
      "genre": "Fantasy",
      "publishedDate": "1997-06-26T00:00:00.000Z",
      "price": 20.00,
      "__v": 0
    }
  ],
  "meta": {
    "total": 1,
    "page": 1,
    "pages": 1
  }
}
```

#### 2. Get Single Book by ID

```http
GET /api/books/:id
```

**Example Request:**
```bash
curl http://localhost:5001/api/books/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "1984",
  "author": "George Orwell",
  "genre": "Dystopian",
  "publishedDate": "1949-06-08T00:00:00.000Z",
  "price": 8.99,
  "__v": 0
}
```

#### 3. Create New Book

```http
POST /api/books
```

**Request Body:**
```json
{
  "title": "The Lord of the Rings",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "publishedDate": "1954-07-29",
  "price": 25.99
}
```

**Example Request:**
```bash
curl -X POST http://localhost:5001/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"The Lord of the Rings","author":"J.R.R. Tolkien","genre":"Fantasy","publishedDate":"1954-07-29","price":25.99}'
```

**Response:** `201 Created`
```json
{
  "_id": "...",
  "title": "The Lord of the Rings",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "publishedDate": "1954-07-29T00:00:00.000Z",
  "price": 25.99,
  "__v": 0
}
```

#### 4. Update Book

```http
PUT /api/books/:id
```

**Request Body:** (send only fields to update)
```json
{
  "price": 29.99
}
```

**Example Request:**
```bash
curl -X PUT http://localhost:5001/api/books/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{"price":29.99}'
```

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "1984",
  "author": "George Orwell",
  "genre": "Dystopian",
  "publishedDate": "1949-06-08T00:00:00.000Z",
  "price": 29.99,
  "__v": 0
}
```

#### 5. Delete Book

```http
DELETE /api/books/:id
```

**Example Request:**
```bash
curl -X DELETE http://localhost:5001/api/books/507f1f77bcf86cd799439011
```

**Response:**
```json
{
  "message": "Book deleted"
}
```

### Error Responses

**404 Not Found:**
```json
{
  "message": "Book not found"
}
```

**500 Internal Server Error:**
```json
{
  "message": "Error message here"
}
```

## 🎨 Database Schema

### Book Model

```javascript
{
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  genre: {
    type: String,
    required: true
  },
  publishedDate: {
    type: Date,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
}
```

### Sample Data

The seed script includes 15 diverse books across various genres:

- **Classic**: The Great Gatsby, To Kill a Mockingbird, The Catcher in the Rye
- **Dystopian**: 1984, Fahrenheit 451, Brave New World
- **Fantasy**: The Hobbit, Harry Potter
- **Sci-Fi**: Dune, The Martian
- **Horror**: It
- **Fiction**: The Alchemist
- **Self-Help**: Atomic Habits
- **Non-Fiction**: Thinking, Fast and Slow
- **Biography**: Steve Jobs

## 🎯 Usage Guide

### Adding a New Book

1. Click the **"+ Add Book"** button
2. Fill in all required fields:
   - Title
   - Author
   - Genre
   - Price
   - Published Date
3. Click **"Save"**

### Editing a Book

1. Click the **"Edit"** button on any book row
2. Modify the desired fields
3. Click **"Save"**

### Deleting a Book

1. Click the **"Delete"** button on any book row
2. Confirm the deletion in the popup dialog

### Searching Books

1. Type in the search box to filter by title
2. Results update automatically as you type

### Filtering by Genre

1. Select a genre from the dropdown
2. View only books in that category
3. Select "All Genres" to clear the filter

### Sorting Books

1. Choose a sort field from the dropdown (Title, Author, Genre, Price, Date)
2. Click the **"⬆ Asc"** / **"⬇ Desc"** button to change order
3. Results update immediately

### Pagination

1. Use **"Previous"** and **"Next"** buttons to navigate pages
2. Current page and total pages displayed in the center
3. Buttons automatically disable at boundaries

## 🔧 Configuration

### Environment Variables

#### Backend (.env)

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `MONGO_URI` | MongoDB connection string | - | Yes |
| `PORT` | Server port number | `5000` | No |

#### Frontend

The frontend is configured to connect to the backend at:
```javascript
const API_URL = 'http://localhost:5001/api/books';
```

To change the backend URL, edit `src/App.js` line 5.

### Changing the Port

If you need to use a different port:

1. Update `backend/.env`:
   ```env
   PORT=3001
   ```

2. Update `frontend/src/App.js`:
   ```javascript
   const API_URL = 'http://localhost:3001/api/books';
   ```

3. Restart both servers

## 🐛 Troubleshooting

### Issue: MongoDB Connection Failed

**Error:** `MongooseError: connect ECONNREFUSED`

**Solutions:**
1. Verify MongoDB is running:
   ```bash
   # macOS
   brew services list

   # Windows
   net start MongoDB

   # Linux
   sudo systemctl status mongod
   ```

2. Check `MONGO_URI` in `.env` file
3. For MongoDB Atlas, ensure your IP is whitelisted

### Issue: Port Already in Use

**Error:** `EADDRINUSE: address already in use :::5001`

**Solutions:**
1. Kill the process using the port:
   ```bash
   # macOS/Linux
   lsof -ti:5001 | xargs kill -9

   # Windows
   netstat -ano | findstr :5001
   taskkill /PID <PID> /F
   ```

2. Or change the port in `.env` and `App.js`

### Issue: CORS Errors

**Error:** `Access-Control-Allow-Origin`

**Solution:**
Ensure CORS is enabled in `backend/server.js`:
```javascript
app.use(cors());
```

### Issue: Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:**
Reinstall dependencies:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### Issue: Empty Database

**Problem:** No books showing in the frontend

**Solution:**
Re-run the seed script:
```bash
cd backend
node seed.js
```

### Issue: Frontend Won't Start

**Error:** Various npm errors

**Solution:**
```bash
cd frontend
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
npm start
```

## 🚢 Deployment

### Backend Deployment (Heroku Example)

1. Create a `Procfile`:
   ```
   web: node server.js
   ```

2. Set environment variables:
   ```bash
   heroku config:set MONGO_URI=your_mongodb_atlas_uri
   heroku config:set PORT=5001
   ```

3. Deploy:
   ```bash
   git push heroku main
   ```

### Frontend Deployment (Netlify/Vercel)

1. Build the production version:
   ```bash
   cd frontend
   npm run build
   ```

2. Update API URL to production backend URL in `src/App.js`

3. Deploy the `build/` folder to Netlify or Vercel

### Full Stack Deployment (Render/Railway)

Both frontend and backend can be deployed on platforms like Render or Railway with auto-deployment from Git.

## 📊 Performance Optimization

- **Pagination** reduces initial load time
- **MongoDB indexing** on frequently queried fields (title, genre)
- **React memo** for preventing unnecessary re-renders
- **Debouncing** on search input (can be added for better UX)
- **Code splitting** with React lazy loading (can be implemented)

## 🔐 Security Considerations

### Current Implementation
- CORS enabled for cross-origin requests
- Environment variables for sensitive data
- Input validation via Mongoose schema

### Production Recommendations
1. Add authentication and authorization (JWT)
2. Implement rate limiting
3. Add input sanitization
4. Use HTTPS in production
5. Implement proper error logging (Winston, Morgan)
6. Add helmet.js for security headers
7. Validate and sanitize all user inputs

## 🧪 Testing

### Running Tests

**Frontend:**
```bash
cd frontend
npm test
```

**Backend:** (Tests not implemented yet)
```bash
cd backend
npm test
```

### Manual Testing Checklist

- [ ] Can create a new book
- [ ] Can edit an existing book
- [ ] Can delete a book
- [ ] Search functionality works
- [ ] Genre filtering works
- [ ] All sort options work (Title, Author, Genre, Price, Date)
- [ ] Ascending/Descending order works
- [ ] Pagination works correctly
- [ ] Modal opens and closes properly
- [ ] Form validation works
- [ ] Responsive design on mobile

## 📚 Seeded Data Overview

The database comes pre-populated with 15 books:

| Genre | Count | Example Titles |
|-------|-------|----------------|
| Classic | 3 | The Great Gatsby, To Kill a Mockingbird |
| Dystopian | 3 | 1984, Brave New World, Fahrenheit 451 |
| Fantasy | 2 | The Hobbit, Harry Potter |
| Sci-Fi | 2 | Dune, The Martian |
| Horror | 1 | It |
| Fiction | 1 | The Alchemist |
| Self-Help | 1 | Atomic Habits |
| Non-Fiction | 1 | Thinking, Fast and Slow |
| Biography | 1 | Steve Jobs |

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [REST API Best Practices](https://restfulapi.net/)

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] User authentication and authorization
- [ ] Book cover image uploads
- [ ] Advanced search (multiple fields)
- [ ] Reading lists and favorites
- [ ] Book reviews and ratings
- [ ] Dark mode toggle
- [ ] Export data (CSV, PDF)
- [ ] Import books from external APIs
- [ ] Book recommendations
- [ ] Email notifications
- [ ] Multi-language support

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

## 🙏 Acknowledgments

- React team for the amazing framework
- MongoDB for the powerful database
- Express.js for the lightweight backend framework
- The open-source community

---

**Built with ❤️ using the MERN Stack**

For questions or support, please open an issue in the repository.
