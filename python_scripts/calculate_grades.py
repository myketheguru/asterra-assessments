
import pandas as pd
import numpy as np
import json

def calculate_final_grades():
    """
    This function reads student data and grades, calculates the final grade for each student,
    and saves the results to an Excel file, with each group in a separate sheet.
    """
    # Load the datasets
    try:
        with open('data-grades/Students.json', 'r') as f:
            data_string = f.read()
        students_data = json.loads(json.loads(data_string))
        students_df = pd.DataFrame(students_data)
        quiz1_df = pd.read_csv('data-grades/quiz_1_grades.csv')
        quiz2_df = pd.read_csv('data-grades/quiz_2_grades.csv')
        homework_exams_df = pd.read_csv('data-grades/Homework and exams.csv')
    except FileNotFoundError as e:
        print(f"Error loading data file: {e}. Make sure the 'data-grades' directory is in the correct path.")
        return

    # --- Data Cleaning and Preparation ---

    # Standardize column names for merging
    students_df.rename(columns={'ID': 'Student ID', 'NetID': 'SID'}, inplace=True)
    
    # Convert SID to lowercase for consistent merging
    students_df['SID'] = students_df['SID'].str.lower()
    quiz1_df['SID'] = quiz1_df['SID'].str.lower()
    quiz2_df['SID'] = quiz2_df['SID'].str.lower()
    homework_exams_df['SID'] = homework_exams_df['SID'].str.lower()

    # --- Grade Calculations ---

    # Calculate average quiz score
    quiz_grades = pd.merge(quiz1_df[['SID', 'Grade']], quiz2_df[['SID', 'Grade']], on='SID', suffixes=('_q1', '_q2'))
    quiz_grades['quiz_avg'] = quiz_grades[['Grade_q1', 'Grade_q2']].mean(axis=1)

    # Calculate average homework score
    homework_cols = ['Homework 1', 'Homework 2', 'Homework 3']
    homework_exams_df['homework_avg'] = homework_exams_df[homework_cols].mean(axis=1)

    # --- Merge DataFrames ---

    # Merge student data with homework/exam grades
    merged_df = pd.merge(students_df, homework_exams_df[['SID', 'homework_avg', 'Exam']], on='SID')

    # Merge with quiz grades
    merged_df = pd.merge(merged_df, quiz_grades[['SID', 'quiz_avg']], on='SID')

    # --- Final Grade Calculation ---
    # Formula: Homework (10%) + Quizzes (25%) + Final Exam (65%)
    merged_df['final_grade'] = (merged_df['homework_avg'] * 0.10) + \
                               (merged_df['quiz_avg'] * 0.25) + \
                               (merged_df['Exam'] * 0.65)

    # --- Output Generation ---

    # Prepare the final DataFrame
    final_output_df = merged_df[['Name', 'Student ID', 'Group', 'final_grade']].copy()
    final_output_df.rename(columns={'Name': 'student_name', 'Student ID': 'id_number'}, inplace=True)

    # Create an Excel writer
    with pd.ExcelWriter('final_grades.xlsx', engine='openpyxl') as writer:
        for group_num in sorted(final_output_df['Group'].unique()):
            # Filter by group and sort by grade
            group_df = final_output_df[final_output_df['Group'] == group_num].sort_values(by='final_grade', ascending=False)
            # Select and rename columns for the output sheet
            sheet_df = group_df[['student_name', 'id_number', 'final_grade']]
            # Write to a new sheet
            sheet_df.to_excel(writer, sheet_name=f'Group {group_num}', index=False)

    print("Successfully generated 'final_grades.xlsx' with student grades by group.")

if __name__ == '__main__':
    calculate_final_grades()
