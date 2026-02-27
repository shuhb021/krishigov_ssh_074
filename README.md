*this is to inform you that this repo is just updated and 
where SSSH is the new same file for the project with a proper structure
and SSH1 is that old set of code 

System Architecture
The application follows a three-tier architecture:
Client Layer – Browser-based frontend application
Application Layer – Node.js and Express backend API
Data Layer – Supabase cloud-hosted PostgreSQL database
The frontend communicates with the backend using RESTful APIs. The backend handles business logic and securely interacts with the Supabase database.

Technology Stack
Frontend:
Vite development environment
HTML5
CSS3
JavaScript (ES Modules)

Backend:
Node.js runtime
Express.js framework
CORS middleware for cross-origin handling

Database:
Supabase (PostgreSQL)
Cloud-hosted relational database
Row Level Security (RLS)
Built-in authentication support

Version Control:
Git
GitHub repository hosting
Core Features

Farmer Registration
Allows farmers to register and store profile details in the database.
Scheme Application System
Enables users to apply for agricultural schemes digitally.

Application Tracking
Tracks scheme status (Pending, Approved, Rejected).

Cloud Database Integration
All data is stored securely in Supabase PostgreSQL.

Modular Project Structure
Separate frontend and backend directories for clean architecture.

Database Design
The system uses a relational database structure with the following main entities:

Farmers
Stores farmer profile information including name, mobile number, state, and timestamp.

Applications
Stores scheme application data linked to users with status tracking.

Authentication
Handled by Supabase Auth using secure JWT-based mechanisms.

Security Implementation
Supabase authentication system

JWT-based session management
Row Level Security policies for data isolation
Separation of frontend and backend responsibilities

Development Workflow
Frontend runs using Vite development server.
Backend runs on Node.js and handles API requests.
Supabase manages persistent cloud data storage.
Git is used for version control.
GitHub hosts the project repository.
Deployment Strategy
Frontend can be deployed on:
Vercel
Netlify
GitHub Pages

Backend can be deployed on:
Render
Railway
Database remains hosted on Supabase cloud infrastructure.
Future Enhancements
Admin dashboard with role-based access
Real-time mandi price integration
Weather API integration
Automated deployment pipeline (CI/CD)
Scalable microservice architecture

Production-grade environment configuration
