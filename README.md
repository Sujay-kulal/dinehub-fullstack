# DineHub

DineHub is a premium, full-stack food discovery and online ordering platform. It provides an elegant, modern interface for customers to discover restaurants, order food, and reserve tables. 

## 🚀 Features
- **Modern UI**: Premium design with glassmorphism, fluid typography, and subtle micro-animations.
- **Full Stack Architecture**: ASP.NET Core Clean Architecture backend with a Vanilla JS/HTML/CSS frontend.
- **RESTful API**: Endpoints for users, restaurants, orders, reservations, reviews, and offers.
- **Zero-Setup Database**: Uses Entity Framework Core with SQLite. Automatically seeds mock data.
- **Authentication**: JWT-based secure authentication.
- **Netlify Ready**: The `frontend` is pre-configured for continuous deployment via `netlify.toml`.

## 📂 Project Structure
- `frontend/`: The static frontend built with HTML, Vanilla CSS, and Vanilla JavaScript.
- `DineHub.API/`: The ASP.NET Core Web API entry point.
- `DineHub.Application/`: Application logic, DTOs, and Token Services.
- `DineHub.Core/`: Domain Models (Entities) and Interfaces.
- `DineHub.Infrastructure/`: EF Core DbContext, Repositories, and Database Seeding.

## 🛠 Installation & Local Development

### Prerequisites
- .NET 8.0 or later SDK
- Node.js & npm (for optional frontend tooling, though not strictly required)
- Python (for running the local frontend server quickly)

### 1. Start the Backend
The backend runs on ASP.NET Core and uses a local SQLite database (`dinehub.db`). It automatically creates the schema and seeds dummy data on the first run.
```bash
# From the root directory
dotnet build DineHub.slnx
dotnet run --project DineHub.API/DineHub.API.csproj
```
The API will start at `http://localhost:5128`. Swagger UI is available at `http://localhost:5128/swagger`.

### 2. Start the Frontend
The frontend is composed of static files. You can serve them using any basic HTTP server. For example, using Python:
```bash
# Open a new terminal from the root directory
cd frontend
python -m http.server 8000
```
Navigate to `http://localhost:8000` to interact with the full-stack application!

## 🌍 Deployment

### Deploying the Frontend to Netlify
The repository is completely pre-configured for Netlify.
1. Push this repository to GitHub.
2. In Netlify, create a new site from your GitHub repository.
3. Netlify will automatically detect the `netlify.toml` file at the root.
4. It will set the publish directory to `frontend` and deploy immediately. **No additional configuration is required!**

*Note: Netlify is designed for static hosting and serverless functions. To host the ASP.NET Core backend in production, consider deploying it to a cloud provider like Azure App Service, AWS Elastic Beanstalk, or Render.*
