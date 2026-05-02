# CivicConnect

CivicConnect is a comprehensive full-stack web platform designed to streamline community issue reporting and resolution. It acts as a bridge between citizens and local authorities, ensuring that civic issues such as road damage, waste management, and utility failures are reported, tracked, and resolved transparently and efficiently.

## 🚀 Features

### For Citizens
*   **Easy Issue Reporting:** Quickly report local problems with location data and descriptions.
*   **Real-time Tracking:** Monitor the progress of submitted complaints from 'Reported' to 'Resolved'.
*   **Interactive Dashboard:** View personal submission history and community issues on a map.
*   **Community Engagement:** Track duplicate or similar issues in the vicinity.

### For Authorities
*   **Centralized Management:** A dedicated dashboard to view all incoming reports.
*   **Smart Prioritization:** An advanced priority scoring system that highlights critical or widespread issues based on severity and community impact.
*   **Task Assignment:** Seamlessly assign tasks to workers, set deadlines, and update resolution statuses.
*   **Duplicate Detection:** Automatically identify and group similar complaints to optimize resource allocation.

## 🛠️ Tech Stack

**Frontend:**
*   React 19 with TypeScript
*   Vite for fast build tooling
*   Tailwind CSS for responsive, modern styling
*   React Router for seamless navigation
*   React Leaflet for interactive maps
*   Lucide React for iconography

**Backend:**
*   Java 17
*   Spring Boot 3.x
*   Spring Security with JWT authentication
*   Spring Data JPA & Hibernate
*   H2 Database (configurable to PostgreSQL/MySQL for production)

## ⚙️ Getting Started

Follow these steps to set up the project locally.

### Prerequisites
*   Node.js (v18+)
*   Java Development Kit (JDK 17)
*   Maven

### 1. Clone the repository
```bash
git clone https://github.com/mukesh9555/CitiConnect.git
cd CitiConnect
```

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd civicconnect-backend
   ```
2. Build the project using Maven:
   ```bash
   ./mvnw clean install
   ```
3. Run the Spring Boot application:
   ```bash
   ./mvnw spring-boot:run
   ```
The backend server will start on `http://localhost:8080`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd civicconnect-frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
The frontend application will be available at `http://localhost:5173`.

## 🔒 Security
The application implements robust JWT-based authentication to secure endpoints and ensure that citizen data and authority operations are protected.

## 📄 License
This project is licensed under the MIT License.
