# Phase 1 Exercises: Python Foundations

Complete these exercises after studying each topic. Try to solve them yourself first, then expand the solution to verify your answer.

**Navigation:** [Back to Phase 1](../../phase-1-foundations.md)

---

# Week 1 Exercises

## Exercise 1.1: Variable Naming

Create variables following Python naming conventions.

**Task:** Create the following variables with appropriate names:
1. A user's first name (string)
2. A constant for maximum retry attempts (integer)
3. A boolean indicating if debug mode is enabled
4. A counter for number of pods
5. A floating point value for CPU limit

```python
# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
# 1. User's first name (snake_case for regular variables)
first_name = "John"

# 2. Maximum retry attempts (UPPER_CASE for constants)
MAX_RETRY_ATTEMPTS = 3

# 3. Debug mode boolean (snake_case, starts with is_ for booleans)
is_debug_enabled = True

# 4. Pod counter (snake_case)
pod_count = 5

# 5. CPU limit (snake_case, descriptive name)
cpu_limit = 0.5

# Verification
print(f"Name: {first_name}")
print(f"Max retries: {MAX_RETRY_ATTEMPTS}")
print(f"Debug enabled: {is_debug_enabled}")
print(f"Pod count: {pod_count}")
print(f"CPU limit: {cpu_limit}")
```

</details>

---

## Exercise 1.2: Type Checking

**Task:** For each value, predict the type, then verify using `type()` and `isinstance()`.

```python
values = [
    42,
    3.14,
    "kubernetes",
    True,
    None,
    [1, 2, 3],
    {"name": "nginx"},
]

# For each value, print:
# 1. The value
# 2. Its type
# 3. Whether it's a numeric type (int or float)

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
values = [
    42,
    3.14,
    "kubernetes",
    True,
    None,
    [1, 2, 3],
    {"name": "nginx"},
]

for value in values:
    value_type = type(value).__name__
    is_numeric = isinstance(value, (int, float)) and not isinstance(value, bool)
    
    print(f"Value: {repr(value):<20} | Type: {value_type:<10} | Numeric: {is_numeric}")

# Output:
# Value: 42                   | Type: int        | Numeric: True
# Value: 3.14                 | Type: float      | Numeric: True
# Value: 'kubernetes'         | Type: str        | Numeric: False
# Value: True                 | Type: bool       | Numeric: False
# Value: None                 | Type: NoneType   | Numeric: False
# Value: [1, 2, 3]            | Type: list       | Numeric: False
# Value: {'name': 'nginx'}    | Type: dict       | Numeric: False

# Note: We exclude bool from numeric because bool is a subclass of int in Python
# isinstance(True, int) returns True, which can be confusing
```

</details>

---

## Exercise 1.3: Type Conversion

**Task:** Convert between types safely.

```python
# Convert these values and handle errors:

# 1. Convert string "8080" to integer
port_str = "8080"

# 2. Convert integer 42 to string
count = 42

# 3. Convert string "3.14" to float
pi_str = "3.14"

# 4. Convert float 9.7 to integer
temperature = 9.7

# 5. Safely convert "not_a_number" to integer (should not crash!)
invalid = "not_a_number"

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
# 1. Convert string "8080" to integer
port_str = "8080"
port_int = int(port_str)
print(f"Port as int: {port_int}, type: {type(port_int).__name__}")

# 2. Convert integer 42 to string
count = 42
count_str = str(count)
print(f"Count as str: '{count_str}', type: {type(count_str).__name__}")

# 3. Convert string "3.14" to float
pi_str = "3.14"
pi_float = float(pi_str)
print(f"Pi as float: {pi_float}, type: {type(pi_float).__name__}")

# 4. Convert float 9.7 to integer (truncates, doesn't round!)
temperature = 9.7
temp_int = int(temperature)
print(f"Temperature as int: {temp_int} (truncated from {temperature})")

# To round properly:
import math
print(f"Rounded: {round(temperature)}")       # 10
print(f"Floor: {math.floor(temperature)}")    # 9
print(f"Ceil: {math.ceil(temperature)}")      # 10

# 5. Safe conversion with error handling
invalid = "not_a_number"
try:
    result = int(invalid)
except ValueError as e:
    print(f"Cannot convert '{invalid}' to int: {e}")
    result = 0  # Default value

print(f"Result: {result}")

# Alternative: Create a safe conversion function
def safe_int(value, default=0):
    """Safely convert to int, return default if fails."""
    try:
        return int(value)
    except (ValueError, TypeError):
        return default

print(f"Safe conversion: {safe_int('123')}")      # 123
print(f"Safe conversion: {safe_int('invalid')}")  # 0
print(f"Safe conversion: {safe_int(None, -1)}")   # -1
```

</details>

---

## Exercise 1.4: Operators

**Task:** Practice with different operators.

```python
# Given these values:
a = 17
b = 5
name = "nginx"
is_production = True
replicas = 3

# Calculate/determine:
# 1. Integer division of a by b
# 2. Remainder of a divided by b
# 3. a to the power of 2
# 4. Is replicas between 1 and 10 (inclusive)?
# 5. Is name in the list ["nginx", "istio"]?
# 6. Is is_production True AND replicas > 1?
# 7. Is replicas equal to 3 AND NOT (a > 20)?

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
a = 17
b = 5
name = "nginx"
is_production = True
replicas = 3

# 1. Integer division of a by b
int_division = a // b
print(f"17 // 5 = {int_division}")  # 3

# 2. Remainder of a divided by b
remainder = a % b
print(f"17 % 5 = {remainder}")  # 2

# 3. a to the power of 2
power = a ** 2
print(f"17 ** 2 = {power}")  # 289

# 4. Is replicas between 1 and 10 (inclusive)?
in_range = 1 <= replicas <= 10
print(f"Is {replicas} between 1 and 10? {in_range}")  # True

# 5. Is name in the list ["nginx", "istio"]?
in_list = name in ["nginx", "istio"]
print(f"Is '{name}' in list? {in_list}")  # True

# 6. Is is_production True AND replicas > 1?
condition_6 = is_production and replicas > 1
print(f"Production and replicas > 1? {condition_6}")  # True

# 7. Is replicas equal to 3 AND NOT (a > 20)?
condition_7 = replicas == 3 and not (a > 20)
print(f"Replicas is 3 and a <= 20? {condition_7}")  # True

# Bonus: Demonstrate short-circuit evaluation
def expensive_check():
    print("Running expensive check!")
    return True

# This won't print "Running expensive check!" because first condition is False
result = False and expensive_check()
print(f"Short-circuit result: {result}")
```

</details>

---

## Exercise 1.5: String Operations

**Task:** Manipulate strings using various methods.

```python
# Given this string:
resource_name = "  My-Kubernetes-Pod_v2.0  "

# Perform these operations:
# 1. Remove leading/trailing whitespace
# 2. Convert to lowercase
# 3. Replace hyphens with underscores
# 4. Check if it starts with "my" (case-insensitive)
# 5. Split by underscore
# 6. Check if "pod" is in the name (case-insensitive)
# 7. Get the version number (after the 'v')

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
resource_name = "  My-Kubernetes-Pod_v2.0  "
print(f"Original: '{resource_name}'")

# 1. Remove leading/trailing whitespace
stripped = resource_name.strip()
print(f"1. Stripped: '{stripped}'")
# 'My-Kubernetes-Pod_v2.0'

# 2. Convert to lowercase
lowered = stripped.lower()
print(f"2. Lowercase: '{lowered}'")
# 'my-kubernetes-pod_v2.0'

# 3. Replace hyphens with underscores
replaced = lowered.replace("-", "_")
print(f"3. Replaced: '{replaced}'")
# 'my_kubernetes_pod_v2.0'

# 4. Check if it starts with "my" (case-insensitive)
starts_with_my = lowered.startswith("my")
print(f"4. Starts with 'my': {starts_with_my}")
# True

# 5. Split by underscore
parts = replaced.split("_")
print(f"5. Split parts: {parts}")
# ['my', 'kubernetes', 'pod', 'v2.0']

# 6. Check if "pod" is in the name (case-insensitive)
contains_pod = "pod" in lowered
print(f"6. Contains 'pod': {contains_pod}")
# True

# 7. Get the version number (after the 'v')
# Method 1: Using split
version = replaced.split("v")[-1]
print(f"7a. Version (split): {version}")
# '2.0'

# Method 2: Using find
v_index = lowered.find("v")
if v_index != -1:
    version = lowered[v_index + 1:]
    print(f"7b. Version (find): {version}")
# '2.0'

# Bonus: Chain operations
result = resource_name.strip().lower().replace("-", "_")
print(f"Chained result: '{result}'")
```

</details>

---

## Exercise 1.6: String Formatting

**Task:** Format strings using different methods.

```python
# Given these values:
component = "nginx"
version = "1.25.0"
namespace = "production"
replicas = 3
cpu_percent = 0.756

# Create these formatted strings using 3 different methods:
# "Deploying nginx v1.25.0 to namespace 'production'"
# "Replicas: 003" (padded to 3 digits)
# "CPU Usage: 75.6%"

# Write your code here:

# Method 1: f-strings


# Method 2: .format()


# Method 3: % operator


```

<details>
<summary>✅ Click to see solution</summary>

