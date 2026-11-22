def analyze_marks(marks, pass_mark=50):
    if not isinstance(marks, list) or len(marks) == 0:
        raise ValueError("The marks list cannot be empty.")

    passed_count = 0

    for mark in marks:
        # Check if the mark is a number and not a boolean (bools are subclasses of int in Python)
        if not isinstance(mark, (int, float)) or isinstance(mark, bool):
            raise ValueError(f"Non-numeric value encountered: {mark}")
        
        # Check if the mark is within the valid 0-100 range
        if not (0 <= mark <= 100):
            raise ValueError(f"Mark out of range (must be 0-100): {mark}")
            
        if mark >= pass_mark:
            passed_count += 1

    total_marks = len(marks)
    average = round(sum(marks) / total_marks, 2)
    highest = max(marks)
    lowest = min(marks)
    pass_rate = round((passed_count / total_marks) * 100, 2)

    return {
        "average": average,
        "highest": highest,
        "lowest": lowest,
        "pass_rate": pass_rate
    }

# --- Tests ---
if __name__ == "__main__":
    def run_test(name, func_call, expect_error=False):
        print(f"Test: {name}")
        try:
            result = func_call()
            if expect_error:
                print(" -> FAILED (Expected ValueError but got a result)")
            else:
                print(f" -> SUCCESS: {result}")
        except ValueError as e:
            if expect_error:
                print(f" -> SUCCESS (Caught expected error: {e})")
            else:
                print(f" -> FAILED (Unexpected error: {e})")
        print("-" * 40)

    # 1. Example from prompt
    run_test("Original Example", lambda: analyze_marks([40, 60, 80], 50))
    
    # 2. One mark
    run_test("One Mark", lambda: analyze_marks([75]))
    
    # 3. Decimals
    run_test("Decimals", lambda: analyze_marks([45.5, 60.25, 89.9]))
    
    # 4. Custom pass_mark
    run_test("Custom pass_mark (70)", lambda: analyze_marks([40, 60, 80], 70))
    
    # 5. Empty list
    run_test("Empty List", lambda: analyze_marks([]), expect_error=True)
    
    # 6. Text value
    run_test("Text Value", lambda: analyze_marks([50, "A", 90]), expect_error=True)
    
    # 7. Marks below 0
    run_test("Below 0", lambda: analyze_marks([50, -5, 90]), expect_error=True)
    
    # 8. Marks above 100
    run_test("Above 100", lambda: analyze_marks([50, 105, 90]), expect_error=True)