# Python Scripts for ASTERRA Assignment

This directory contains the Python scripts for Part 2 of the assignment.

## Scripts

*   `calculate_grades.py`: This script reads student data and grades, calculates the final grade for each student, and saves the results to an Excel file (`final_grades.xlsx`) in the project's root directory.
*   `raster_manipulation.py`: This script creates a 1000x10000 array with random numbers, performs logarithmic calculations on it, and saves the resulting array as an image (`raster_image.png`) in the project's root directory.

## Setup and Usage

To run these scripts, you will need Python 3 and `pip` installed.

1.  **Navigate to this directory**:
    ```bash
    cd python_scripts
    ```

2.  **Create a virtual environment**:
    It is recommended to create a virtual environment to manage the dependencies for these scripts.
    ```bash
    python -m venv venv
    ```

3.  **Activate the virtual environment**:
    *   On Windows:
        ```bash
        .\venv\Scripts\activate
        ```
    *   On macOS and Linux:
        ```bash
        source venv/bin/activate
        ```

4.  **Install the required packages**:
    ```bash
    pip install -r requirements.txt
    ```

5.  **Run the scripts**:
    Navigate back to the root directory of the project to run the scripts, as they expect the `data-grades` directory to be at that level.
    ```bash
    cd ..
    python python_scripts/calculate_grades.py
    python python_scripts/raster_manipulation.py
    ```

    The output files (`final_grades.xlsx` and `raster_image.png`) will be generated in the root directory.