```python
component = "nginx"
version = "1.25.0"
namespace = "production"
replicas = 3
cpu_percent = 0.756

# === Method 1: f-strings (Recommended) ===
print("=== f-strings ===")
msg1 = f"Deploying {component} v{version} to namespace '{namespace}'"
print(msg1)

msg2 = f"Replicas: {replicas:03d}"  # Pad with zeros to 3 digits
print(msg2)

msg3 = f"CPU Usage: {cpu_percent:.1%}"  # Format as percentage with 1 decimal
print(msg3)

# === Method 2: .format() ===
print("\n=== .format() ===")
msg1 = "Deploying {} v{} to namespace '{}'".format(component, version, namespace)
print(msg1)

msg2 = "Replicas: {:03d}".format(replicas)
print(msg2)

msg3 = "CPU Usage: {:.1%}".format(cpu_percent)
print(msg3)

# === Method 3: % operator (Old style) ===
print("\n=== % operator ===")
msg1 = "Deploying %s v%s to namespace '%s'" % (component, version, namespace)
print(msg1)

msg2 = "Replicas: %03d" % replicas
print(msg2)

msg3 = "CPU Usage: %.1f%%" % (cpu_percent * 100)  # Note: %% for literal %
print(msg3)

# Output:
# === f-strings ===
# Deploying nginx v1.25.0 to namespace 'production'
# Replicas: 003
# CPU Usage: 75.6%

# Bonus: Advanced f-string formatting
print("\n=== Bonus: Advanced f-strings ===")

# Alignment
for item in ["nginx", "istio", "prometheus"]:
    print(f"| {item:<12} | installed |")  # Left align
# | nginx        | installed |
# | istio        | installed |
# | prometheus   | installed |

# Debug mode (Python 3.8+)
x = 42
y = "test"
print(f"{x=}, {y=}")  # x=42, y='test'

# Expressions
print(f"Double replicas: {replicas * 2}")  # 6
print(f"Uppercase: {component.upper()}")   # NGINX
```

</details>

---

# Week 2 Exercises

## Exercise 2.1: List Operations

**Task:** Work with lists.

```python
# Given this list:
components = ["nginx", "istio", "prometheus", "grafana"]

# Perform these operations:
# 1. Add "argocd" to the end
# 2. Insert "keycloak" at index 2
# 3. Remove "prometheus"
# 4. Get the last 3 items
# 5. Reverse the list
# 6. Sort alphabetically
# 7. Create a new list with only components that have more than 5 characters

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
components = ["nginx", "istio", "prometheus", "grafana"]
print(f"Original: {components}")

# 1. Add "argocd" to the end
components.append("argocd")
print(f"1. After append: {components}")
# ['nginx', 'istio', 'prometheus', 'grafana', 'argocd']

# 2. Insert "keycloak" at index 2
components.insert(2, "keycloak")
print(f"2. After insert: {components}")
# ['nginx', 'istio', 'keycloak', 'prometheus', 'grafana', 'argocd']

# 3. Remove "prometheus"
components.remove("prometheus")
print(f"3. After remove: {components}")
# ['nginx', 'istio', 'keycloak', 'grafana', 'argocd']

# 4. Get the last 3 items
last_three = components[-3:]
print(f"4. Last 3: {last_three}")
# ['keycloak', 'grafana', 'argocd']

# 5. Reverse the list
components.reverse()
print(f"5. Reversed: {components}")
# ['argocd', 'grafana', 'keycloak', 'istio', 'nginx']

# 6. Sort alphabetically
components.sort()
print(f"6. Sorted: {components}")
# ['argocd', 'grafana', 'istio', 'keycloak', 'nginx']

# 7. Create a new list with only components that have more than 5 characters
long_names = [c for c in components if len(c) > 5]
print(f"7. Long names (>5 chars): {long_names}")
# ['argocd', 'grafana', 'keycloak']

# Alternative without list comprehension:
long_names_alt = []
for c in components:
    if len(c) > 5:
        long_names_alt.append(c)
print(f"7. (alternative): {long_names_alt}")
```

</details>

---

## Exercise 2.2: Tuples

**Task:** Work with tuples.

```python
# 1. Create a tuple of coordinates (x=10, y=20, z=30)
# 2. Unpack the tuple into three variables
# 3. Create a single-element tuple containing the number 42
# 4. Use a tuple as a dictionary key to store location data
# 5. Return multiple values from a function using a tuple

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
# 1. Create a tuple of coordinates (x=10, y=20, z=30)
coordinates = (10, 20, 30)
print(f"1. Coordinates: {coordinates}")

# 2. Unpack the tuple into three variables
x, y, z = coordinates
print(f"2. Unpacked: x={x}, y={y}, z={z}")

# Extended unpacking
first, *rest = coordinates
print(f"   Extended: first={first}, rest={rest}")

# 3. Create a single-element tuple containing the number 42
single = (42,)  # Note: comma is required!
not_a_tuple = (42)  # This is just an integer with parentheses
print(f"3. Single tuple: {single}, type: {type(single)}")
print(f"   Not a tuple: {not_a_tuple}, type: {type(not_a_tuple)}")

# 4. Use a tuple as a dictionary key to store location data
locations = {
    (0, 0): "origin",
    (10, 20): "point A",
    (30, 40): "point B",
}
print(f"4. Location at (10, 20): {locations[(10, 20)]}")

# Access using coordinates tuple
print(f"   Location at coordinates: {locations[coordinates[:2]]}")

# 5. Return multiple values from a function using a tuple
def get_min_max_avg(numbers):
    """Return min, max, and average of numbers."""
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

data = [5, 2, 8, 1, 9, 3, 7]
minimum, maximum, average = get_min_max_avg(data)
print(f"5. Min: {minimum}, Max: {maximum}, Avg: {average:.2f}")

# Or capture as tuple
result = get_min_max_avg(data)
print(f"   As tuple: {result}")
```

</details>

---

## Exercise 2.3: Dictionary Operations

**Task:** Work with dictionaries.

```python
# Given this component configuration:
component = {
    "name": "nginx",
    "version": "1.25.0",
    "namespace": "web"
}

# Perform these operations:
# 1. Add a new key "replicas" with value 3
# 2. Get "timeout" with a default of 300 if not exists
# 3. Update with {"enabled": True, "version": "1.26.0"}
# 4. Loop through and print "key: value" for each item
# 5. Create a list of all keys
# 6. Check if "namespace" exists in the dict
# 7. Remove "enabled" and capture its value
# 8. Create a nested config and access deep values safely

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
component = {
    "name": "nginx",
    "version": "1.25.0",
    "namespace": "web"
}
print(f"Original: {component}")

# 1. Add a new key "replicas" with value 3
component["replicas"] = 3
print(f"1. After adding replicas: {component}")

# 2. Get "timeout" with a default of 300 if not exists
timeout = component.get("timeout", 300)
print(f"2. Timeout (with default): {timeout}")
# Note: This doesn't add "timeout" to the dict

# Using setdefault (adds to dict if missing)
timeout = component.setdefault("timeout", 300)
print(f"   After setdefault: {component}")

# 3. Update with {"enabled": True, "version": "1.26.0"}
component.update({"enabled": True, "version": "1.26.0"})
print(f"3. After update: {component}")
# Note: version was overwritten from "1.25.0" to "1.26.0"

# 4. Loop through and print "key: value" for each item
print("4. All items:")
for key, value in component.items():
    print(f"   {key}: {value}")

# 5. Create a list of all keys
keys = list(component.keys())
print(f"5. Keys: {keys}")

# 6. Check if "namespace" exists in the dict
has_namespace = "namespace" in component
print(f"6. Has 'namespace': {has_namespace}")

# 7. Remove "enabled" and capture its value
enabled_value = component.pop("enabled")
print(f"7. Removed 'enabled': {enabled_value}")
print(f"   After removal: {component}")

# Safe removal (no error if missing)
missing = component.pop("nonexistent", None)
print(f"   Safe removal of missing key: {missing}")

# 8. Create a nested config and access deep values safely
nested_config = {
    "prod": {
        "region": "eu-central-1",
        "clusters": {
            "main": {"nodes": 5, "version": "1.28"},
            "backup": {"nodes": 2, "version": "1.27"}
        }
    }
}

# Direct access (can raise KeyError)
prod_region = nested_config["prod"]["region"]
print(f"8. Prod region: {prod_region}")

# Safe nested access function
def get_nested(data, *keys, default=None):
    """Safely get nested dict value."""
    for key in keys:
        if isinstance(data, dict):
            data = data.get(key, default)
        else:
            return default
        if data is default:
            return default
    return data

print(f"   Main nodes: {get_nested(nested_config, 'prod', 'clusters', 'main', 'nodes')}")
print(f"   Missing: {get_nested(nested_config, 'dev', 'region', default='not found')}")
```

</details>

---

## Exercise 2.4: Sets

**Task:** Work with sets.

