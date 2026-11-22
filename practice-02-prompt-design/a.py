def analyze_student_marks(marks_dict):
    """
    Analyzes student marks to calculate key statistics.
    
    Args:
        marks_dict (dict): A dictionary where keys are student names (str)
                           and values are their numerical marks (int/float).
                           
    Returns:
        dict: A dictionary containing the analysis results.
    """
    if not marks_dict:
        return {"Error": "No marks provided for analysis."}

    # Extract just the numerical marks for calculations
    marks = list(marks_dict.values())
    total_students = len(marks)

    # Calculate basic statistics
    average_mark = sum(marks) / total_students
    highest_mark = max(marks)
    lowest_mark = min(marks)

    # Identify who got the highest and lowest marks
    top_students = [name for name, mark in marks_dict.items() if mark == highest_mark]
    bottom_students = [name for name, mark in marks_dict.items() if mark == lowest_mark]

    # Calculate pass/fail metrics (assuming 50 is the passing grade)
    passing_grade = 50
    passed = [name for name, mark in marks_dict.items() if mark >= passing_grade]
    failed = [name for name, mark in marks_dict.items() if mark < passing_grade]
    pass_rate = (len(passed) / total_students) * 100

    # Compile the results into a dictionary
    return {
        "Total Students": total_students,
        "Class Average": round(average_mark, 2),
        "Highest Mark": highest_mark,
        "Top Student(s)": top_students,
        "Lowest Mark": lowest_mark,
        "Needs Improvement": bottom_students,
        "Students Passed": len(passed),
        "Students Failed": len(failed),
        "Pass Rate (%)": round(pass_rate, 2)
    }

# --- Example usage ---
if __name__ == "__main__":
    # Sample data mapping student names to their marks
    sample_data = {
        "Alice": 88,
        "Bob": 42,
        "Charlie": 95,
        "Diana": 78,
        "Evan": 95,
        "Fiona": 61,
        "George": 48
    }

    # Run the function
    results = analyze_student_marks(sample_data)

    # Print the analysis beautifully
    print("--- Class Performance Analysis ---")
    for metric, value in results.items():
        if isinstance(value, list):
            value = ", ".join(value)
        print(f"{metric}: {value}")