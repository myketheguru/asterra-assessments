
# ASTERRA Full Stack Technical Assignment

This repository contains the solution for the ASTERRA Full Stack Technical Assignment. It includes a web application (Node.js backend and React frontend) and two Python scripts for data manipulation.

## Project Structure

```
.
├── data-grades/            # Data files for the Python assignment
├── python_scripts/
│   ├── calculate_grades.py # Python script for Part 2, Section A
│   └── raster_manipulation.py # Python script for Part 2, Section B
├── web_app/
│   ├── backend/            # Node.js/Express backend
│   └── frontend/           # React/Vite frontend
├── deployment_guide.md     # Instructions for deploying the web app to AWS
├── final_grades.xlsx       # Output of the grade calculation script
├── plan.md                 # Implementation plan
├── raster_image.png        # Output of the raster manipulation script
└── README.md               # This file
```

## Part 1: Web Application

The web application allows users to be created and their hobbies to be recorded.

### Running Locally

To run the web application locally, you will need:
*   [Node.js and npm](https://nodejs.org/en/)
*   [Docker](https://www.docker.com/) (for running a local PostgreSQL database)

**1. Start the Database**

A `docker-compose.yml` file is not provided as per the instructions to focus on AWS deployment. However, you can start a local PostgreSQL database using Docker with the following command:

```bash
docker run --name task-postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
```

This will start a PostgreSQL container with the password `postgres`.

**2. Setup the Database**

*   Connect to the local PostgreSQL database using a SQL client (e.g., DBeaver, `psql`).
*   Create a new database named `taskdb`.
*   Connect to the `taskdb` database and run the SQL script from `web_app/backend/db.sql` to create the schema and tables.

**3. Run the Backend**

```bash
cd web_app/backend
npm install
# Make sure your database credentials in index.js match your local setup
npm start
```

The backend server will start on `http://localhost:3001`.

**4. Run the Frontend**

```bash
cd web_app/frontend
npm install
npm run dev
```

The frontend development server will start on `http://localhost:5173` (or another port if 5173 is busy).

## Part 2: Python Scripts

The Python scripts are located in the `python_scripts` directory.

### Running the Scripts

1.  **Create a virtual environment**:
    ```bash
    python -m venv venv
    ```

2.  **Activate the virtual environment**:
    *   Windows: `venv\Scripts\activate`
    *   macOS/Linux: `source venv/bin/activate`

3.  **Install dependencies**:
    ```bash
    pip install -r data-grades/requirement.txt
    pip install openpyxl matplotlib
    ```

4.  **Run the scripts**:
    ```bash
    python python_scripts/calculate_grades.py
    python python_scripts/raster_manipulation.py
    ```

    The output files (`final_grades.xlsx` and `raster_image.png`) will be generated in the root directory.