```python
# Given these component lists:
team_a_components = ["nginx", "istio", "prometheus", "grafana"]
team_b_components = ["istio", "prometheus", "loki", "tempo"]

# Using sets:
# 1. Find components used by both teams
# 2. Find all unique components across both teams
# 3. Find components only used by team A
# 4. Find components used by only one team (not both)
# 5. Remove duplicates from a list while preserving order

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
team_a_components = ["nginx", "istio", "prometheus", "grafana"]
team_b_components = ["istio", "prometheus", "loki", "tempo"]

# Convert to sets
set_a = set(team_a_components)
set_b = set(team_b_components)

print(f"Team A: {set_a}")
print(f"Team B: {set_b}")

# 1. Find components used by both teams (intersection)
both = set_a & set_b  # or set_a.intersection(set_b)
print(f"1. Used by both: {both}")
# {'istio', 'prometheus'}

# 2. Find all unique components across both teams (union)
all_components = set_a | set_b  # or set_a.union(set_b)
print(f"2. All unique: {all_components}")
# {'nginx', 'istio', 'prometheus', 'grafana', 'loki', 'tempo'}

# 3. Find components only used by team A (difference)
only_a = set_a - set_b  # or set_a.difference(set_b)
print(f"3. Only team A: {only_a}")
# {'nginx', 'grafana'}

# 4. Find components used by only one team (symmetric difference)
exclusive = set_a ^ set_b  # or set_a.symmetric_difference(set_b)
print(f"4. Exclusive to one team: {exclusive}")
# {'nginx', 'grafana', 'loki', 'tempo'}

# 5. Remove duplicates from a list while preserving order
mixed_list = ["nginx", "istio", "nginx", "prometheus", "istio", "grafana"]
print(f"\n5. Original with duplicates: {mixed_list}")

# Method 1: Using dict.fromkeys() (Python 3.7+, preserves order)
unique_ordered = list(dict.fromkeys(mixed_list))
print(f"   Unique (dict method): {unique_ordered}")

# Method 2: Using a loop with a set for tracking
def unique_preserve_order(items):
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result

unique_manual = unique_preserve_order(mixed_list)
print(f"   Unique (manual): {unique_manual}")

# Note: set() alone does NOT preserve order
unique_set = list(set(mixed_list))
print(f"   Unique (set, unordered): {unique_set}")
```

</details>

---

## Exercise 2.5: Conditionals

**Task:** Implement deployment decision logic.

```python
def can_deploy(environment, is_approved, tests_passed, is_weekend):
    """
    Determine if deployment should proceed.
    
    Rules:
    - Production: needs approval AND tests passed AND not weekend
    - Staging: needs tests passed only
    - Dev: always allowed
    
    Returns: tuple(can_deploy: bool, reason: str)
    """
    # Write your code here:
    pass


# Test your function:
print(can_deploy("prod", True, True, False))   # (True, ...)
print(can_deploy("prod", True, True, True))    # (False, "No weekend deployments to prod")
print(can_deploy("prod", False, True, False))  # (False, "Approval required for prod")
print(can_deploy("staging", False, True, True)) # (True, ...)
print(can_deploy("dev", False, False, True))   # (True, ...)
```

<details>
<summary>✅ Click to see solution</summary>

```python
def can_deploy(environment, is_approved, tests_passed, is_weekend):
    """
    Determine if deployment should proceed.
    
    Rules:
    - Production: needs approval AND tests passed AND not weekend
    - Staging: needs tests passed only
    - Dev: always allowed
    
    Returns: tuple(can_deploy: bool, reason: str)
    """
    if environment == "prod":
        if not tests_passed:
            return (False, "Tests must pass for prod")
        if not is_approved:
            return (False, "Approval required for prod")
        if is_weekend:
            return (False, "No weekend deployments to prod")
        return (True, "Approved for production deployment")
    
    elif environment == "staging":
        if not tests_passed:
            return (False, "Tests must pass for staging")
        return (True, "Tests passed for staging")
    
    elif environment == "dev":
        return (True, "Dev environment - always allowed")
    
    else:
        return (False, f"Unknown environment: {environment}")


# Test cases
test_cases = [
    ("prod", True, True, False),    # Should allow
    ("prod", True, True, True),     # Should deny - weekend
    ("prod", False, True, False),   # Should deny - no approval
    ("prod", True, False, False),   # Should deny - tests failed
    ("staging", False, True, True), # Should allow
    ("staging", False, False, True),# Should deny - tests failed
    ("dev", False, False, True),    # Should allow
    ("unknown", True, True, False), # Should deny - unknown env
]

print("Testing deployment logic:")
print("-" * 60)
for env, approved, tests, weekend in test_cases:
    result, reason = can_deploy(env, approved, tests, weekend)
    status = "✅ ALLOW" if result else "❌ DENY"
    print(f"{env:8} | approved={approved}, tests={tests}, weekend={weekend}")
    print(f"  → {status}: {reason}")
    print()
```

</details>

---

## Exercise 2.6: For Loops

**Task:** Practice loop patterns.

```python
components = [
    {"name": "nginx", "status": "running", "replicas": 3},
    {"name": "istio", "status": "pending", "replicas": 1},
    {"name": "prometheus", "status": "running", "replicas": 2},
    {"name": "grafana", "status": "failed", "replicas": 1},
    {"name": "loki", "status": "running", "replicas": 1},
]

# Tasks:
# 1. Print numbered list: "1. nginx (running)"
# 2. Find the first failed component and print its name
# 3. Count total replicas of running components
# 4. Create a dict mapping name to status
# 5. Find if ALL components are running (use else with for)

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
components = [
    {"name": "nginx", "status": "running", "replicas": 3},
    {"name": "istio", "status": "pending", "replicas": 1},
    {"name": "prometheus", "status": "running", "replicas": 2},
    {"name": "grafana", "status": "failed", "replicas": 1},
    {"name": "loki", "status": "running", "replicas": 1},
]

# 1. Print numbered list: "1. nginx (running)"
print("1. Numbered list:")
for i, comp in enumerate(components, start=1):
    print(f"   {i}. {comp['name']} ({comp['status']})")

# 2. Find the first failed component and print its name
print("\n2. First failed component:")
for comp in components:
    if comp["status"] == "failed":
        print(f"   Found: {comp['name']}")
        break
else:
    print("   No failed components found")

# 3. Count total replicas of running components
print("\n3. Total replicas of running components:")
total_running_replicas = 0
for comp in components:
    if comp["status"] == "running":
        total_running_replicas += comp["replicas"]
print(f"   Total: {total_running_replicas}")

# Alternative with sum()
total_alt = sum(c["replicas"] for c in components if c["status"] == "running")
print(f"   (using sum): {total_alt}")

# 4. Create a dict mapping name to status
print("\n4. Name to status mapping:")
status_map = {}
for comp in components:
    status_map[comp["name"]] = comp["status"]
print(f"   {status_map}")

# Using dict comprehension
status_map_comp = {c["name"]: c["status"] for c in components}
print(f"   (comprehension): {status_map_comp}")

# 5. Find if ALL components are running (use else with for)
print("\n5. Are all components running?")
for comp in components:
    if comp["status"] != "running":
        print(f"   No - {comp['name']} is {comp['status']}")
        break
else:
    # This only runs if the loop completes without break
    print("   Yes - all components are running")

# Alternative using all()
all_running = all(c["status"] == "running" for c in components)
print(f"   (using all()): {all_running}")
```

</details>

---

## Exercise 2.7: While Loops

**Task:** Implement a retry mechanism.

```python
import random

def unreliable_operation():
    """Simulates an operation that might fail."""
    return random.random() > 0.7  # 30% success rate

# Implement a retry loop that:
# 1. Attempts the operation up to max_retries times
# 2. Waits between retries (simulated with print)
# 3. Reports success or failure
# 4. Tracks the number of attempts

max_retries = 5

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
import random
import time

def unreliable_operation():
    """Simulates an operation that might fail."""
    return random.random() > 0.7  # 30% success rate

# Seed for reproducible results (remove in real code)
random.seed(42)

max_retries = 5
attempt = 0
success = False

print("Starting operation with retries...")
print("-" * 40)

while attempt < max_retries:
    attempt += 1
    print(f"Attempt {attempt}/{max_retries}...", end=" ")
    
    if unreliable_operation():
        print("✅ Success!")
        success = True
        break
    else:
        print("❌ Failed")
        if attempt < max_retries:
            wait_time = 2 ** (attempt - 1)  # Exponential backoff: 1, 2, 4, 8...
            print(f"   Waiting {wait_time}s before retry...")
            # time.sleep(wait_time)  # Uncomment for real delay

print("-" * 40)

if success:
    print(f"Operation succeeded after {attempt} attempt(s)")
else:
    print(f"Operation failed after {attempt} attempts")

# More robust version as a function
def retry_operation(operation, max_retries=3, base_delay=1):
    """
    Retry an operation with exponential backoff.
    
    Args:
        operation: Function to call (should return True on success)
        max_retries: Maximum number of attempts
        base_delay: Base delay between retries (doubles each time)
    
    Returns:
        tuple: (success: bool, attempts: int)
    """
    attempt = 0
    
    while attempt < max_retries:
        attempt += 1
        
        try:
            if operation():
                return True, attempt
        except Exception as e:
            print(f"Attempt {attempt} raised exception: {e}")
        
        if attempt < max_retries:
            delay = base_delay * (2 ** (attempt - 1))
            # time.sleep(delay)
    
    return False, attempt

# Using the function
print("\nUsing retry_operation function:")
success, attempts = retry_operation(unreliable_operation, max_retries=5)
print(f"Result: {'Success' if success else 'Failed'} after {attempts} attempts")
```

</details>

---

## Exercise 2.8: List Comprehensions

**Task:** Transform data using comprehensions.

