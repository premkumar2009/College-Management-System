# UCMS - Unified College Management System

A comprehensive college management system that integrates attendance tracking, fee management, KPI evaluation, and training materials management.

## 🌟 Features

### Core Modules
- **Authentication & Authorization**: JWT-based secure authentication with role-based access control
- **Attendance Management**: Real-time student and faculty attendance tracking
- **Fee Management**: Comprehensive fee collection and tracking system
- **KPI Management**: Faculty performance evaluation and tracking
- **Training Materials**: Centralized repository for faculty development resources
- **Dashboard Analytics**: Real-time insights and reporting

### User Roles
- **Admin**: Full system control and configuration
- **Director/Principal/VP**: Management oversight and reporting
- **HOD**: Department-level management and approvals
- **Faculty**: KPI submissions and resource access
- **Student**: Attendance and fee status viewing

## 🏗️ Architecture

```
ucms-sprint-1/
├── backend/          # Spring Boot REST API
├── frontend/         # React + Vite + Tailwind CSS
├── database/         # Database scripts and migrations
└── docker-compose.yml # Container orchestration
```

### Technology Stack
- **Backend**: Java 17, Spring Boot 3.1, Spring Security, JWT
- **Frontend**: React 18, Vite, Tailwind CSS, Chart.js
- **Database**: PostgreSQL (production), H2 (development)
- **Infrastructure**: Docker, Docker Compose
- **API Documentation**: OpenAPI 3.0 (Swagger)

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL (optional, for production)

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ucms-sprint-1
   ```

2. **Start the backend**
   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

3. **Start the frontend**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - API Documentation: http://localhost:8080/swagger-ui.html

### Docker Deployment

1. **Build and run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - Database: localhost:5432

## 📖 API Documentation

The API documentation is automatically generated using OpenAPI 3.0 and can be accessed at:
- Swagger UI: http://localhost:8080/swagger-ui.html
- API JSON: http://localhost:8080/v3/api-docs

### Key Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

#### Attendance
- `GET /api/attendance/student/today` - Get today's student attendance
- `GET /api/attendance/faculty/today` - Get today's faculty attendance
- `GET /api/attendance/summary` - Get attendance summary

#### Fees
- `GET /api/fees/summary` - Get fee collection summary
- `GET /api/fees/student/{studentId}` - Get student fee details
- `GET /api/fees/monthly` - Get monthly collection data

#### KPI Management
- `POST /api/kpi/submit` - Submit KPI data
- `GET /api/kpi/my-kpi` - Get user's KPIs
- `POST /api/kpi/approve/{kpiId}` - Approve KPI
- `GET /api/kpi/summary` - Get KPI summary

#### Training Materials
- `POST /api/materials/upload` - Upload training material
- `GET /api/materials/list` - Get all materials
- `GET /api/materials/download/{id}` - Download material

## 🔧 Configuration

### Environment Variables

#### Backend Configuration
```env
# Database
SPRING_DATASOURCE_URL=jdbc:postgresql://localhost:5432/ucmsdb
SPRING_DATASOURCE_USERNAME=ucmsuser
SPRING_DATASOURCE_PASSWORD=ucmspassword

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRATION=86400000

# External APIs
ATTENDANCE_STUDENT_API_URL=http://external-api:8081
ATTENDANCE_FACULTY_API_URL=http://external-api:8082
FEE_API_URL=http://external-api:8083
```

#### Frontend Configuration
```env
VITE_API_URL=http://localhost:8080/api
VITE_APP_TITLE=UCMS - Unified College Management System
```

## 🧪 Testing

### Backend Testing
```bash
cd backend
./mvnw test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'DIRECTOR', 'PRINCIPAL', 'VP', 'HOD', 'FACULTY', 'STUDENT') NOT NULL,
    department VARCHAR(100),
    employee_id VARCHAR(20),
    student_id VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### KPI Table
```sql
CREATE TABLE kpis (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    academic_year VARCHAR(10) NOT NULL,
    semester VARCHAR(10) NOT NULL,
    teaching_hours INT NOT NULL DEFAULT 0,
    research_publications INT NOT NULL DEFAULT 0,
    mentoring_activities INT NOT NULL DEFAULT 0,
    admin_duties INT NOT NULL DEFAULT 0,
    lab_work_hours INT NOT NULL DEFAULT 0,
    fdp_workshops INT NOT NULL DEFAULT 0,
    total_score DOUBLE NOT NULL DEFAULT 0,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP NULL,
    review_comments TEXT,
    reviewed_by VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Access Control**: Granular permission management
- **Password Encryption**: BCrypt password hashing
- **CORS Configuration**: Cross-origin request handling
- **Input Validation**: Comprehensive data validation
- **SQL Injection Prevention**: Parameterized queries
- **XSS Protection**: Content Security Policy headers

## 📈 Performance Optimization

- **Database Indexing**: Optimized queries with proper indexes
- **Caching**: Redis integration for frequently accessed data
- **Lazy Loading**: Efficient data fetching strategies
- **Compression**: Gzip compression for API responses
- **CDN Ready**: Static asset optimization

## 🚀 Deployment

### Production Deployment
1. **Build the application**
   ```bash
   docker-compose -f docker-compose.prod.yml up --build
   ```

2. **Environment-specific configurations**
   - Update database connections
   - Configure SSL certificates
   - Set up monitoring and logging

### CI/CD Pipeline
- **GitHub Actions**: Automated testing and deployment
- **Docker Hub**: Container registry integration
- **AWS/Azure**: Cloud deployment options

## 📱 Mobile Responsiveness

The application is fully responsive and optimized for:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Mobile devices (iOS, Android)
- Tablets (iPad, Android tablets)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Contact the development team

## 🙏 Acknowledgments

- Spring Boot team for the excellent framework
- React community for the amazing ecosystem
- Tailwind CSS team for the utility-first CSS framework
- All contributors and testers

---

**Built with ❤️ for educational institutions**