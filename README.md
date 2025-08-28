# Client Management App

This is a project with:

- 💻 Spring Boot backend (`/clientapp`)
- 🌐 React frontend (`/react`)
- 🛢️ MySQL database hosted on Railway

## How to Run Backend

1.Navigate to `/clientapp`:
   ```bash
   cd clientapp
   ./mvnw clean install
   ./mvnw spring-boot:run
 ```
2.Another terminal:
   ```bash
   cd react
   cd client-frontend
   npm create vite@latest client-frontend -- --template react      
   npm install
   npm run dev
```