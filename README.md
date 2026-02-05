📌 Project Title
# Product Listing Backend API
Overview
This project is a scalable backend API built using Node.js and MySQL. 
It provides a product listing endpoint with support for pagination, search, filters, sorting, authentication, caching, and external API integrations.

The system is designed with performance and reliability in mind and can handle large datasets (1M+ records).

Tech Stack
- Node.js (JavaScript)
- Express.js
- MySQL
- Redis (Upstash – production)
- OAuth2 (Client Credentials – Auth0)
- Axios
- Docker (optional)
- Render (deployment)

Architecture Overview
Client
  |
  |---> Express API (Node.js)
           |
           |---> OAuth2 Authentication (Auth0)
           |---> Redis (Caching, Token Storage, Idempotency)
           |---> MySQL (Product Data)
           |---> External APIs

Authentication (OAuth2 Client Credentials)
The API uses OAuth2 Client Credentials flow for machine-to-machine authentication.

- Access tokens are fetched from Auth0 using client credentials.
- Tokens are cached in Redis to avoid repeated authentication requests.
- Tokens are refreshed automatically before expiry.
- Authentication is enforced using middleware before accessing protected routes.
📦 Product Listing API
Endpoint
GET /products

Features
- Cursor-based pagination
- Search by product name
- Filter by category and price range
- Sorting by price or creation date
- Designed for large datasets (1M+ records)

🔄 Cursor-Based Pagination
Instead of offset-based pagination, this API uses cursor-based pagination for better performance.

- The primary key (id) is used as the cursor.
- Each response includes a nextCursor value.
- This approach avoids performance degradation on large datasets.

Caching Strategy (Redis)
Redis is used to cache responses for the GET /products endpoint.

- Cache keys are generated using query parameters.
- Cached responses expire after 60 seconds.
- Reduces database load and improves latency.
- Redis is optional in local development and enabled in production.

🌍 External API Integrations
1️⃣ Synchronous External API
- Integrated a synchronous external API using Axios.
- Timeout handling (3 seconds).
- Retry logic implemented for reliability.
Endpoint:

GET /external-data
2️⃣ Webhook Integration (Callback-based)
- Implemented a webhook endpoint to handle external callbacks.
- Idempotency is ensured using Redis.
- Duplicate webhook events are safely ignored.
Endpoint:

POST /webhook

Each webhook request includes a unique event ID header.
The event ID is stored in Redis to prevent duplicate processing.

🛡 Reliability Techniques Used
- Redis caching
- Rate limiting
- Retry logic for external APIs
- Idempotent webhook handling
- Safe input validation
🗄 Database Design
Table: products

Columns:
- id (Primary Key)
- name
- category
- price
- created_at

Indexes
- Primary key index on id
- Index on category
- Index on price

Indexes ensure fast queries even with large datasets.

🚀 Running the Project Locally
1️⃣ Install dependencies
npm install

2️⃣ Set environment variables

Create a .env file:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=product_db

OAUTH_DOMAIN=your-auth0-domain
OAUTH_CLIENT_ID=your-client-id
OAUTH_CLIENT_SECRET=your-client-secret
OAUTH_AUDIENCE=https://your-domain.auth0.com/api/v2/

3️⃣ Start the server
node server.js
☁ Deployment
The backend is deployed on Render.
Redis is provided using Upstash.
MySQL is hosted externally.

Deployed URL: <PASTE_RENDER_URL_HERE>
GitHub Repo: <PASTE_GITHUB_REPO_URL_HERE>

⚖ Trade-offs & Design Decisions
- Redis is optional locally for easier development.
- Cursor-based pagination chosen over offset-based for scalability.
- Broad OAuth permissions used for simplicity in a hackathon environment.
- Cache TTL set to balance freshness and performance.
✅ Conclusion
This backend API demonstrates real-world backend engineering concepts including authentication, caching, scalability, reliability, and clean API design.
