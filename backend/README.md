# HRMS Backend

## Prerequisites
1.  **Java 17+**
2.  **Maven** (Apache Maven)
3.  **PostgreSQL** Database
    *   Port: `5432`
    *   Database Name: `hrms_db`
    *   Username: `postgres`
    *   Password: `password`

## Setup & Run
1.  Navigate to the `backend` folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    mvn clean install
    ```
3.  Run the application:
    ```bash
    mvn spring-boot:run
    ```

The API will be available at `http://localhost:8080`.
