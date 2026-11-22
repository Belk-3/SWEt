def analyze_marks(marks, pass_mark=50):
    if not marks:
        raise ValueError("The marks list cannot be empty.")
        
    passed_count = 0
    total = 0
    # Initialize bounds outside the valid 0-100 range so they are updated on the first iteration
    highest = -1
    lowest = 101
    
    for m in marks:
        # Strict type checking to ensure numeric values and exclude booleans
        if type(m) not in (int, float):
            raise ValueError(f"Invalid mark '{m}': must be a numeric type (int or float).")
        
        if m < 0 or m > 100:
            raise ValueError(f"Invalid mark '{m}': must be between 0 and 100.")
            
        total += m
        
        if m > highest:
            highest = m
        if m < lowest:
            lowest = m
            
        if m >= pass_mark:
            passed_count += 1
            
    n = len(marks)
    return {
        'average': total / n,
        'highest': highest,
        'lowest': lowest,
        'pass_rate': (passed_count / n) * 100  # Returns a percentage
    }

# Example usage:
# print(analyze_marks([45.5, 80, 95, 20]))
# Output: {'average': 60.125, 'highest': 95, 'lowest': 20, 'pass_rate': 50.0}