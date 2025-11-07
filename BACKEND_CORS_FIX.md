# Backend CORS Configuration Fix

## Problem
The frontend at `http://localhost:5173` cannot access the backend API at `http://localhost:1080` due to CORS policy.

## Error Message
```
Access to fetch at 'http://localhost:1080/customer/customers-list' from origin 'http://localhost:5173' 
has been blocked by CORS policy: Response to preflight request doesn't pass access control check: 
No 'Access-Control-Allow-Origin' header is present on the requested resource.
```

## Solution

### If using Spring Boot (Java):

Add this configuration class to your backend:

```java
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

@Configuration
public class CorsConfig {
    
    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        CorsConfiguration config = new CorsConfiguration();
        
        config.setAllowCredentials(true);
        config.addAllowedOrigin("http://localhost:5173");  // Vite dev server
        config.addAllowedOrigin("http://localhost:3000");  // Alternative port
        config.addAllowedHeader("*");
        config.addAllowedMethod("*");
        
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
}
```

### If using Express.js (Node.js):

Install cors package:
```bash
npm install cors
```

Add to your Express app:
```javascript
const express = require('express');
const cors = require('cors');

const app = express();

// Enable CORS for all routes
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

// ... rest of your routes
```

### Quick Test (Development Only):

You can temporarily disable CORS in your browser for testing:

**Chrome/Edge:**
- Close all browser windows
- Open terminal and run:
  ```
  chrome.exe --disable-web-security --user-data-dir="C:/temp/chrome"
  ```

**Note:** This is ONLY for development testing. Never deploy with CORS disabled!

## Backend API Response Format

### Current Login Response:
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "status": "OK",
  "message": "Login Successful"
}
```

### Recommended Login Response (Optional):
Consider returning user details for better UX:
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "status": "OK",
  "message": "Login Successful",
  "user": {
    "id": 123,
    "email": "user@example.com",
    "name": "John Doe",
    "role": "ADMIN"
  }
}
```

This way the frontend doesn't need to make an extra API call to get user details.
