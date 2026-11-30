# School Portal

A full-stack administrative web application designed to help administrators of a private education business keep track of teachers and their classes.

## Tech Stack

- **Frontend:** React, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** PostgreSQL (Supabase)
- **Testing:** Vitest, Supertest

## Getting Started

### Prerequisites

- Node.js 22.12+ (tested with v22.23.2)
- npm
- A PostgreSQL database (e.g. Supabase)

### Installation

Clone the repository:

```bash
git clone https://github.com/yap-zong-xin/education-admin.git
cd education-admin
```

Install frontend dependencies:

```bash
cd client
npm ci
```

Install backend dependencies:

```bash
cd ../server
npm ci
```

### Database Setup

1. Create a PostgreSQL database. This project uses Supabase as a managed PostgreSQL database.
2. Open the SQL Editor in your Supabase project dashboard.
3. Execute the SQL script provided in [`database/schema.sql`](./database/schema.sql) to create the required tables and constraints.
4. Obtain your database connection string from **Connect → Session pooler** in the Supabase dashboard.

Alternatively, an existing local PostgreSQL database can be used by executing the same schema script.

**Note:** The application has only been tested with Supabase PostgreSQL.

### Environment Variables

Create a `.env` file in both the `client` and `server` directories using their respective `.env.example` files as templates.

**Backend (`server/.env`)**

```env
PORT=3000
DATABASE_URL=your_database_connection_string
DATABASE_SSL=true
CLIENT_URL=http://localhost:5173
```

- `DATABASE_URL`: PostgreSQL connection string obtained during database setup.
- `DATABASE_SSL`: Set to `true` for Supabase or `false` for a local PostgreSQL instance without SSL.
- `CLIENT_URL`: Frontend URL allowed by the API's CORS configuration.

**Frontend (`client/.env`)**

```env
VITE_API_URL=http://localhost:3000/api
```

- `VITE_API_URL`: Base URL of the backend API.

### Running the Application

Start the backend and frontend in two separate terminals from the root directory.

**Terminal 1 - Backend**

```bash
cd server
npm run dev
```

The API server will be available at http://localhost:3000.

**Terminal 2 - Frontend**

```bash
cd client
npm run dev
```

The web application will be available at http://localhost:5173.

Ensure the backend is running and connected to the database before accessing the web application.

## Testing

The backend includes 15 automated API tests written using Vitest and Supertest, covering successful requests, input validation and business rule enforcement.

Run the tests from the root directory:

```bash
cd server
npm test
```

The tests use mocked database repositories, so a running database or API server is not required.

## Assumptions

### Teachers

- Email addresses are validated using a standard email format without domain restrictions or mailbox verification.
- Email addresses are treated as case-insensitive identifiers, stored in lowercase and must be unique.
- Work contact numbers are assumed to be Singapore fixed-line numbers and must contain exactly eight digits, starting with `6`, without spaces or country codes.
- Teacher names and work contact numbers are not required to be unique.

### Classes

- Class names are not required to be unique.

### Input Validation

- Teacher names and class names are limited to 100 characters.
- Email addresses are limited to 120 characters.

### API Responses

- As the assessment does not specify a success response body for the POST endpoints, both creation endpoints return the created resource within a `{ "data": ... }` structure, alongside the required HTTP `201 Created` status code.

## API Design Suggestions

- **Class identifiers:** Include a unique class ID in the `GET /api/classes` response to allow reliable identification of individual classes and support future operations such as editing and deletion.
- **Form teacher identifiers:** Include the form teacher's email or ID in the `GET /api/classes` response. This would allow the frontend to reliably identify teachers who are already assigned to a class and exclude them from the available selection.

### Potential UI Improvement

- Display teacher email addresses alongside their names in the form teacher dropdown to distinguish teachers who share the same name.

## Deployment

- **Web Application (Vercel):** https://education-admin-six.vercel.app
- **API Server (Render):** https://education-admin-api.onrender.com

**Note:** The API is hosted on Render's free tier. The initial request
may take longer to respond after a period of inactivity.
