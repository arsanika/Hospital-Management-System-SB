# **CarePoint – Hospital Management System**

**CarePoint** is a web-based Hospital Management System developed using Java, Spring Boot and TiDB Cloud (MySQL compatible). It provides a simple interface to manage patient information, maintain hospital records, monitor doctor-wise patient statistics and generate patient reports.

The application supports CRUD operations (Create, Read, Update and Delete) along with patient registration, record management, report filtering and doctor-wise statistics.

---

## **Screenshots**

### **1. Dashboard**

Displays the hospital management dashboard and provides navigation to different modules of the application.
![Dashboard](screenshots/dashboard.png)
### **2. Patient Registration**

Allows administrators to register new patients by entering patient name, age, gender, admission date, admission time, disease and assigned doctor.

![Patient Registration](screenshots/registration.png)

### **3. Patient Records**

Displays registered patient information, including patient ID, name, age, gender, admission details, ailment and assigned doctor.

### **4. Update Patient**

Allows administrators to search for an existing patient using their Patient ID and update their information.

### **5. Delete Patient**

Allows administrators to remove patient records using their Patient ID with a confirmation message.

![Patient Record](screenshots/Record.png)

### **6. Patient Reports**

Provides options to filter patient records based on admission date, disease and assigned doctor.

![Patient Reports](screenshots/report.png)

### **7. Doctor Count**

Displays doctor-wise patient statistics and the number of patients assigned to each doctor.

![Doctor Count](screenshots/count.png)
---

## **Features**

- **Dashboard:** Provides a centralized interface to access different hospital management modules.
- **Patient Registration:** Register new patients with their personal and medical information.
- **Automatic Patient ID:** Generates unique patient IDs for registered patients.
- **Gender Selection:** Allows users to select gender using radio buttons.
- **Admission Details:** Records patient admission date and time.
- **Disease Selection:** Provides predefined disease options and an option to enter other diseases.
- **Doctor Assignment:** Assign doctors to registered patients.
- **View Patient Records:** Retrieve and display registered patient information.
- **Update Patient:** Modify existing patient details using Patient ID.
- **Delete Patient:** Remove patient records from the database.
- **Patient Reports:** Filter patient records based on admission date, disease and doctor.
- **Doctor Count:** Displays the number of patients assigned to each doctor.
- **Input Validation:** Validates patient information before saving.
- **Database Integration:** Stores and retrieves patient information using TiDB Cloud.

---

## **Technologies Used**

| **Technology** | **Purpose** |
|---|---|
| Java 25 | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| Hibernate | Object-relational mapping |
| TiDB Cloud | Cloud database (MySQL compatible) |
| HTML5 | Frontend structure |
| CSS3 | Frontend styling |
| JavaScript | Frontend functionality |
| Bootstrap 5 | Responsive UI components |
| Maven | Project build and dependency management |
| Git & GitHub | Version control |
| Vercel | Frontend deployment |

---

## **Project Architecture**

The application follows a layered architecture.

| **Layer** | **Responsibility** |
|---|---|
| Controller | Handles HTTP requests and API endpoints |
| Service | Contains business logic |
| Entity | Represents database tables |
| Repository / JPA | Performs database operations |
| Frontend | Provides the user interface |
| Database | Stores patient information |

### **Application Flow**

```text
       User Interface
              |
              v
    Spring Boot Controller
              |
              v
        Service Layer
              |
              v
    Spring Data JPA / Hibernate
              |
              v
         TiDB Cloud
      (MySQL Compatible)
```

---

## **Database Design**

**Database Name:** `hospital_db`

**Table Name:** `Patients`

| **Column** | **Data Type** | **Description** |
|---|---|---|
| patient_id | INT | Primary key, auto-increment |
| patient_name | VARCHAR(100) | Name of the patient |
| age | INT | Patient age |
| gender | VARCHAR(10) | Patient gender |
| admission_date | DATE | Patient admission date |
| admission_time | TIME | Patient admission time |
| ailment | VARCHAR(255) | Disease or medical condition |
| assigned_doctor | VARCHAR(100) | Name of the assigned doctor |

### **Create Database**

```sql
CREATE DATABASE hospital_db;
```

### **Create Patients Table**

```sql
USE hospital_db;

CREATE TABLE IF NOT EXISTS Patients (
    patient_id INT NOT NULL AUTO_INCREMENT,
    patient_name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(10) NOT NULL,
    admission_date DATE NOT NULL,
    admission_time TIME NULL,
    ailment VARCHAR(255) NOT NULL,
    assigned_doctor VARCHAR(100) NOT NULL,
    PRIMARY KEY (patient_id)
);
```

---

## **REST API Endpoints**

**Base URL:** `/api/v1/patients`

| **HTTP Method** | **Endpoint** | **Description** |
|---|---|---|
| GET | `/` | Retrieve all patients |
| GET | `/next-id` | Retrieve the next available Patient ID |
| GET | `/{id}` | Retrieve a patient by ID |
| POST | `/` | Register a new patient |
| PUT | `/{id}` | Update an existing patient |
| DELETE | `/{id}` | Delete a patient record |

Additional application functionality supports patient reports and doctor-wise patient statistics.

---

## **How to Run the Project Locally**

### **Prerequisites**

Make sure the following software is installed:

- Java Development Kit (JDK)
- Visual Studio Code or Eclipse IDE
- Git
- Maven (or the included Maven Wrapper)
- MySQL-compatible database / TiDB Cloud

### **Step 1: Clone the Repository**

```bash
git clone https://github.com/arsanika/Hospital-Management-System-SB.git
```

### **Step 2: Open the Project**

```bash
cd Hospital-Management-System-SB
```

### **Step 3: Configure the Database**

The project uses the `hospital_db` database hosted on TiDB Cloud.

Make sure the database and `Patients` table are created before running the application.

### **Step 4: Configure Database Credentials**

Open:

`src/main/resources/application.properties`

Configure the database connection:

```properties
spring.application.name=hospital-management

spring.datasource.url=jdbc:mysql://YOUR_DATABASE_HOST:4000/hospital_db?sslMode=VERIFY_IDENTITY

spring.datasource.username=YOUR_DATABASE_USERNAME

spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update

spring.jpa.show-sql=true

spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

server.port=${PORT:8080}
```

Set your database password in Windows PowerShell:

```powershell
$env:DB_PASSWORD="YOUR_DATABASE_PASSWORD"
```

Replace `YOUR_DATABASE_PASSWORD` with your actual database password.

**Note:** Do not share or upload your database password to GitHub.

### **Step 5: Build and Run the Application**

For Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

### **Step 6: Access the Application**

Open your browser and visit:

```text
http://localhost:8080/
```

The CarePoint Hospital Management System will be displayed.

---

## **Future Enhancements**

- Admin login and authentication.
- Doctor management module.
- Appointment scheduling.
- Medicine and prescription management.
- Patient billing system.
- Patient discharge management.
- Export patient reports in PDF format.
- Advanced hospital analytics and visualizations.
- Role-based access control.

---

## **Author**

**Sanika A R**

4AL24CS177

Computer Science and Engineering

Alva's Institute of Engineering and Technology, Moodbidri

GitHub: [arsanika](https://github.com/arsanika)

**Project Repository:** [Hospital Management System](https://github.com/arsanika/Hospital-Management-System-SB)

---

## **Live Demo**

**CarePoint Website:** [Open Application](https://hospital-management-system-sb-stati.vercel.app/)

 [https://hospital-management-system-sb-stati.vercel.app/]


---

*CarePoint – Care with Confidence. Simplifying Hospital Management.*