```python
# Given data:
components = [
    {"name": "nginx", "version": "1.25.0", "enabled": True},
    {"name": "istio", "version": "1.20.0", "enabled": True},
    {"name": "deprecated-service", "version": "0.1.0", "enabled": False},
    {"name": "prometheus", "version": "2.45.0", "enabled": True},
]

numbers = list(range(1, 11))  # [1, 2, 3, ..., 10]

# Tasks using comprehensions:
# 1. Get list of names of enabled components only
# 2. Create list of version strings like "nginx:1.25.0"
# 3. From numbers: get squares of even numbers only
# 4. Create dict mapping name to version for enabled components
# 5. Create set of unique major versions (first part of version)
# 6. Flatten this nested list: [[1, 2], [3, 4], [5, 6]]
# 7. Create a list of (number, square, cube) tuples from numbers

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
components = [
    {"name": "nginx", "version": "1.25.0", "enabled": True},
    {"name": "istio", "version": "1.20.0", "enabled": True},
    {"name": "deprecated-service", "version": "0.1.0", "enabled": False},
    {"name": "prometheus", "version": "2.45.0", "enabled": True},
]

numbers = list(range(1, 11))  # [1, 2, 3, ..., 10]

# 1. Get list of names of enabled components only
enabled_names = [c["name"] for c in components if c["enabled"]]
print(f"1. Enabled names: {enabled_names}")
# ['nginx', 'istio', 'prometheus']

# 2. Create list of version strings like "nginx:1.25.0"
version_strings = [f"{c['name']}:{c['version']}" for c in components]
print(f"2. Version strings: {version_strings}")
# ['nginx:1.25.0', 'istio:1.20.0', 'deprecated-service:0.1.0', 'prometheus:2.45.0']

# 3. From numbers: get squares of even numbers only
even_squares = [n ** 2 for n in numbers if n % 2 == 0]
print(f"3. Squares of evens: {even_squares}")
# [4, 16, 36, 64, 100]

# 4. Create dict mapping name to version for enabled components
name_to_version = {c["name"]: c["version"] for c in components if c["enabled"]}
print(f"4. Name to version: {name_to_version}")
# {'nginx': '1.25.0', 'istio': '1.20.0', 'prometheus': '2.45.0'}

# 5. Create set of unique major versions (first part of version)
major_versions = {c["version"].split(".")[0] for c in components}
print(f"5. Major versions: {major_versions}")
# {'1', '0', '2'}

# 6. Flatten this nested list: [[1, 2], [3, 4], [5, 6]]
nested = [[1, 2], [3, 4], [5, 6]]
flattened = [item for sublist in nested for item in sublist]
print(f"6. Flattened: {flattened}")
# [1, 2, 3, 4, 5, 6]

# 7. Create a list of (number, square, cube) tuples from numbers
powers = [(n, n**2, n**3) for n in numbers]
print(f"7. Powers: {powers[:3]}... (showing first 3)")
# [(1, 1, 1), (2, 4, 8), (3, 9, 27)]

# Bonus: Conditional expression in comprehension (if-else for transformation)
status_labels = ["enabled" if c["enabled"] else "disabled" for c in components]
print(f"\nBonus - Status labels: {status_labels}")
# ['enabled', 'enabled', 'disabled', 'enabled']

# Bonus: Multiple conditions
# Numbers that are even AND greater than 5
filtered = [n for n in numbers if n % 2 == 0 if n > 5]
print(f"Bonus - Even and > 5: {filtered}")
# [6, 8, 10]
```

</details>

---

# Week 3 Exercises

## Exercise 3.1: Basic Functions

**Task:** Create functions for component operations.

```python
# Create these functions:

def get_resource_name(component_name, namespace="default"):
    """
    Generate a Kubernetes resource name.
    Format: {namespace}-{component_name}
    """
    # Write your code here:
    pass


def is_valid_name(name):
    """
    Check if name is valid (lowercase, alphanumeric, can have hyphens).
    Returns True or False.
    """
    # Write your code here:
    pass


def format_component_info(name, version, status="unknown"):
    """
    Return formatted string: "Component: {name} v{version} [{status}]"
    """
    # Write your code here:
    pass


# Test your functions:
print(get_resource_name("nginx"))
print(get_resource_name("istio", "istio-system"))
print(is_valid_name("my-component"))
print(is_valid_name("Invalid_Name"))
print(format_component_info("nginx", "1.25.0", "running"))
```

<details>
<summary>✅ Click to see solution</summary>

```python
def get_resource_name(component_name, namespace="default"):
    """
    Generate a Kubernetes resource name.
    Format: {namespace}-{component_name}
    """
    return f"{namespace}-{component_name}"


def is_valid_name(name):
    """
    Check if name is valid (lowercase, alphanumeric, can have hyphens).
    Returns True or False.
    """
    if not name:  # Empty string
        return False
    
    # Must be lowercase
    if name != name.lower():
        return False
    
    # Check each character
    for char in name:
        if not (char.isalnum() or char == '-'):
            return False
    
    # Must not start or end with hyphen
    if name.startswith('-') or name.endswith('-'):
        return False
    
    return True

# Alternative using regex:
# import re
# def is_valid_name(name):
#     return bool(re.match(r'^[a-z0-9]+(-[a-z0-9]+)*$', name))


def format_component_info(name, version, status="unknown"):
    """
    Return formatted string: "Component: {name} v{version} [{status}]"
    """
    return f"Component: {name} v{version} [{status}]"


# Test the functions
print("Testing get_resource_name:")
print(f"  nginx -> {get_resource_name('nginx')}")
# default-nginx
print(f"  istio, istio-system -> {get_resource_name('istio', 'istio-system')}")
# istio-system-istio

print("\nTesting is_valid_name:")
test_names = ["my-component", "nginx", "Invalid_Name", "UPPERCASE", "has space", "", "valid-123"]
for name in test_names:
    result = is_valid_name(name)
    symbol = "✅" if result else "❌"
    print(f"  {symbol} '{name}' -> {result}")

print("\nTesting format_component_info:")
print(f"  {format_component_info('nginx', '1.25.0', 'running')}")
# Component: nginx v1.25.0 [running]
print(f"  {format_component_info('istio', '1.20.0')}")
# Component: istio v1.20.0 [unknown]
```

</details>

---

## Exercise 3.2: Function Parameters

**Task:** Create functions with various parameter types.

```python
def create_deployment_config(name, image, replicas=1, namespace="default", 
                            labels=None, resources=None):
    """
    Create a deployment configuration dictionary.
    
    Args:
        name: Deployment name (required)
        image: Container image (required)
        replicas: Number of replicas (default: 1)
        namespace: Kubernetes namespace (default: "default")
        labels: Dict of labels (default: empty dict)
        resources: Dict of resource limits (default: standard resources)
    
    Returns:
        Dictionary with deployment configuration
    """
    # Write your code here:
    # Remember: Don't use mutable default arguments!
    pass


# Test:
config1 = create_deployment_config("nginx", "nginx:1.25")
config2 = create_deployment_config("api", "myapi:1.0", replicas=3, 
                                   namespace="production",
                                   labels={"app": "api", "version": "v1"})
print(config1)
print(config2)
```

<details>
<summary>✅ Click to see solution</summary>

```python
def create_deployment_config(name, image, replicas=1, namespace="default", 
                            labels=None, resources=None):
    """
    Create a deployment configuration dictionary.
    
    Args:
        name: Deployment name (required)
        image: Container image (required)
        replicas: Number of replicas (default: 1)
        namespace: Kubernetes namespace (default: "default")
        labels: Dict of labels (default: empty dict)
        resources: Dict of resource limits (default: standard resources)
    
    Returns:
        Dictionary with deployment configuration
    """
    # Handle mutable defaults safely
    if labels is None:
        labels = {}
    
    if resources is None:
        resources = {
            "limits": {"cpu": "100m", "memory": "128Mi"},
            "requests": {"cpu": "50m", "memory": "64Mi"}
        }
    
    # Add default label if not provided
    if "app" not in labels:
        labels["app"] = name
    
    return {
        "apiVersion": "apps/v1",
        "kind": "Deployment",
        "metadata": {
            "name": name,
            "namespace": namespace,
            "labels": labels
        },
        "spec": {
            "replicas": replicas,
            "template": {
                "spec": {
                    "containers": [{
                        "name": name,
                        "image": image,
                        "resources": resources
                    }]
                }
            }
        }
    }


# Test cases
print("Test 1: Minimal config")
config1 = create_deployment_config("nginx", "nginx:1.25")
import json
print(json.dumps(config1, indent=2))

print("\nTest 2: Full config")
config2 = create_deployment_config(
    "api", 
    "myapi:1.0", 
    replicas=3, 
    namespace="production",
    labels={"app": "api", "version": "v1", "team": "backend"},
    resources={
        "limits": {"cpu": "500m", "memory": "512Mi"},
        "requests": {"cpu": "200m", "memory": "256Mi"}
    }
)
print(json.dumps(config2, indent=2))

# Verify that mutable defaults don't cause issues
config3 = create_deployment_config("test1", "test:1")
config4 = create_deployment_config("test2", "test:2")
# Modifying config3's labels shouldn't affect config4
config3["metadata"]["labels"]["custom"] = "value"
print(f"\nconfig3 labels: {config3['metadata']['labels']}")
print(f"config4 labels: {config4['metadata']['labels']}")
# They should be different!
```

</details>

---

## Exercise 3.3: *args and **kwargs

**Task:** Create flexible functions using *args and **kwargs.

