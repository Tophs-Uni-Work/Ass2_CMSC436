# Hiker REST API - CMSC 426

A complete REST API backend application built with Node.js, Express, and MongoDB

## Assignment Requirements

**SECTION A** - REST API Backend Development:
- Body-parser middleware implementation
- Mongoose model and schema creation
- MongoDB connection string configuration
- PUT and DELETE route implementations
- Postman testing for PUT/DELETE methods

**SECTION B** - Database Operations:
- Database creation and management
- Collection operations with `insertOne()` and `insertMany()`
- Show databases command demonstration

**SECTION C** - CRUD Operations:
- Find operations with `find()` and `findOne()`
- Update document operations
- Delete document operations

## Project Structure

```
ass2/
├── src/
│   ├── app.js              # Main Express server
│   ├── models/
│   │   └── Hiker.js        # Mongoose hiker schema
│   └── routes/
│       └── hikers.js       # API routes (GET, POST, PUT, DELETE)
├── data/
│   └── db/                 # MongoDB data directory
├── imgs/
│   ├── get.png             # Postman GET request screenshot
│   ├── post.png            # Postman POST request screenshot
│   ├── put.png             # Postman PUT request screenshot
│   └── delete.png          # Postman DELETE request screenshot
├── seed.js                 # Database seeding script
├── mongo-demo.js           # MongoDB operations demo
├── package.json            # Dependencies and scripts, with PNPM
└── flake.nix               # Nix development environment
```

## Getting Started

### Prerequisites

- Nix package manager (for development environment)
- OR Node.js 20+ and MongoDB installed locally

### Installation & Setup

1. **Clone/Navigate to project directory**:
  ```bash
  cd /path/to/ass2
  ```

2. **Activate Nix environment** (if using Nix):
  ```bash
  direnv allow
  # OR
  nix develop
  ```

3. **Install dependencies**:
  ```bash
  pnpm install
  ```

4. **Start MongoDB**:
  ```bash
  # Create data directory if it doesn't exist
  mkdir -p data/db
  
  # Start MongoDB daemon
  mongod --dbpath ./data/db --fork --logpath ./data/mongodb.log
  ```

5. **Seed the database**:
  ```bash
  node seed.js
  ```

6. **Start the development server**:
  ```bash
  pnpm run dev
  ```

  The server will start on `http://localhost:3000`

## API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/` | API status | - |
| GET | `/hikers` | Get all hikers | - |
| GET | `/hikers/:id` | Get hiker by ID | - |
| POST | `/hikers` | Create new hiker | `{ name, rank, available, first_name, last_name }` |
| PUT | `/hikers/:id` | Update hiker by ID | `{ name?, rank?, available?, first_name?, last_name? }` |
| DELETE | `/hikers/:id` | Delete hiker by ID | - |

### Example Data Model

```json
{
  "_id": "1a2b3c4d5e6f",
  "name": "Tom",
  "rank": 15,
  "available": true,
  "first_name": "Tom",
  "last_name": "Smith",
  "createdAt": "2025-09-22T01:10:59.378Z",
  "updatedAt": "2025-09-22T01:10:59.378Z"
}
```

## Testing with Postman

The `imgs/` directory contains screenshots showing successful testing of all API endpoints:

### 1. Test GET All Hikers
- **Method**: GET
- **URL**: `http://localhost:3000/hikers`
- **Expected**: Array of hiker objects

### Screenshot 

![GET Request Screenshot](imgs/get.png)

### 2. Test POST Create Hiker
- **Method**: POST
- **URL**: `http://localhost:3000/hikers`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
   "name": "John",
   "rank": 30,
   "available": true,
   "first_name": "John",
   "last_name": "Doe"
  }
  ```

### Screenshot 

![GET Request Screenshot](imgs/post.png)

### 3. Test PUT Update Hiker
- **Method**: PUT
- **URL**: `http://localhost:3000/hikers/{hiker_id}`
- **Headers**: `Content-Type: application/json`
- **Body**:
  ```json
  {
   "name": "Tom Updated",
   "rank": 50,
   "available": false
  }
  ```
  
### Screenshot 

![GET Request Screenshot](imgs/put.png)

### 4. Test DELETE Hiker
- **Method**: DELETE
- **URL**: `http://localhost:3000/hikers/{hiker_id}`
- **Expected**: Deleted hiker object

### Screenshot 

![GET Request Screenshot](imgs/delete.png)

## MongoDB Operations Demo

Run the MongoDB operations demonstration script:

```bash
node mongo-demo.js
```

This script demonstrates:
- Connecting to MongoDB
- Listing databases and collections
- Insert operations (`insertOne()`, `insertMany()`)
- Find operations (`find()`, `findOne()`)
- Update operations
- Delete operations

**Note**: I could not isntall Robo3T/Studio 3T due to software compatibility issues with my linux system, so I demonstrated MongoDB operations through the Node.js script instead

## Available Scripts

- `pnpm run dev` - Start development server with nodemon
- `node seed.js` - Seed database with initial data
- `node mongo-demo.js` - Run MongoDB operations demo

## Assignment Deliverable

This complete project folder is the deliverable:

1. **Complete REST API** with all CRUD operations
2. **Working PUT and DELETE endpoints** as specified in assignment screenshots
3. **MongoDB integration** with proper schema design
4. **Database operations** covering all required MongoDB commands
5. **Postman Testing** examples for Postman validation

---

**Chris Rivera
CMSC 426 
September 21, 2025**