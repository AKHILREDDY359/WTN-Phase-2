# 09 - ReactJS Evaluation and Backend Integration

Complete **Student Management System** React frontend connected live to the Spring Boot REST API ([01-Spring-REST-API-Fundamentals](../../BACKEND-HANDS-ON-LAB-EXERCISES/01-Spring-REST-API-Fundamentals/)).

## Exercises Covered

- **Exercise 1**: Connected React to Spring Boot REST APIs using `fetch` with a Vite dev proxy (`/students` → `http://localhost:8080/students`, configurable via `VITE_API_TARGET`).
- **Exercise 2**: Implemented:
  - **Student Registration** (`POST /students`) with validation (`studentName` required, valid email, marks 0–100)
  - **Student List** (`GET /students`)
  - **Student Update** (`PUT /students/{id}`)
  - **Student Delete** (`DELETE /students/{id}`)
  - **Student Search** (live filter by `studentName` or `department`)
- **Exercise 3**: Loading banner (`Loading...`), success banner, and error alert banner.
- **Exercise 4**: Complete mini-project with live CRUD demonstration and 8 verified screenshots below.

## Run Locally

Start the Spring Boot backend first, then start the React app:

```bash
# Terminal 1 — Spring Boot backend (port 8080)
cd Hands-On-Lab-Exercises/BACKEND-HANDS-ON-LAB-EXERCISES/01-Spring-REST-API-Fundamentals
mvn spring-boot:run

# Terminal 2 — React frontend (port 5173)
cd Hands-On-Lab-Exercises/REACT-JS-HANDS-ON-LAB-EXERCISES/09-ReactJS-Evaluation-And-Backend-Integration
npm install
npm run dev
```

Open `http://localhost:5173`.

## API Integration Demonstration

| Step | Action | API Call | Result |
| --- | --- | --- | --- |
| 1 | Initial load | `GET /students` → `200 OK` | Loaded 2 seeded students (`101` Ananya Rao, `102` Vikram Nair) |
| 2 | Register Kiran Das | `POST /students` → `201 Created` | Added student (`IT`, marks `91.5`) with green success alert |
| 3 | Search `"Kiran"` | Client-side filter | Displayed `Student List (1)` — Kiran Das only |
| 4 | Edit / Update Kiran Das | `PUT /students/{id}` → `200 OK` | Updated department to `CSE` and marks to `95` |
| 5 | Validation checks | Client-side validation | Showed red error banners for empty name & invalid marks (`150`) |
| 6 | Empty search `"XYZ"` | Client-side filter | Displayed `Student List (0)` and `No matching students found.` |
| 7 | Delete student | `DELETE /students/{id}` → `200 OK` | Removed row and showed green delete confirmation banner |

## Screenshots (8 Verified Screens)

### 1. Student Registration (`POST /students` — 3 Students Live)
![Student registered successfully](./screenshots/01-student-registered.png)

### 2. Live Search Filter (`"Kiran"` → 1 Result)
![Search filter showing Kiran Das](./screenshots/02-search-filter.png)

### 3. Student Updated (`PUT /students/104` — Dept `CSE`, Marks `95`)
![Student updated confirmation](./screenshots/03-student-updated.png)

### 4. Edit Mode Form (Pre-filled with Student Details & Cancel Button)
![Edit mode form pre-filled](./screenshots/04-edit-mode-form.png)

### 5. Validation Error — Empty Student Name
![Validation error for empty student name](./screenshots/05-validation-error.png)

### 6. Validation Error — Marks Out of Range (`150`)
![Validation error for invalid marks](./screenshots/06-invalid-marks-error.png)

### 7. Empty Search State (`"XYZ"` — No Matching Students)
![No matching students found](./screenshots/07-no-search-results.png)

### 8. After Delete (`DELETE /students/103` — Restored to 2 Students)
![Student deleted confirmation](./screenshots/08-student-deleted.png)