```python
def merge_configs(*configs):
    """
    Merge multiple config dicts into one.
    Later configs override earlier ones (like CSS cascade).
    
    Example:
        merge_configs({"a": 1}, {"b": 2}, {"a": 3})
        -> {"a": 3, "b": 2}
    """
    # Write your code here:
    pass


def create_component(name, version, **options):
    """
    Create a component dict with name, version, and any additional options.
    
    Example:
        create_component("nginx", "1.25", namespace="web", replicas=3)
        -> {"name": "nginx", "version": "1.25", "namespace": "web", "replicas": 3}
    """
    # Write your code here:
    pass


def log_message(message, *tags, **metadata):
    """
    Format a log message with tags and metadata.
    
    Example:
        log_message("Deployed", "prod", "nginx", level="info", user="admin")
        -> "[prod][nginx] Deployed | level=info, user=admin"
    """
    # Write your code here:
    pass


# Test your functions
print(merge_configs({"a": 1, "b": 2}, {"b": 3, "c": 4}, {"a": 5}))
print(create_component("nginx", "1.25", namespace="web", replicas=3, enabled=True))
print(log_message("Deployed successfully", "prod", "nginx", level="info", user="admin"))
```

<details>
<summary>✅ Click to see solution</summary>

```python
def merge_configs(*configs):
    """
    Merge multiple config dicts into one.
    Later configs override earlier ones (like CSS cascade).
    """
    result = {}
    for config in configs:
        result.update(config)
    return result


def create_component(name, version, **options):
    """
    Create a component dict with name, version, and any additional options.
    """
    component = {
        "name": name,
        "version": version
    }
    component.update(options)
    return component


def log_message(message, *tags, **metadata):
    """
    Format a log message with tags and metadata.
    
    Example:
        log_message("Deployed", "prod", "nginx", level="info", user="admin")
        -> "[prod][nginx] Deployed | level=info, user=admin"
    """
    # Format tags
    tag_str = "".join(f"[{tag}]" for tag in tags)
    
    # Format metadata
    if metadata:
        meta_str = ", ".join(f"{k}={v}" for k, v in metadata.items())
        return f"{tag_str} {message} | {meta_str}"
    else:
        return f"{tag_str} {message}"


# Test the functions
print("Testing merge_configs:")
result = merge_configs({"a": 1, "b": 2}, {"b": 3, "c": 4}, {"a": 5})
print(f"  Result: {result}")
# {'a': 5, 'b': 3, 'c': 4}

print("\nTesting create_component:")
comp = create_component("nginx", "1.25", namespace="web", replicas=3, enabled=True)
print(f"  Result: {comp}")
# {'name': 'nginx', 'version': '1.25', 'namespace': 'web', 'replicas': 3, 'enabled': True}

print("\nTesting log_message:")
print(f"  {log_message('Deployed successfully', 'prod', 'nginx', level='info', user='admin')}")
# [prod][nginx] Deployed successfully | level=info, user=admin

print(f"  {log_message('Started', 'dev')}")
# [dev] Started

print(f"  {log_message('Simple message')}")
# Simple message

# Bonus: Demonstrate unpacking when calling
print("\nBonus - Using unpacking:")
config_parts = [{"name": "nginx"}, {"version": "1.25"}, {"replicas": 3}]
merged = merge_configs(*config_parts)
print(f"  Merged with *: {merged}")

options = {"namespace": "production", "enabled": True}
comp2 = create_component("api", "2.0", **options)
print(f"  Component with **: {comp2}")
```

</details>

---

## Exercise 3.4: Return Values

**Task:** Create functions with meaningful return values.

```python
def analyze_components(components):
    """
    Analyze a list of component dictionaries.
    
    Returns a dictionary with:
    - count: total number of components
    - running: number of running components
    - failed: list of names of failed components
    - total_replicas: sum of all replicas
    - status_summary: dict with count per status
    """
    # Write your code here:
    pass


def find_component(components, name):
    """
    Find a component by name.
    
    Returns:
    - The component dict if found
    - None if not found
    """
    # Write your code here:
    pass


def validate_component(component):
    """
    Validate a component configuration.
    
    Returns: tuple(is_valid: bool, errors: list)
    
    Required fields: name, version
    Optional with defaults: replicas (must be >= 1 if present)
    """
    # Write your code here:
    pass


# Test data
components = [
    {"name": "nginx", "version": "1.25", "status": "running", "replicas": 3},
    {"name": "istio", "version": "1.20", "status": "running", "replicas": 2},
    {"name": "api", "version": "1.0", "status": "failed", "replicas": 1},
    {"name": "worker", "version": "2.0", "status": "pending", "replicas": 5},
]

# Test your functions
print(analyze_components(components))
print(find_component(components, "nginx"))
print(find_component(components, "missing"))
print(validate_component({"name": "test", "version": "1.0"}))
print(validate_component({"name": "test"}))
print(validate_component({"name": "test", "version": "1.0", "replicas": 0}))
```

<details>
<summary>✅ Click to see solution</summary>

```python
def analyze_components(components):
    """
    Analyze a list of component dictionaries.
    """
    if not components:
        return {
            "count": 0,
            "running": 0,
            "failed": [],
            "total_replicas": 0,
            "status_summary": {}
        }
    
    running_count = 0
    failed_names = []
    total_replicas = 0
    status_summary = {}
    
    for comp in components:
        status = comp.get("status", "unknown")
        
        # Count by status
        status_summary[status] = status_summary.get(status, 0) + 1
        
        # Track running
        if status == "running":
            running_count += 1
        
        # Track failed
        if status == "failed":
            failed_names.append(comp["name"])
        
        # Sum replicas
        total_replicas += comp.get("replicas", 1)
    
    return {
        "count": len(components),
        "running": running_count,
        "failed": failed_names,
        "total_replicas": total_replicas,
        "status_summary": status_summary
    }


def find_component(components, name):
    """
    Find a component by name.
    Returns the component dict if found, None if not found.
    """
    for comp in components:
        if comp.get("name") == name:
            return comp
    return None


def validate_component(component):
    """
    Validate a component configuration.
    Returns: tuple(is_valid: bool, errors: list)
    """
    errors = []
    
    # Check required fields
    if "name" not in component:
        errors.append("Missing required field: name")
    elif not component["name"]:
        errors.append("Field 'name' cannot be empty")
    
    if "version" not in component:
        errors.append("Missing required field: version")
    elif not component["version"]:
        errors.append("Field 'version' cannot be empty")
    
    # Check optional fields with constraints
    if "replicas" in component:
        replicas = component["replicas"]
        if not isinstance(replicas, int):
            errors.append(f"Field 'replicas' must be an integer, got {type(replicas).__name__}")
        elif replicas < 1:
            errors.append(f"Field 'replicas' must be >= 1, got {replicas}")
    
    is_valid = len(errors) == 0
    return (is_valid, errors)


# Test data
components = [
    {"name": "nginx", "version": "1.25", "status": "running", "replicas": 3},
    {"name": "istio", "version": "1.20", "status": "running", "replicas": 2},
    {"name": "api", "version": "1.0", "status": "failed", "replicas": 1},
    {"name": "worker", "version": "2.0", "status": "pending", "replicas": 5},
]

# Test analyze_components
print("Testing analyze_components:")
analysis = analyze_components(components)
for key, value in analysis.items():
    print(f"  {key}: {value}")

# Test find_component
print("\nTesting find_component:")
found = find_component(components, "nginx")
print(f"  Found 'nginx': {found}")
not_found = find_component(components, "missing")
print(f"  Found 'missing': {not_found}")

# Test validate_component
print("\nTesting validate_component:")
test_cases = [
    {"name": "test", "version": "1.0"},  # Valid
    {"name": "test"},  # Missing version
    {"version": "1.0"},  # Missing name
    {"name": "test", "version": "1.0", "replicas": 0},  # Invalid replicas
    {"name": "test", "version": "1.0", "replicas": 5},  # Valid with replicas
    {"name": "", "version": "1.0"},  # Empty name
]

for comp in test_cases:
    is_valid, errors = validate_component(comp)
    status = "✅ Valid" if is_valid else "❌ Invalid"
    print(f"  {comp}")
    print(f"    {status}: {errors if errors else 'No errors'}")
```

</details>

---

## Exercise 3.5: Lambda Functions

**Task:** Use lambda functions for data transformation.

```python
components = [
    {"name": "nginx", "version": "1.25.0", "priority": 2, "enabled": True},
    {"name": "istio", "version": "1.20.0", "priority": 1, "enabled": True},
    {"name": "deprecated", "version": "0.1.0", "priority": 5, "enabled": False},
    {"name": "prometheus", "version": "2.45.0", "priority": 3, "enabled": True},
]

# Using lambda functions:
# 1. Sort by priority (ascending)
# 2. Sort by name (alphabetically)
# 3. Sort by version (descending)
# 4. Get list of names using map()
# 5. Filter only enabled components using filter()
# 6. Find the component with highest priority using max()

# Write your code here:




```

<details>
<summary>✅ Click to see solution</summary>

