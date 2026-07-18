# Employee Management System

##Project Overview

Employee Management System is a Full Stack Web Application developed using Spring Boot, React JS and PostgreSQL.

The system allows Admin to manage employees, assign tasks and monitor progress while Employees can view assigned tasks, update task status and communicate with Admin.



##  Features

### Admin

- Admin Login
- Add Employee
- View Employees
- Update Employee
- Delete Employee
- Assign Tasks
- View All Tasks
- Task Summary Dashboard
- Contact Message Management
- Reply to Employee Messages

### Employee

- Employee Login
- Dashboard
- View Assigned Tasks
- Update Task Status
- Contact Admin
- View Admin Reply

---

## Technologies Used

### Frontend

- React JS
- React Router
- Axios
- Bootstrap

### Backend

- Spring Boot
- Spring Web
- Spring JDBC
- JWT Authentication

### Database

- PostgreSQL

---

## Project Structure

```
Employee_Management_System
│
├── Employee_Management_Sys      (Spring Boot Backend)
│
├── Employee_Sys_Front           (React Frontend)
│
└── SQL
      └── employee_management.sql
```

---

## Installation

### 1 Clone Repository

```bash
git clone https://github.com/SaurabhKokare5656/Employee-Management-System-Project.git
```

---

### 2 Backend

Open Spring Boot project in STS

Configure PostgreSQL in

application.properties

```
spring.datasource.url=jdbc:postgresql://localhost:5432/Emp_Mgt_Sys
spring.datasource.username=postgres
spring.datasource.password=your_password
```

Run

```
EmployeeManagementApplication.java
```

---

### 3 Database

Create Database

```
Emp_Mgt_Sys
```

Run

```
SQL/employee_management.sql
```

---

### 4 Frontend

```
cd Employee_Sys_Front
npm install
npm run dev
```

---

## Default URLs

Frontend

```
http://localhost:5173
```

Backend

```
http://localhost:8080
```

---

## Sample Login

### Admin

Email

```
admin@gmail.com
```

Password

```
admin123
```

---

### Employee

Email

```
employee@gmail.com
```

Password

```
employee123
```

(Change according to your database.)


---

## Author

Saurabh Kokare

