# Notes App

A full stack notes application with Node.js/Express backend and React frontend. Features a modern, interactive UI with full CRUD (Create, Read, Update, Delete) operations.

## Prerequisites

- Node.js installed
- MongoDB installed locally (for MongoDB Compass) OR MongoDB Atlas account (optional)

## Setup Instructions

### Local MongoDB Setup (MongoDB Compass)

1. **Install MongoDB:**
   - Download and install MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Follow the installation instructions for your operating system
   - Make sure MongoDB service is running

2. **Install MongoDB Compass (Optional but Recommended):**
   - Download MongoDB Compass from [mongodb.com/products/compass](https://www.mongodb.com/products/compass)
   - This is a GUI tool to view and manage your MongoDB databases

3. **Verify MongoDB is Running:**
   - Open MongoDB Compass
   - Connect to `mongodb://localhost:27017`
   - You should see your local MongoDB instance

### MongoDB Atlas Setup (Alternative - Optional)

1. **Create a MongoDB Atlas Account:**
   - Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
   - Sign up for a free account

2. **Create a Cluster:**
   - Click "Build a Database"
   - Choose the FREE (M0) tier
   - Select a cloud provider and region (choose closest to you)
   - Click "Create Cluster" (takes 1-3 minutes)

3. **Create a Database User:**
   - Go to "Database Access" in the left sidebar
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
   - Set user privileges to "Read and write to any database"
   - Click "Add User"

4. **Configure Network Access:**
   - Go to "Network Access" in the left sidebar
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add your specific IP
   - Click "Confirm"

5. **Get Your Connection String:**
   - Go to "Database" in the left sidebar
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Select "Node.js" and version "4.1 or later"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with your database name (e.g., `notesdb`)

### Backend Setup

1. Navigate to the backend folder:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the backend folder (optional - defaults to local MongoDB):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/notesdb
   ```
   
   **For Local MongoDB (Default - MongoDB Compass):**
   ```
   MONGODB_URI=mongodb://localhost:27017/notesdb
   ```
   
   **For MongoDB Atlas (Alternative):**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/notesdb?retryWrites=true&w=majority
   ```
   
   ⚠️ **Note:** If you don't create a `.env` file, the app will automatically use `mongodb://localhost:27017/notesdb`
   
   ⚠️ **Important:** Never commit your `.env` file to version control! It contains sensitive information.

4. Start the backend server:
   ```
   npm start
   ```

   The server will run on `http://localhost:5000`
   
   You should see: `✅ Connected to MongoDB` and `📍 Database: Local MongoDB` (or `MongoDB Atlas` if using Atlas)

### Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

   The app will run on `http://localhost:3000`

## Usage

1. Make sure both backend and frontend servers are running
2. Open your browser and go to `http://localhost:3000`
3. **Create a Note:**
   - Fill in the title and content fields
   - Click "Add Note" to create a new note
   - Your notes will appear in the list below
4. **Edit a Note:**
   - Click the "✏️ Edit" button on any note card
   - The form will switch to edit mode with the note's current data
   - Modify the title or content
   - Click "💾 Update Note" to save changes, or "Cancel" to discard
5. **Delete a Note:**
   - Click the "🗑️ Delete" button on any note card
   - Confirm the deletion in the popup dialog
   - The note will be permanently removed

## Features

- ✅ **Create** - Add new notes with title and content
- ✅ **Read** - View all notes in a beautiful card grid layout
- ✅ **Update** - Edit existing notes with a seamless form experience
- ✅ **Delete** - Remove notes with confirmation dialog
- 🎨 **Modern UI** - Gradient backgrounds, smooth animations, and hover effects
- 📱 **Responsive Design** - Works on desktop and mobile devices

## Project Structure

```
.
├── backend/
│   ├── server.js          # Express server, MongoDB connection, and API routes
│   ├── package.json       # Backend dependencies
│   └── .gitignore
├── frontend/
│   ├── App.jsx            # Main React component with CRUD operations
│   ├── App.css            # Modern styling and animations
│   ├── main.jsx           # React entry point
│   ├── index.html         # HTML template
│   ├── vite.config.js     # Vite configuration
│   ├── package.json       # Frontend dependencies
│   └── .gitignore
└── README.md
```

## API Endpoints

### Notes

- **GET `/api/notes`** - Get all notes
  - Returns: Array of all notes sorted by creation date (newest first)

- **GET `/api/notes/:id`** - Get a single note by ID
  - Parameters: `id` - Note ID
  - Returns: Single note object

- **POST `/api/notes`** - Create a new note
  - Body: `{ "title": "string", "content": "string" }`
  - Returns: Created note object

- **PUT `/api/notes/:id`** - Update a note
  - Parameters: `id` - Note ID
  - Body: `{ "title": "string", "content": "string" }`
  - Returns: Updated note object

- **DELETE `/api/notes/:id`** - Delete a note
  - Parameters: `id` - Note ID
  - Returns: Success message and deleted note object

## Note Model

Each note has the following fields:
- `_id` - Unique identifier (automatically generated by MongoDB)
- `title` - Note title (required, string)
- `content` - Note content (required, string)
- `createdAt` - Creation timestamp (automatically generated)
- `updatedAt` - Last update timestamp (automatically generated)

## Technologies Used

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Modern styling with gradients and animations

## Deploying to GitHub

### Initial Setup

1. **Install Git** (if not already installed):
   - Download from [git-scm.com](https://git-scm.com/downloads)
   - Follow the installation instructions

2. **Initialize Git Repository:**
   ```bash
   git init
   ```

3. **Add All Files:**
   ```bash
   git add .
   ```

4. **Create Initial Commit:**
   ```bash
   git commit -m "Initial commit: Notes app with full CRUD operations"
   ```

5. **Create Repository on GitHub:**
   - Go to [github.com](https://github.com) and sign in
   - Click the "+" icon in the top right → "New repository"
   - Name your repository (e.g., "notes-app")
   - Don't initialize with README (you already have one)
   - Click "Create repository"

6. **Connect Local Repository to GitHub:**
   ```bash
   git remote add origin https://github.com/your-username/your-repo-name.git
   git branch -M main
   git push -u origin main
   ```

### Important Notes

- **`.env` file is ignored** - This is correct! Never commit your `.env` file with sensitive information
- **`node_modules` is ignored** - This is correct! Dependencies are installed via `npm install`
- **What gets uploaded:**
  - ✅ All source code files
  - ✅ `package.json` files
  - ✅ `README.md`
  - ✅ Configuration files
  - ❌ `node_modules/` (excluded)
  - ❌ `.env` (excluded for security)

### Updating GitHub Repository

After making changes:

```bash
git add .
git commit -m "Description of your changes"
git push
```

### Troubleshooting GitHub Upload

**Problem: "Repository not found" or "Permission denied"**
- Check that you've added the correct remote URL
- Verify your GitHub credentials
- Make sure the repository exists on GitHub

**Problem: "Nothing to commit"**
- Check if files are already committed: `git status`
- Make sure you've made actual changes to files
- Verify `.gitignore` isn't excluding files you want to upload

**Problem: Files not showing on GitHub**
- Check `.gitignore` - make sure files aren't being ignored
- Run `git status` to see which files are tracked
- Make sure you've run `git add .` and `git commit`

## Troubleshooting

### MongoDB Connection Issues

**Problem: "MongoDB connection error" (Local MongoDB)**

1. **Check if MongoDB is running:**
   - Windows: Open Services and check if "MongoDB" service is running
   - Mac/Linux: Run `brew services list` or `systemctl status mongod`
   - Start MongoDB if it's not running

2. **Verify MongoDB is installed:**
   - Open terminal/command prompt
   - Run `mongod --version` to check if MongoDB is installed
   - If not installed, download from [mongodb.com](https://www.mongodb.com/try/download/community)

3. **Check the connection string:**
   - Default: `mongodb://localhost:27017/notesdb`
   - Make sure port 27017 is not blocked by firewall
   - Ensure there are no extra spaces or quotes in the `.env` file

4. **Test connection with MongoDB Compass:**
   - Open MongoDB Compass
   - Try connecting to `mongodb://localhost:27017`
   - If this works, your MongoDB is running correctly

5. **Check backend console:**
   - Look for detailed error messages in the terminal
   - Common issues: MongoDB service not started, wrong port, firewall blocking

**Problem: "MongoDB connection error" (MongoDB Atlas)**

1. **Check your connection string:**
   - Make sure you replaced `<password>` with your actual password
   - Make sure you replaced `<dbname>` with your database name (e.g., `notesdb`)
   - Ensure there are no extra spaces or quotes in the `.env` file

2. **Check Network Access:**
   - Go to MongoDB Atlas → Network Access
   - Make sure your IP address is whitelisted (or use "Allow Access from Anywhere" for development)

3. **Check Database User:**
   - Go to MongoDB Atlas → Database Access
   - Verify your user exists and has the correct permissions

4. **Verify MongoDB Atlas Cluster:**
   - Make sure your cluster is running (not paused)
   - Free tier clusters pause after 1 hour of inactivity - click "Resume" if needed

**Problem: "Authentication failed" (Atlas only)**

- Double-check your username and password in the connection string
- Make sure special characters in your password are URL-encoded (e.g., `@` becomes `%40`)

**Problem: "Connection timeout" (Atlas only)**

- Check your internet connection
- Verify your IP is whitelisted in Network Access
- Try using "Allow Access from Anywhere" temporarily for testing