```python
components = [
    {"name": "nginx", "version": "1.25.0", "priority": 2, "enabled": True},
    {"name": "istio", "version": "1.20.0", "priority": 1, "enabled": True},
    {"name": "deprecated", "version": "0.1.0", "priority": 5, "enabled": False},
    {"name": "prometheus", "version": "2.45.0", "priority": 3, "enabled": True},
]

# 1. Sort by priority (ascending)
by_priority = sorted(components, key=lambda c: c["priority"])
print("1. Sorted by priority:")
for c in by_priority:
    print(f"   {c['priority']}: {c['name']}")

# 2. Sort by name (alphabetically)
by_name = sorted(components, key=lambda c: c["name"])
print("\n2. Sorted by name:")
for c in by_name:
    print(f"   {c['name']}")

# 3. Sort by version (descending)
# Note: String comparison works for semantic versions if formatted consistently
by_version = sorted(components, key=lambda c: c["version"], reverse=True)
print("\n3. Sorted by version (descending):")
for c in by_version:
    print(f"   {c['version']}: {c['name']}")

# For proper semantic version sorting, you could use:
def parse_version(v):
    return tuple(map(int, v.split('.')))

by_version_proper = sorted(components, key=lambda c: parse_version(c["version"]), reverse=True)
print("\n3b. Sorted by version (proper semver, descending):")
for c in by_version_proper:
    print(f"   {c['version']}: {c['name']}")

# 4. Get list of names using map()
names = list(map(lambda c: c["name"], components))
print(f"\n4. Names: {names}")

# Alternative with list comprehension (often preferred):
names_comp = [c["name"] for c in components]
print(f"   (comprehension): {names_comp}")

# 5. Filter only enabled components using filter()
enabled = list(filter(lambda c: c["enabled"], components))
print(f"\n5. Enabled components:")
for c in enabled:
    print(f"   {c['name']}")

# Alternative with list comprehension:
enabled_comp = [c for c in components if c["enabled"]]

# 6. Find the component with highest priority using max()
highest_priority = max(components, key=lambda c: c["priority"])
print(f"\n6. Highest priority: {highest_priority['name']} (priority {highest_priority['priority']})")

# Find lowest priority (most important if 1 is highest priority)
lowest_priority = min(components, key=lambda c: c["priority"])
print(f"   Lowest priority: {lowest_priority['name']} (priority {lowest_priority['priority']})")

# Bonus: Chaining operations
# Get names of enabled components sorted by priority
result = list(map(
    lambda c: c["name"],
    sorted(
        filter(lambda c: c["enabled"], components),
        key=lambda c: c["priority"]
    )
))
print(f"\nBonus - Enabled names by priority: {result}")

# Same with comprehension (more readable):
result_comp = [c["name"] for c in sorted(components, key=lambda c: c["priority"]) if c["enabled"]]
print(f"   (comprehension): {result_comp}")
```

</details>

---

## Exercise 3.6: Type Hints

**Task:** Add type hints to these functions.

```python
# Add proper type hints to all parameters and return types

def get_component_names(components):
    """Extract names from list of component dicts."""
    return [c["name"] for c in components]


def find_by_status(components, status):
    """Find all components with given status. Returns list or empty list."""
    return [c for c in components if c.get("status") == status]


def get_config_value(config, key, default):
    """Get value from config dict with default if missing."""
    return config.get(key, default)


def create_resource(name, namespace, labels):
    """Create a resource dict. Labels can be None."""
    return {
        "name": name,
        "namespace": namespace,
        "labels": labels or {}
    }


def process_items(items, processor):
    """Apply processor function to each item and return results."""
    return [processor(item) for item in items]
```

<details>
<summary>✅ Click to see solution</summary>

```python
from typing import List, Dict, Any, Optional, Callable, TypeVar

# Type alias for component dict
Component = Dict[str, Any]

# Type variable for generic functions
T = TypeVar('T')
R = TypeVar('R')


def get_component_names(components: List[Component]) -> List[str]:
    """Extract names from list of component dicts."""
    return [c["name"] for c in components]


def find_by_status(components: List[Component], status: str) -> List[Component]:
    """Find all components with given status. Returns list or empty list."""
    return [c for c in components if c.get("status") == status]


def get_config_value(config: Dict[str, Any], key: str, default: Any) -> Any:
    """Get value from config dict with default if missing."""
    return config.get(key, default)


# More specific version using TypeVar:
def get_config_value_typed(config: Dict[str, T], key: str, default: T) -> T:
    """Get value from config dict with default if missing."""
    return config.get(key, default)


def create_resource(
    name: str, 
    namespace: str, 
    labels: Optional[Dict[str, str]] = None
) -> Dict[str, Any]:
    """Create a resource dict. Labels can be None."""
    return {
        "name": name,
        "namespace": namespace,
        "labels": labels or {}
    }


def process_items(
    items: List[T], 
    processor: Callable[[T], R]
) -> List[R]:
    """Apply processor function to each item and return results."""
    return [processor(item) for item in items]


# Test the functions with type hints
if __name__ == "__main__":
    # Test get_component_names
    components: List[Component] = [
        {"name": "nginx", "status": "running"},
        {"name": "istio", "status": "pending"}
    ]
    names: List[str] = get_component_names(components)
    print(f"Names: {names}")
    
    # Test find_by_status
    running: List[Component] = find_by_status(components, "running")
    print(f"Running: {running}")
    
    # Test get_config_value
    config: Dict[str, Any] = {"timeout": 30, "retries": 3}
    timeout: int = get_config_value(config, "timeout", 60)
    missing: str = get_config_value(config, "missing", "default")
    print(f"Timeout: {timeout}, Missing: {missing}")
    
    # Test create_resource
    resource1: Dict[str, Any] = create_resource("nginx", "default", {"app": "web"})
    resource2: Dict[str, Any] = create_resource("nginx", "default", None)
    print(f"Resource1: {resource1}")
    print(f"Resource2: {resource2}")
    
    # Test process_items
    numbers: List[int] = [1, 2, 3, 4, 5]
    squares: List[int] = process_items(numbers, lambda x: x ** 2)
    print(f"Squares: {squares}")
    
    # String processing
    words: List[str] = ["hello", "world"]
    upper: List[str] = process_items(words, str.upper)
    print(f"Upper: {upper}")
```

</details>

---

## Exercise 3.7: Exception Handling

**Task:** Implement robust error handling.

```python
import json

def load_config(path):
    """
    Load JSON configuration from file.
    
    Handle these errors gracefully:
    - File not found
    - Invalid JSON
    - Permission denied
    
    Return: tuple(config: dict or None, error: str or None)
    """
    # Write your code here:
    pass


def safe_divide(a, b):
    """
    Safely divide a by b.
    
    Handle division by zero.
    Return: tuple(result: float or None, error: str or None)
    """
    # Write your code here:
    pass


def get_nested_value(data, *keys):
    """
    Safely get nested dictionary value.
    
    Example: get_nested_value({"a": {"b": 1}}, "a", "b") -> 1
    
    Handle missing keys gracefully.
    Return: tuple(value: any or None, error: str or None)
    """
    # Write your code here:
    pass


# Test your functions
print(load_config("nonexistent.json"))
print(safe_divide(10, 2))
print(safe_divide(10, 0))
print(get_nested_value({"a": {"b": {"c": 1}}}, "a", "b", "c"))
print(get_nested_value({"a": {"b": {"c": 1}}}, "a", "x", "c"))
```

<details>
<summary>✅ Click to see solution</summary>

```python
import json
from pathlib import Path


def load_config(path):
    """
    Load JSON configuration from file.
    Return: tuple(config: dict or None, error: str or None)
    """
    try:
        with open(path, 'r') as f:
            config = json.load(f)
        return (config, None)
    
    except FileNotFoundError:
        return (None, f"File not found: {path}")
    
    except json.JSONDecodeError as e:
        return (None, f"Invalid JSON in {path}: {e}")
    
    except PermissionError:
        return (None, f"Permission denied: {path}")
    
    except Exception as e:
        return (None, f"Unexpected error loading {path}: {e}")


def safe_divide(a, b):
    """
    Safely divide a by b.
    Return: tuple(result: float or None, error: str or None)
    """
    try:
        result = a / b
        return (result, None)
    
    except ZeroDivisionError:
        return (None, "Cannot divide by zero")
    
    except TypeError as e:
        return (None, f"Invalid types for division: {e}")


def get_nested_value(data, *keys):
    """
    Safely get nested dictionary value.
    Return: tuple(value: any or None, error: str or None)
    """
    try:
        result = data
        path = []
        
        for key in keys:
            path.append(str(key))
            if isinstance(result, dict):
                result = result[key]
            else:
                return (None, f"Cannot access '{key}' - parent is not a dict at {'.'.join(path[:-1])}")
        
        return (result, None)
    
    except KeyError as e:
        return (None, f"Key not found: {e} (path: {'.'.join(path)})")
    
    except Exception as e:
        return (None, f"Unexpected error: {e}")


# Test the functions
print("Testing load_config:")
# Create a test file
test_config = {"name": "test", "version": "1.0"}
test_path = Path("test_config.json")
test_path.write_text(json.dumps(test_config))

config, error = load_config("test_config.json")
print(f"  Valid file: config={config}, error={error}")

config, error = load_config("nonexistent.json")
print(f"  Missing file: config={config}, error={error}")

# Create invalid JSON file
invalid_path = Path("invalid.json")
invalid_path.write_text("{ invalid json }")
config, error = load_config("invalid.json")
print(f"  Invalid JSON: config={config}, error={error}")

# Cleanup test files
test_path.unlink()
invalid_path.unlink()

print("\nTesting safe_divide:")
result, error = safe_divide(10, 2)
print(f"  10 / 2: result={result}, error={error}")

result, error = safe_divide(10, 0)
print(f"  10 / 0: result={result}, error={error}")

result, error = safe_divide("10", 2)
print(f"  '10' / 2: result={result}, error={error}")

print("\nTesting get_nested_value:")
data = {"a": {"b": {"c": 1}}}

value, error = get_nested_value(data, "a", "b", "c")
print(f"  a.b.c: value={value}, error={error}")

value, error = get_nested_value(data, "a", "x", "c")
print(f"  a.x.c: value={value}, error={error}")

value, error = get_nested_value(data, "a", "b")
print(f"  a.b: value={value}, error={error}")

value, error = get_nested_value({"a": [1, 2, 3]}, "a", "b")
print(f"  a.b (a is list): value={value}, error={error}")
```

