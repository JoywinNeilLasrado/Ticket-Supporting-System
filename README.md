# Support Ticket System

A full-stack support ticket system where users can submit tickets that are automatically categorized and prioritized by an LLM.

## Tech Stack
- **Backend**: Django + Django REST Framework
- **Frontend**: React + TypeScript (Vite)
- **Database**: PostgreSQL
- **LLM**: Google Gemini (gemini-1.5-flash) (configurable)
- **Infrastructure**: Docker + Docker Compose

## Setup Instructions

1. **Prerequisites**: Ensure you have Docker and Docker Compose installed.
2. **Environment Variables**:
   Create a `.env` file in the `backend` directory (or use the provided defaults for development) if needed, but the important one is `LLM_API_KEY`.
   You can set it in `docker-compose.yml` or pass it at runtime.
   
   The `docker-compose.yml` expects `LLM_API_KEY` to be set in your shell environment or a `.env` file in the root.

   Example:
   ```bash
   export LLM_API_KEY="sk-..."
   docker-compose up --build
   ```

3. **Running the Application**:
   Run the following command in the root directory:
   ```bash
   docker-compose up --build
   ```

4. **Access the App**:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:8000/api/`

## Design Decisions

### LLM Integration
I chose **Google Gemini (gemini-1.5-flash)** because of its industry-leading performance, high rate limits for free tier developers, and its ability to handle structured JSON output very effectively. The "1.5-flash" model was specifically selected for its low latency, ensuring that the user gets auto-suggestions instantly as they finish typing their description.

### Database Constraints
All critical constraints (choices for category, priority, status) are enforced at the database level using Django's choices and CharField constraints. This ensures data integrity regardless of the input source.

### Project Structure
- `backend`: Contains the Django project (`config`) and the `tickets` app.
- `frontend`: A standard Vite + React setup for fast development and optimized builds.

## Stats Aggregation
Ticket statistics are calculated using Django's `aggregate` and `annotate` functions to perform calculations directly in the database, ensuring performance and scalability.
