# 📡 API Documentation

Complete reference for the Book Library REST API.

## Base URL
```
http://localhost:5001/api
```

## Authentication
Currently, no authentication is required. (See [Future Enhancements](#future-enhancements))

---

## Endpoints

### 📚 Books Collection

#### Get All Books
Retrieve a paginated list of books with optional filtering and sorting.

```http
GET /api/books
```

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `search` | string | No | - | Search term for book titles (case-insensitive regex) |
| `genre` | string | No | - | Filter by exact genre match |
| `sortBy` | string | No | `title` | Field to sort by: `title`, `author`, `genre`, `price`, `publishedDate` |
| `order` | string | No | `asc` | Sort direction: `asc` or `desc` |
| `page` | integer | No | `1` | Page number (1-indexed) |
| `limit` | integer | No | `10` | Number of items per page |

**Example Requests:**

```bash
# Get all books (default pagination)
curl http://localhost:5001/api/books

# Search for "Harry"
curl "http://localhost:5001/api/books?search=Harry"

# Filter by Fantasy genre
curl "http://localhost:5001/api/books?genre=Fantasy"

# Sort by price descending
curl "http://localhost:5001/api/books?sortBy=price&order=desc"

# Complex query: Fantasy books, sorted by price, page 2
curl "http://localhost:5001/api/books?genre=Fantasy&sortBy=price&order=desc&page=2&limit=5"
```

**Success Response:**

`200 OK`

```json
{
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Harry Potter",
      "author": "J.K. Rowling",
      "genre": "Fantasy",
      "publishedDate": "1997-06-26T00:00:00.000Z",
      "price": 20.00,
      "__v": 0
    }
  ],
  "meta": {
    "total": 15,
    "page": 1,
    "pages": 3
  }
}
```

**Response Fields:**

- `data` (array): Array of book objects
- `meta` (object): Pagination metadata
  - `total` (integer): Total number of books matching the query
  - `page` (integer): Current page number
  - `pages` (integer): Total number of pages

---

#### Get Single Book
Retrieve detailed information about a specific book.

```http
GET /api/books/:id
```

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | MongoDB ObjectId of the book |

**Example Request:**

```bash
curl http://localhost:5001/api/books/507f1f77bcf86cd799439011
```

**Success Response:**

`200 OK`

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

**Error Response:**

`404 Not Found`

```json
{
  "message": "Book not found"
}
```

---

#### Create Book
Add a new book to the library.

```http
POST /api/books
```

**Request Headers:**
```
Content-Type: application/json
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

**Field Validation:**

| Field | Type | Required | Constraints |
|-------|------|----------|-------------|
| `title` | string | Yes | Non-empty string |
| `author` | string | Yes | Non-empty string |
| `genre` | string | Yes | Non-empty string |
| `publishedDate` | string/date | Yes | Valid date (YYYY-MM-DD or ISO format) |
| `price` | number | Yes | Positive number |

**Example Request:**

```bash
curl -X POST http://localhost:5001/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Lord of the Rings",
    "author": "J.R.R. Tolkien",
    "genre": "Fantasy",
    "publishedDate": "1954-07-29",
    "price": 25.99
  }'
```

**Success Response:**

`201 Created`

```json
{
  "_id": "507f191e810c19729de860ea",
  "title": "The Lord of the Rings",
  "author": "J.R.R. Tolkien",
  "genre": "Fantasy",
  "publishedDate": "1954-07-29T00:00:00.000Z",
  "price": 25.99,
  "__v": 0
}
```

**Error Response:**

`500 Internal Server Error`

```json
{
  "message": "Validation error message"
}
```

---

#### Update Book
Modify an existing book's information.

```http
PUT /api/books/:id
```

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | MongoDB ObjectId of the book |

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**

Send only the fields you want to update. All fields are optional.

```json
{
  "price": 29.99,
  "genre": "Epic Fantasy"
}
```

**Example Request:**

```bash
curl -X PUT http://localhost:5001/api/books/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 29.99
  }'
```

**Success Response:**

`200 OK`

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

**Error Responses:**

`404 Not Found` - Book doesn't exist

`500 Internal Server Error` - Validation or server error

---

#### Delete Book
Remove a book from the library.

```http
DELETE /api/books/:id
```

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | MongoDB ObjectId of the book |

**Example Request:**

```bash
curl -X DELETE http://localhost:5001/api/books/507f1f77bcf86cd799439011
```

**Success Response:**

`200 OK`

```json
{
  "message": "Book deleted"
}
```

**Error Response:**

`500 Internal Server Error`

---

## Data Models

### Book Schema

```javascript
{
  _id: ObjectId,           // Auto-generated by MongoDB
  title: String,           // Required
  author: String,          // Required
  genre: String,           // Required
  publishedDate: Date,     // Required
  price: Number,           // Required
  __v: Number             // Version key (Mongoose)
}
```

---

## Available Genres

The following genres are available in the seeded data:

- Biography
- Classic
- Dystopian
- Fantasy
- Fiction
- Horror
- Non-Fiction
- Sci-Fi
- Self-Help

---

## Error Handling

All endpoints return errors in the following format:

```json
{
  "message": "Error description"
}
```

### HTTP Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 404 | Not Found | Book ID doesn't exist |
| 500 | Internal Server Error | Validation errors, database errors, server issues |

---

## Rate Limiting

Currently, no rate limiting is implemented. For production use, consider implementing rate limiting using packages like `express-rate-limit`.

---

## CORS

CORS is enabled for all origins. In production, configure CORS to allow only specific domains:

```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com'
}));
```

---

## Testing with Postman

1. Import the API into Postman
2. Set base URL: `http://localhost:5001/api`
3. Create a collection with the 5 endpoints above
4. Test each endpoint with sample data

### Sample Postman Collection Variables

```json
{
  "baseUrl": "http://localhost:5001/api",
  "bookId": "507f1f77bcf86cd799439011"
}
```

---

## Testing with cURL

### Complete Test Flow

```bash
# 1. Create a book
curl -X POST http://localhost:5001/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Book","author":"Test Author","genre":"Fiction","publishedDate":"2024-01-01","price":15.99}'

# 2. Get all books
curl http://localhost:5001/api/books

# 3. Get specific book (use ID from step 1)
curl http://localhost:5001/api/books/{id}

# 4. Update the book
curl -X PUT http://localhost:5001/api/books/{id} \
  -H "Content-Type: application/json" \
  -d '{"price":19.99}'

# 5. Delete the book
curl -X DELETE http://localhost:5001/api/books/{id}
```

---

## Future Enhancements

- [ ] JWT Authentication
- [ ] User-specific libraries
- [ ] Book reviews and ratings endpoint
- [ ] Image upload for book covers
- [ ] Bulk operations (import/export)
- [ ] Search autocomplete endpoint
- [ ] Book availability status
- [ ] Borrowing/lending system

---

## Support

For issues or questions about the API, please open an issue on the GitHub repository.