</details>

---

## Exercise 3.8: Raising Exceptions

**Task:** Raise appropriate exceptions.

```python
def validate_port(port):
    """
    Validate a port number.
    
    Raise ValueError if:
    - port is not an integer
    - port is out of range (1-65535)
    
    Return the port if valid.
    """
    # Write your code here:
    pass


def get_component(components, name):
    """
    Get component by name from list.
    
    Raise KeyError with helpful message if not found.
    Return the component if found.
    """
    # Write your code here:
    pass


def divide_resources(total, parts):
    """
    Divide resources evenly.
    
    Raise ValueError if parts <= 0.
    Raise TypeError if inputs aren't numbers.
    Return the amount per part.
    """
    # Write your code here:
    pass


# Test (wrap in try-except to see the errors)
try:
    validate_port(8080)
    validate_port("not a number")
except ValueError as e:
    print(f"ValueError: {e}")

try:
    validate_port(99999)
except ValueError as e:
    print(f"ValueError: {e}")
```

<details>
<summary>✅ Click to see solution</summary>

```python
def validate_port(port):
    """
    Validate a port number.
    
    Raise ValueError if:
    - port is not an integer
    - port is out of range (1-65535)
    
    Return the port if valid.
    """
    if not isinstance(port, int):
        raise ValueError(f"Port must be an integer, got {type(port).__name__}: {port}")
    
    if not 1 <= port <= 65535:
        raise ValueError(f"Port must be between 1 and 65535, got {port}")
    
    return port


def get_component(components, name):
    """
    Get component by name from list.
    
    Raise KeyError with helpful message if not found.
    Return the component if found.
    """
    for comp in components:
        if comp.get("name") == name:
            return comp
    
    available = [c.get("name", "unnamed") for c in components]
    raise KeyError(f"Component '{name}' not found. Available: {available}")


def divide_resources(total, parts):
    """
    Divide resources evenly.
    
    Raise ValueError if parts <= 0.
    Raise TypeError if inputs aren't numbers.
    Return the amount per part.
    """
    # Check types first
    if not isinstance(total, (int, float)):
        raise TypeError(f"'total' must be a number, got {type(total).__name__}")
    
    if not isinstance(parts, (int, float)):
        raise TypeError(f"'parts' must be a number, got {type(parts).__name__}")
    
    # Check value
    if parts <= 0:
        raise ValueError(f"'parts' must be positive, got {parts}")
    
    return total / parts


# Test the functions
print("Testing validate_port:")
test_cases = [8080, "8080", 0, 65535, 65536, -1, 443]

for port in test_cases:
    try:
        result = validate_port(port)
        print(f"  ✅ {port} -> {result}")
    except ValueError as e:
        print(f"  ❌ {port} -> ValueError: {e}")

print("\nTesting get_component:")
components = [
    {"name": "nginx", "version": "1.25"},
    {"name": "istio", "version": "1.20"},
]

for name in ["nginx", "prometheus", "istio"]:
    try:
        comp = get_component(components, name)
        print(f"  ✅ Found '{name}': {comp}")
    except KeyError as e:
        print(f"  ❌ {e}")

print("\nTesting divide_resources:")
test_cases = [
    (100, 4),
    (100, 0),
    (100, -1),
    ("100", 4),
    (100, "4"),
]

for total, parts in test_cases:
    try:
        result = divide_resources(total, parts)
        print(f"  ✅ {total} / {parts} = {result}")
    except (ValueError, TypeError) as e:
        print(f"  ❌ {total} / {parts} -> {type(e).__name__}: {e}")
```

</details>

---

## Exercise 3.9: Custom Exceptions

**Task:** Create and use custom exceptions.

```python
# Create these custom exceptions:

class ComponentError(Exception):
    """Base exception for component errors."""
    pass


class ComponentNotFoundError(ComponentError):
    """Raised when a component is not found."""
    pass


class ComponentValidationError(ComponentError):
    """Raised when component validation fails."""
    pass


class DeploymentError(ComponentError):
    """
    Raised when deployment fails.
    
    Should store:
    - component_name
    - environment
    - message
    - details (optional dict)
    """
    pass


# Now create functions that use these exceptions:

def get_component(registry, name):
    """Get component from registry or raise ComponentNotFoundError."""
    # Write your code here:
    pass


def validate_component(config):
    """Validate component config or raise ComponentValidationError."""
    # Write your code here:
    pass


def deploy_component(component, environment):
    """
    Deploy component (simulated).
    Raise DeploymentError on failure.
    """
    # Write your code here:
    pass


# Test your exceptions
registry = {"nginx": {"version": "1.25"}, "istio": {"version": "1.20"}}

try:
    get_component(registry, "missing")
except ComponentNotFoundError as e:
    print(f"ComponentNotFoundError: {e}")

try:
    validate_component({"name": "test"})  # Missing version
except ComponentValidationError as e:
    print(f"ComponentValidationError: {e}")
```

<details>
<summary>✅ Click to see solution</summary>

```python
class ComponentError(Exception):
    """Base exception for component errors."""
    pass


class ComponentNotFoundError(ComponentError):
    """Raised when a component is not found."""
    
    def __init__(self, name, available=None):
        self.name = name
        self.available = available or []
        message = f"Component '{name}' not found"
        if self.available:
            message += f". Available: {', '.join(self.available)}"
        super().__init__(message)


class ComponentValidationError(ComponentError):
    """Raised when component validation fails."""
    
    def __init__(self, errors):
        self.errors = errors if isinstance(errors, list) else [errors]
        message = "Validation failed: " + "; ".join(self.errors)
        super().__init__(message)


class DeploymentError(ComponentError):
    """Raised when deployment fails."""
    
    def __init__(self, component_name, environment, message, details=None):
        self.component_name = component_name
        self.environment = environment
        self.details = details or {}
        
        full_message = f"Failed to deploy '{component_name}' to {environment}: {message}"
        super().__init__(full_message)
    
    def __str__(self):
        base = super().__str__()
        if self.details:
            details_str = ", ".join(f"{k}={v}" for k, v in self.details.items())
            return f"{base} [Details: {details_str}]"
        return base


def get_component(registry, name):
    """Get component from registry or raise ComponentNotFoundError."""
    if name not in registry:
        raise ComponentNotFoundError(name, available=list(registry.keys()))
    return registry[name]


def validate_component(config):
    """Validate component config or raise ComponentValidationError."""
    errors = []
    
    if "name" not in config:
        errors.append("Missing required field: name")
    
    if "version" not in config:
        errors.append("Missing required field: version")
    
    if "replicas" in config:
        if not isinstance(config["replicas"], int) or config["replicas"] < 1:
            errors.append("Field 'replicas' must be a positive integer")
    
    if errors:
        raise ComponentValidationError(errors)
    
    return True


def deploy_component(component, environment):
    """
    Deploy component (simulated).
    Raise DeploymentError on failure.
    """
    # Simulate validation
    if environment not in ["dev", "staging", "prod"]:
        raise DeploymentError(
            component["name"],
            environment,
            "Invalid environment",
            details={"valid_environments": ["dev", "staging", "prod"]}
        )
    
    # Simulate resource check
    if environment == "prod" and component.get("replicas", 1) > 10:
        raise DeploymentError(
            component["name"],
            environment,
            "Too many replicas for production",
            details={"requested": component["replicas"], "max_allowed": 10}
        )
    
    # Simulate success
    return {"status": "deployed", "component": component["name"], "environment": environment}


# Test the exceptions
print("Testing custom exceptions:")
print("=" * 50)

# Test ComponentNotFoundError
registry = {"nginx": {"version": "1.25"}, "istio": {"version": "1.20"}}
print("\n1. ComponentNotFoundError:")
try:
    get_component(registry, "missing")
except ComponentNotFoundError as e:
    print(f"   Error: {e}")
    print(f"   Component: {e.name}")
    print(f"   Available: {e.available}")

# Test ComponentValidationError
print("\n2. ComponentValidationError:")
test_configs = [
    {"name": "test"},  # Missing version
    {"version": "1.0"},  # Missing name
    {"name": "test", "version": "1.0", "replicas": -1},  # Invalid replicas
    {"name": "test", "version": "1.0", "replicas": 3},  # Valid
]

for config in test_configs:
    try:
        validate_component(config)
        print(f"   ✅ Valid: {config}")
    except ComponentValidationError as e:
        print(f"   ❌ Invalid: {config}")
        print(f"      Errors: {e.errors}")

# Test DeploymentError
print("\n3. DeploymentError:")
test_deployments = [
    ({"name": "nginx", "replicas": 3}, "dev"),
    ({"name": "nginx", "replicas": 3}, "invalid"),
    ({"name": "nginx", "replicas": 20}, "prod"),
]

for component, env in test_deployments:
    try:
        result = deploy_component(component, env)
        print(f"   ✅ Deployed: {result}")
    except DeploymentError as e:
        print(f"   ❌ Failed: {e}")
        print(f"      Component: {e.component_name}")
        print(f"      Environment: {e.environment}")
        print(f"      Details: {e.details}")

# Test exception hierarchy
print("\n4. Exception hierarchy:")
print(f"   ComponentNotFoundError is ComponentError: {issubclass(ComponentNotFoundError, ComponentError)}")
print(f"   DeploymentError is ComponentError: {issubclass(DeploymentError, ComponentError)}")
print(f"   ComponentError is Exception: {issubclass(ComponentError, Exception)}")

# Catching base exception
print("\n5. Catching base exception:")
try:
    get_component(registry, "missing")
except ComponentError as e:
    print(f"   Caught as ComponentError: {type(e).__name__}")
```

