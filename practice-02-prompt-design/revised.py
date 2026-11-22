def analyze_marks(marks, pass_mark=50):
    # Validate pass_mark
    if isinstance(pass_mark, bool) or not isinstance(pass_mark, (int, float)):
        raise ValueError("pass_mark must be a real number.")
    if not (0 <= pass_mark <= 100):
        raise ValueError("pass_mark must be between 0 and 100 inclusive.")

    # Validate marks collection
    if not isinstance(marks, list):
        raise ValueError("marks must be a list.")
    if len(marks) == 0:
        raise ValueError("marks list cannot be empty.")

    # Initialize calculation variables
    total = 0
    passes = 0
    highest = None
    lowest = None

    # Validate and process elements
    for m in marks:
        if isinstance(m, bool) or not isinstance(m, (int, float)):
            raise ValueError(f"Invalid mark '{m}': marks must be real numbers, not booleans or other types.")
        if not (0 <= m <= 100):
            raise ValueError(f"Invalid mark '{m}': must be between 0 and 100 inclusive.")

        if highest is None or m > highest:
            highest = m
        if lowest is None or m < lowest:
            lowest = m
            
        total += m
        if m >= pass_mark:
            passes += 1

    # Calculate final metrics
    count = len(marks)
    average = round(total / count, 2)
    pass_rate = round((passes / count) * 100, 2)

    return {
        "average": average,
        "highest": highest,
        "lowest": lowest,
        "pass_rate": pass_rate
    }

# ==========================================
# Tests
# ==========================================
if __name__ == "__main__":
    def run_test(description, *args, **kwargs):
        print(f"Test: {description}")
        try:
            result = analyze_marks(*args, **kwargs)
            print(f"Result: {result}\n")
        except ValueError as e:
            print(f"ValueError: {e}\n")

    # Valid Cases
    run_test("[40, 60, 80] pass_mark=50", [40, 60, 80], pass_mark=50)
    run_test("[100] (default pass_mark)", [100])
    run_test("[49.5, 50] pass_mark=50", [49.5, 50], pass_mark=50)
    run_test("[50] pass_mark=50", [50], pass_mark=50)

    # Invalid Cases (Expect ValueError)
    run_test("[True, False]", [True, False])
    run_test("Empty list []", [])
    run_test("[40, '60']", [40, "60"])
    run_test("[-1, 50, 101]", [-1, 50, 101])
    run_test("pass_mark='50'", [50, 60], pass_mark="50")