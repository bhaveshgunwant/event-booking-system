# Event Booking System API

A RESTful backend service for managing events and ticket bookings.  
Built using Node.js, Express, and MySQL with proper handling of concurrency and data integrity.

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- mysql2
- UUID (unique booking codes)
- Swagger (OpenAPI documentation)

---

## Live Deployment

Backend Production:
https://event-booking-system-uz52.onrender.com

API Base URL:
https://event-booking-system-uz52.onrender.com/api

Swagger UI:

Local:
http://localhost:3000/api-docs

Production:
https://event-booking-system-uz52.onrender.com/api-docs


Note: Use the production base URL for deployed API testing instead of localhost.
---

## Features

- Create and view events
- Book tickets with concurrency control
- Unique booking code generation
- Retrieve user bookings
- Attendance verification using booking code
- Transaction handling to prevent overbooking
- Row-level locking using `FOR UPDATE`
- Prevents race conditions using database-level locking

---

## Database Design

### Tables

**Users**
- id (Primary Key)
- name
- email (Unique)

**Events**
- id (Primary Key)
- title
- description
- date
- total_capacity
- remaining_tickets

**Bookings**
- id (Primary Key)
- user_id (Foreign Key)
- event_id (Foreign Key)
- booking_code (Unique)
- booking_date

**Attendance**
- id (Primary Key)
- booking_id (Foreign Key)
- entry_time

---

## API Endpoints

### Events

- `GET /api/events`  
  Retrieve all upcoming events

- `POST /api/events`  
  Create a new event

---

### Bookings

- `POST /api/bookings`  
  Book a ticket (uses transaction and row-level locking)

---

### Users

- `GET /api/users/:id/bookings`  
  Get all bookings of a user

---

### Attendance

- `POST /api/events/:id/attendance`  
  Verify booking using booking code

---

## Concurrency Handling

To prevent race conditions during booking:

- Database transactions are used
- Row-level locking is applied using `SELECT ... FOR UPDATE`
- Ensures that ticket count is updated safely even under concurrent requests

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/bhaveshgunwant/event-booking-system
cd event-booking-system
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Configure Database

Run the provided SQL file:

```bash
source schema.sql
```

---

### 4. Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=event_system
DB_PORT=3306
```

---

### 5. Run the server

```bash
npm run dev
```

---

## API Documentation

Swagger UI available at:

```
http://localhost:3000/api-docs
```

Swagger file:

```
./swagger.yaml
```

---

## Postman Collection

Postman collection is included for testing all endpoints:

```
./postman/postman_collection.json
```

---

## Scalability Considerations

- The system uses stateless API design, allowing horizontal scaling across multiple server instances.
- MySQL connection pooling is used to efficiently handle concurrent database requests.
- Transactions with row-level locking (FOR UPDATE) ensure consistency under high concurrency.
- The database can be scaled using replication for read-heavy workloads.
- Caching (e.g., Redis) can be introduced to reduce database load for frequently accessed data.

---

## Project Structure

```
event-booking-system/
├── node_modules/
├── postman/
│    ├── postman_collection.json
├── src/
│   ├── controllers/
│   ├── db/
│   ├── routes/
│   ├── app.js
├── .env
├── .gitignore
├── index.js
├── package.json
├── README.md
├── schema.sql
├── swagger.yaml
```

---

## Notes

- Each booking represents a single ticket
- The system can be extended to support multiple tickets per booking
- Input validation and error handling are implemented at API level