</details>

---

# 🎯 Mini-Project: Configuration Validator

Combine everything you learned to build a configuration validator.

**Task:** Create a `ConfigValidator` class that:
1. Loads configuration from a dict
2. Validates required fields
3. Applies defaults for optional fields
4. Returns cleaned configuration
5. Uses proper exception handling

```python
class ConfigValidator:
    """
    Validate and clean component configurations.
    
    Required fields: name, version
    Optional fields with defaults:
        - namespace: "default"
        - replicas: 1
        - enabled: True
        - labels: {}
    
    Validation rules:
        - name: non-empty string
        - version: semantic version format (X.Y.Z)
        - replicas: positive integer
    """
    
    REQUIRED_FIELDS = ["name", "version"]
    DEFAULTS = {
        "namespace": "default",
        "replicas": 1,
        "enabled": True,
        "labels": {}
    }
    
    def __init__(self, config):
        """Initialize with raw config dict."""
        # Write your code here:
        pass
    
    def validate(self):
        """
        Validate the configuration.
        Raise ConfigValidationError with list of errors if invalid.
        Return True if valid.
        """
        # Write your code here:
        pass
    
    def apply_defaults(self):
        """Apply default values for missing optional fields."""
        # Write your code here:
        pass
    
    def clean(self):
        """
        Validate and return cleaned config.
        Raises ConfigValidationError if invalid.
        """
        # Write your code here:
        pass


class ConfigValidationError(Exception):
    """Raised when config validation fails."""
    def __init__(self, errors):
        self.errors = errors
        super().__init__(f"Validation failed: {errors}")


# Test your implementation:
valid_config = {"name": "nginx", "version": "1.25.0", "replicas": 3}
invalid_config = {"name": "nginx"}  # Missing version
minimal_config = {"name": "test", "version": "1.0.0"}  # Should get defaults
```

<details>
<summary>✅ Click to see solution</summary>

```python
import re
from typing import Dict, Any, List


class ConfigValidationError(Exception):
    """Raised when config validation fails."""
    
    def __init__(self, errors: List[str]):
        self.errors = errors
        message = "Validation failed:\n" + "\n".join(f"  - {e}" for e in errors)
        super().__init__(message)


class ConfigValidator:
    """
    Validate and clean component configurations.
    """
    
    REQUIRED_FIELDS = ["name", "version"]
    DEFAULTS = {
        "namespace": "default",
        "replicas": 1,
        "enabled": True,
        "labels": {}
    }
    
    # Semantic version pattern
    VERSION_PATTERN = re.compile(r'^\d+\.\d+\.\d+$')
    
    def __init__(self, config: Dict[str, Any]):
        """Initialize with raw config dict."""
        if not isinstance(config, dict):
            raise TypeError(f"Config must be a dict, got {type(config).__name__}")
        self.raw_config = config.copy()
        self._cleaned = None
    
    def validate(self) -> bool:
        """
        Validate the configuration.
        Raise ConfigValidationError with list of errors if invalid.
        Return True if valid.
        """
        errors = []
        
        # Check required fields
        for field in self.REQUIRED_FIELDS:
            if field not in self.raw_config:
                errors.append(f"Missing required field: {field}")
        
        # Validate name
        if "name" in self.raw_config:
            name = self.raw_config["name"]
            if not isinstance(name, str):
                errors.append(f"Field 'name' must be a string, got {type(name).__name__}")
            elif not name.strip():
                errors.append("Field 'name' cannot be empty")
        
        # Validate version format
        if "version" in self.raw_config:
            version = self.raw_config["version"]
            if not isinstance(version, str):
                errors.append(f"Field 'version' must be a string, got {type(version).__name__}")
            elif not self.VERSION_PATTERN.match(version):
                errors.append(f"Field 'version' must be in format X.Y.Z, got '{version}'")
        
        # Validate replicas
        if "replicas" in self.raw_config:
            replicas = self.raw_config["replicas"]
            if not isinstance(replicas, int):
                errors.append(f"Field 'replicas' must be an integer, got {type(replicas).__name__}")
            elif replicas < 1:
                errors.append(f"Field 'replicas' must be positive, got {replicas}")
        
        # Validate enabled
        if "enabled" in self.raw_config:
            enabled = self.raw_config["enabled"]
            if not isinstance(enabled, bool):
                errors.append(f"Field 'enabled' must be a boolean, got {type(enabled).__name__}")
        
        # Validate labels
        if "labels" in self.raw_config:
            labels = self.raw_config["labels"]
            if not isinstance(labels, dict):
                errors.append(f"Field 'labels' must be a dict, got {type(labels).__name__}")
            else:
                for k, v in labels.items():
                    if not isinstance(k, str) or not isinstance(v, str):
                        errors.append(f"Label keys and values must be strings")
                        break
        
        if errors:
            raise ConfigValidationError(errors)
        
        return True
    
    def apply_defaults(self) -> Dict[str, Any]:
        """Apply default values for missing optional fields."""
        result = self.raw_config.copy()
        
        for field, default in self.DEFAULTS.items():
            if field not in result:
                # Create a copy of mutable defaults
                if isinstance(default, dict):
                    result[field] = default.copy()
                elif isinstance(default, list):
                    result[field] = default.copy()
                else:
                    result[field] = default
        
        return result
    
    def clean(self) -> Dict[str, Any]:
        """
        Validate and return cleaned config.
        Raises ConfigValidationError if invalid.
        """
        if self._cleaned is None:
            self.validate()  # Raises if invalid
            self._cleaned = self.apply_defaults()
        
        return self._cleaned.copy()
    
    @classmethod
    def validate_and_clean(cls, config: Dict[str, Any]) -> Dict[str, Any]:
        """Convenience class method to validate and clean in one call."""
        validator = cls(config)
        return validator.clean()


# Test the implementation
print("=" * 60)
print("Testing ConfigValidator")
print("=" * 60)

# Test 1: Valid full config
print("\n1. Valid full config:")
valid_config = {"name": "nginx", "version": "1.25.0", "replicas": 3, "labels": {"app": "web"}}
try:
    validator = ConfigValidator(valid_config)
    cleaned = validator.clean()
    print(f"   Input:  {valid_config}")
    print(f"   Output: {cleaned}")
    print("   ✅ Success")
except ConfigValidationError as e:
    print(f"   ❌ Failed: {e}")

# Test 2: Minimal config (should get defaults)
print("\n2. Minimal config with defaults:")
minimal_config = {"name": "test", "version": "1.0.0"}
try:
    cleaned = ConfigValidator.validate_and_clean(minimal_config)
    print(f"   Input:  {minimal_config}")
    print(f"   Output: {cleaned}")
    print("   ✅ Success - defaults applied")
except ConfigValidationError as e:
    print(f"   ❌ Failed: {e}")

# Test 3: Missing required fields
print("\n3. Missing required fields:")
invalid_config = {"name": "nginx"}
try:
    cleaned = ConfigValidator.validate_and_clean(invalid_config)
    print(f"   ❌ Should have failed!")
except ConfigValidationError as e:
    print(f"   Input:  {invalid_config}")
    print(f"   ✅ Caught error: {e.errors}")

# Test 4: Invalid version format
print("\n4. Invalid version format:")
bad_version = {"name": "test", "version": "1.0"}
try:
    cleaned = ConfigValidator.validate_and_clean(bad_version)
    print(f"   ❌ Should have failed!")
except ConfigValidationError as e:
    print(f"   Input:  {bad_version}")
    print(f"   ✅ Caught error: {e.errors}")

# Test 5: Invalid replicas
print("\n5. Invalid replicas:")
bad_replicas = {"name": "test", "version": "1.0.0", "replicas": -1}
try:
    cleaned = ConfigValidator.validate_and_clean(bad_replicas)
    print(f"   ❌ Should have failed!")
except ConfigValidationError as e:
    print(f"   Input:  {bad_replicas}")
    print(f"   ✅ Caught error: {e.errors}")

# Test 6: Multiple errors
print("\n6. Multiple errors:")
multiple_errors = {"version": "bad", "replicas": "not a number"}
try:
    cleaned = ConfigValidator.validate_and_clean(multiple_errors)
    print(f"   ❌ Should have failed!")
except ConfigValidationError as e:
    print(f"   Input:  {multiple_errors}")
    print(f"   ✅ Caught {len(e.errors)} errors:")
    for error in e.errors:
        print(f"      - {error}")

print("\n" + "=" * 60)
print("All tests completed!")
```

</details>

---

## Next Steps

After completing all Phase 1 exercises:

1. ✅ Review any exercises you found difficult
2. ✅ Try modifying the solutions to handle edge cases
3. ✅ Build a small project using what you learned

**Continue to:** [Phase 2 - Data Handling](../../phase-2-data-handling.md)
