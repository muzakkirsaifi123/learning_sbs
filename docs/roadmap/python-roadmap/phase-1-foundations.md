# Phase 1: Python Foundations

**Duration:** 3 Weeks | **Difficulty:** ⭐ Beginner

---

# 📚 TOPICS TO SEARCH & STUDY (Notebook Reference)

Use this checklist to track your learning. Each topic links to its detailed section below and related exercises.

## Week 1: Variables, Data Types, Operators, Strings

- [ ] [Variables and Naming](#11-variables-and-naming) → [Exercise 1.1](./exercises/phase-1/README.md#exercise-11-variable-naming)
- [ ] [Data Types (int, float, str, bool, None)](#12-data-types) → [Exercise 1.2](./exercises/phase-1/README.md#exercise-12-type-checking)
- [ ] [Type Conversion](#13-type-conversion) → [Exercise 1.3](./exercises/phase-1/README.md#exercise-13-type-conversion)
- [ ] [Operators (arithmetic, comparison, logical)](#14-operators) → [Exercise 1.4](./exercises/phase-1/README.md#exercise-14-operators)
- [ ] [Strings and String Methods](#15-strings) → [Exercise 1.5](./exercises/phase-1/README.md#exercise-15-string-operations)
- [ ] [String Formatting (f-strings, format, %)](#16-string-formatting) → [Exercise 1.6](./exercises/phase-1/README.md#exercise-16-string-formatting)

## Week 2: Collections and Control Flow

- [ ] [Lists](#21-lists) → [Exercise 2.1](./exercises/phase-1/README.md#exercise-21-list-operations)
- [ ] [Tuples](#22-tuples) → [Exercise 2.2](./exercises/phase-1/README.md#exercise-22-tuples)
- [ ] [Dictionaries](#23-dictionaries) → [Exercise 2.3](./exercises/phase-1/README.md#exercise-23-dictionary-operations)
- [ ] [Sets](#24-sets) → [Exercise 2.4](./exercises/phase-1/README.md#exercise-24-sets)
- [ ] [If/Elif/Else Statements](#25-conditional-statements) → [Exercise 2.5](./exercises/phase-1/README.md#exercise-25-conditionals)
- [ ] [For Loops](#26-for-loops) → [Exercise 2.6](./exercises/phase-1/README.md#exercise-26-for-loops)
- [ ] [While Loops](#27-while-loops) → [Exercise 2.7](./exercises/phase-1/README.md#exercise-27-while-loops)
- [ ] [List Comprehensions](#28-list-comprehensions) → [Exercise 2.8](./exercises/phase-1/README.md#exercise-28-list-comprehensions)

## Week 3: Functions and Exception Handling

- [ ] [Function Definition](#31-function-basics) → [Exercise 3.1](./exercises/phase-1/README.md#exercise-31-basic-functions)
- [ ] [Parameters and Arguments](#32-parameters-and-arguments) → [Exercise 3.2](./exercises/phase-1/README.md#exercise-32-function-parameters)
- [ ] [*args and **kwargs](#33-args-and-kwargs) → [Exercise 3.3](./exercises/phase-1/README.md#exercise-33-args-and-kwargs)
- [ ] [Return Values](#34-return-values) → [Exercise 3.4](./exercises/phase-1/README.md#exercise-34-return-values)
- [ ] [Lambda Functions](#35-lambda-functions) → [Exercise 3.5](./exercises/phase-1/README.md#exercise-35-lambda-functions)
- [ ] [Type Hints](#36-type-hints) → [Exercise 3.6](./exercises/phase-1/README.md#exercise-36-type-hints)
- [ ] [Try/Except/Finally](#37-exception-handling) → [Exercise 3.7](./exercises/phase-1/README.md#exercise-37-exception-handling)
- [ ] [Raising Exceptions](#38-raising-exceptions) → [Exercise 3.8](./exercises/phase-1/README.md#exercise-38-raising-exceptions)
- [ ] [Custom Exceptions](#39-custom-exceptions) → [Exercise 3.9](./exercises/phase-1/README.md#exercise-39-custom-exceptions)

---

# 📖 DETAILED CONTENT

---

# Week 1: Variables, Data Types, and Strings

## 1.1 Variables and Naming

### What are Variables?

Variables are **containers that store data values**. Think of them as labeled boxes where you put information that your program needs to remember.

```python
# Creating variables - Python figures out the type automatically
name = "nginx"           # This creates a variable called 'name' storing text
version = "1.25.0"       # Another text variable
replicas = 3             # This stores a number
is_enabled = True        # This stores True or False
```

### Python Naming Conventions (PEP 8)

Python has official naming rules called PEP 8. Following these makes your code readable:

| Style | Use For | Example |
|-------|---------|---------|
| `snake_case` | Variables, functions | `component_name`, `get_pods()` |
| `UPPER_CASE` | Constants | `MAX_RETRIES`, `DEFAULT_NAMESPACE` |
| `PascalCase` | Classes | `ConfigLoader`, `HelmClient` |

```python
# ✅ CORRECT - snake_case for variables and functions
env_name = "production"
cluster_size = "large"
node_count = 5
is_enabled = True

def get_component_status():
    pass

# ✅ CORRECT - UPPER_CASE for constants (values that never change)
DEFAULT_NAMESPACE = "sbcp-system"
MAX_RETRY_COUNT = 3
TIMEOUT_SECONDS = 120

# ✅ CORRECT - PascalCase for classes
class ConfigMerger:
    pass

class KubernetesClient:
    pass

# ❌ WRONG - Don't use these styles
envName = "production"      # camelCase (use snake_case instead)
Env_Name = "production"     # Mixed case
ENVNAME = "production"      # Looks like constant but it's not
```

### Variable Assignment Rules

```python
# Simple assignment
x = 10

# Multiple assignment (same value to multiple variables)
a = b = c = 0
print(a, b, c)  # Output: 0 0 0

# Multiple assignment (different values)
name, version, namespace = "nginx", "1.25.0", "web"
print(name)      # Output: nginx
print(version)   # Output: 1.25.0
print(namespace) # Output: web

# Swapping values (Python makes this easy!)
x, y = 10, 20
x, y = y, x      # Swap!
print(x, y)      # Output: 20 10

# Augmented assignment (shortcuts)
count = 10
count += 5       # Same as: count = count + 5 → 15
count -= 3       # Same as: count = count - 3 → 12
count *= 2       # Same as: count = count * 2 → 24
count //= 4      # Same as: count = count // 4 → 6
```

### Reserved Keywords (Cannot Use as Variable Names)

```python
# These words have special meaning in Python - you can't use them as variable names
# False, True, None, and, or, not, if, elif, else, for, while, break, continue,
# def, return, class, import, from, as, try, except, finally, raise, with, pass,
# lambda, yield, global, nonlocal, assert, del, in, is

# ❌ WRONG - These will cause errors
# class = "MyClass"      # 'class' is reserved
# import = "module"      # 'import' is reserved
# for = 10               # 'for' is reserved

# ✅ CORRECT - Use different names
class_name = "MyClass"
import_path = "module"
for_count = 10
```

**📝 Practice:** [Exercise 1.1 - Variable Naming](./exercises/phase-1/README.md#exercise-11-variable-naming)

---

## 1.2 Data Types

Python has several built-in data types. Understanding them is fundamental.

### Integer (int) - Whole Numbers

```python
# Integers are whole numbers (no decimal point)
replicas = 3
port = 8080
negative_value = -100
large_number = 1_000_000  # Underscores for readability (Python 3.6+)

# Check the type
print(type(replicas))  # Output: <class 'int'>

# Integer operations
print(10 + 3)   # Addition: 13
print(10 - 3)   # Subtraction: 7
print(10 * 3)   # Multiplication: 30
print(10 ** 3)  # Exponentiation: 1000 (10 to the power of 3)
```

### Float - Decimal Numbers

```python
# Floats are numbers with decimal points
cpu_limit = 0.5
memory_gb = 2.5
percentage = 99.99

print(type(cpu_limit))  # Output: <class 'float'>

# Float operations
print(10 / 3)   # True division: 3.3333...
print(10 // 3)  # Floor division: 3 (rounds down to integer)
print(10 % 3)   # Modulo (remainder): 1

# Be careful with float precision!
print(0.1 + 0.2)  # Output: 0.30000000000000004 (not exactly 0.3!)
```

### String (str) - Text

```python
# Strings are text enclosed in quotes
name = "nginx"
name2 = 'nginx'       # Single quotes work too
multiline = """This is
a multiline
string"""

print(type(name))  # Output: <class 'str'>

# Empty string
empty = ""
print(len(empty))  # Output: 0
```

### Boolean (bool) - True/False

```python
# Booleans represent True or False (note the capital letters!)
is_enabled = True
is_deleted = False

print(type(is_enabled))  # Output: <class 'bool'>

# Booleans from comparisons
print(5 > 3)   # True
print(5 < 3)   # False
print(5 == 5)  # True
print(5 != 5)  # False

# Truthy and Falsy values (things that act like True/False)
# Falsy: False, None, 0, 0.0, "", [], {}, set()
# Truthy: Everything else

print(bool(0))       # False
print(bool(1))       # True
print(bool(""))      # False (empty string)
print(bool("hello")) # True (non-empty string)
print(bool([]))      # False (empty list)
print(bool([1, 2]))  # True (non-empty list)
```

### None - Absence of Value

```python
# None represents "nothing" or "no value"
result = None
unset_variable = None

print(type(None))  # Output: <class 'NoneType'>

# Common use: default values and checking
def find_component(name):
    # If not found, return None
    return None

result = find_component("missing")
if result is None:  # Use 'is None' not '== None'
    print("Component not found")
```

### Type Checking with type() and isinstance()

```python
value = 42

# type() returns the exact type
print(type(value))           # <class 'int'>
print(type(value) == int)    # True

# isinstance() is more flexible (works with inheritance)
print(isinstance(value, int))       # True
print(isinstance(value, (int, float)))  # True (is it int OR float?)
print(isinstance("hello", str))     # True

# Practical example
def process_value(value):
    if isinstance(value, str):
        return value.upper()
    elif isinstance(value, (int, float)):
        return value * 2
    else:
        return value

print(process_value("hello"))  # HELLO
print(process_value(10))       # 20
```

**📝 Practice:** [Exercise 1.2 - Type Checking](./exercises/phase-1/README.md#exercise-12-type-checking)

---

## 1.3 Type Conversion

Converting between types is common and important.

```python
# String to Integer
port_str = "8080"
port_int = int(port_str)
print(port_int + 1)  # 8081

# Integer to String
count = 42
count_str = str(count)
print("Count: " + count_str)  # Count: 42

# String to Float
cpu = "0.5"
cpu_float = float(cpu)
print(cpu_float * 2)  # 1.0

# Float to Integer (truncates decimal, doesn't round!)
value = 3.9
print(int(value))  # 3 (not 4!)

# To round properly
import math
print(round(3.9))      # 4
print(math.floor(3.9)) # 3 (always round down)
print(math.ceil(3.1))  # 4 (always round up)

# Boolean conversion
print(bool(1))      # True
print(bool(0))      # False
print(bool("yes"))  # True
print(bool(""))     # False

# Error handling for conversion
try:
    invalid = int("hello")  # This will fail!
except ValueError as e:
    print(f"Cannot convert: {e}")
```

**📝 Practice:** [Exercise 1.3 - Type Conversion](./exercises/phase-1/README.md#exercise-13-type-conversion)

---

## 1.4 Operators

### Arithmetic Operators

```python
a = 15
b = 4

print(a + b)   # Addition: 19
print(a - b)   # Subtraction: 11
print(a * b)   # Multiplication: 60
print(a / b)   # Division: 3.75 (always returns float)
print(a // b)  # Floor division: 3 (rounds down to int)
print(a % b)   # Modulo (remainder): 3
print(a ** b)  # Exponentiation: 50625 (15^4)

# Practical uses
# Check if number is even or odd
number = 7
if number % 2 == 0:
    print("Even")
else:
    print("Odd")  # Output: Odd

# Calculate minutes from seconds
total_seconds = 185
minutes = total_seconds // 60  # 3
seconds = total_seconds % 60   # 5
print(f"{minutes}m {seconds}s")  # 3m 5s
```

### Comparison Operators

```python
x = 10
y = 5

print(x == y)  # Equal: False
print(x != y)  # Not equal: True
print(x > y)   # Greater than: True
print(x < y)   # Less than: False
print(x >= y)  # Greater or equal: True
print(x <= y)  # Less or equal: False

# Chained comparisons (Python special feature!)
age = 25
print(18 <= age <= 65)  # True (is age between 18 and 65?)

# Same as:
print(age >= 18 and age <= 65)  # True
```

### Logical Operators

```python
# and - Both must be True
print(True and True)   # True
print(True and False)  # False

# or - At least one must be True
print(True or False)   # True
print(False or False)  # False

# not - Inverts the value
print(not True)   # False
print(not False)  # True

# Practical example
is_production = True
has_approval = True
tests_passed = True

can_deploy = is_production and has_approval and tests_passed
print(f"Can deploy: {can_deploy}")  # True

# Short-circuit evaluation
# Python stops evaluating as soon as it knows the result
def expensive_check():
    print("Running expensive check...")
    return True

# If first condition is False, second is never evaluated
result = False and expensive_check()  # "Running expensive check..." NOT printed
```

### Identity Operators (is, is not)

```python
# 'is' checks if two variables point to the SAME object in memory
# '==' checks if the VALUES are equal

a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)  # True (same values)
print(a is b)  # False (different objects in memory)
print(a is c)  # True (same object)

# Always use 'is' for None comparison
value = None
print(value is None)      # ✅ Correct
print(value == None)      # Works but not recommended

# Small integers and strings are cached (implementation detail)
x = 5
y = 5
print(x is y)  # True (Python caches small integers -5 to 256)
```

### Membership Operators (in, not in)

```python
# Check if value exists in a collection
components = ["nginx", "istio", "prometheus"]

print("nginx" in components)      # True
print("grafana" in components)    # False
print("grafana" not in components) # True

# Works with strings too
message = "Deployment successful"
print("successful" in message)  # True
print("error" in message)       # False

# Works with dictionaries (checks keys)
config = {"name": "nginx", "version": "1.25"}
print("name" in config)     # True
print("nginx" in config)    # False (nginx is a value, not a key)
print("nginx" in config.values())  # True
```

**📝 Practice:** [Exercise 1.4 - Operators](./exercises/phase-1/README.md#exercise-14-operators)

---

## 1.5 Strings

Strings are sequences of characters. Python has powerful string manipulation capabilities.

### String Creation

```python
# Different ways to create strings
single = 'Hello'
double = "Hello"
triple_single = '''Multi-line
string with single quotes'''
triple_double = """Multi-line
string with double quotes"""

# Raw strings (ignore escape characters)
path = r"C:\Users\name\folder"  # r prefix
print(path)  # C:\Users\name\folder (backslashes preserved)

# Escape characters
escaped = "Line1\nLine2\tTabbed"
print(escaped)
# Output:
# Line1
# Line2    Tabbed
```

### String Indexing and Slicing

```python
text = "Kubernetes"
#       0123456789  (positive index)
#     -10        -1 (negative index)

# Indexing (get single character)
print(text[0])    # K (first character)
print(text[4])    # r
print(text[-1])   # s (last character)
print(text[-2])   # e (second to last)

# Slicing [start:end:step] - end is NOT included
print(text[0:4])   # Kube (characters 0,1,2,3)
print(text[:4])    # Kube (start defaults to 0)
print(text[4:])    # rnetes (from 4 to end)
print(text[-3:])   # tes (last 3 characters)
print(text[::2])   # Kreee (every 2nd character)
print(text[::-1])  # setenrebuK (reversed!)

# Strings are immutable (cannot change in place)
# text[0] = 'k'  # ❌ Error! Cannot assign to index
```

### String Methods

```python
name = "  Nginx-Ingress_v2.0  "

# Case methods
print(name.upper())       # "  NGINX-INGRESS_V2.0  "
print(name.lower())       # "  nginx-ingress_v2.0  "
print(name.title())       # "  Nginx-Ingress_V2.0  "
print(name.capitalize())  # "  nginx-ingress_v2.0  "
print(name.swapcase())    # "  nGINX-iNGRESS_V2.0  "

# Whitespace methods
print(name.strip())       # "Nginx-Ingress_v2.0" (remove both sides)
print(name.lstrip())      # "Nginx-Ingress_v2.0  " (remove left)
print(name.rstrip())      # "  Nginx-Ingress_v2.0" (remove right)

# Search methods
text = "Deploy nginx to production"
print(text.find("nginx"))       # 7 (index where found)
print(text.find("apache"))      # -1 (not found)
print(text.index("nginx"))      # 7 (same as find)
# print(text.index("apache"))   # Raises ValueError!
print(text.count("o"))          # 3 (occurrences)
print(text.startswith("Deploy")) # True
print(text.endswith("tion"))    # True

# Replace method
print(text.replace("nginx", "apache"))  # "Deploy apache to production"

# Split and Join
csv_line = "nginx,istio,prometheus"
parts = csv_line.split(",")      # ["nginx", "istio", "prometheus"]
print(parts)

rejoined = "-".join(parts)       # "nginx-istio-prometheus"
print(rejoined)

# Validation methods
print("nginx123".isalnum())   # True (letters and numbers)
print("nginx".isalpha())      # True (only letters)
print("12345".isdigit())      # True (only digits)
print("nginx".islower())      # True
print("NGINX".isupper())      # True
```

**📝 Practice:** [Exercise 1.5 - String Operations](./exercises/phase-1/README.md#exercise-15-string-operations)

---

## 1.6 String Formatting

There are three ways to format strings in Python. **f-strings are recommended** (Python 3.6+).

### f-strings (Recommended)

```python
name = "nginx"
version = "1.25.0"
replicas = 3

# Basic substitution
message = f"Deploying {name} v{version}"
print(message)  # Deploying nginx v1.25.0

# Expressions inside braces
print(f"Total pods: {replicas * 2}")  # Total pods: 6

# Method calls
print(f"Name: {name.upper()}")  # Name: NGINX

# Formatting numbers
price = 19.99
print(f"Price: ${price:.2f}")     # Price: $19.99
count = 42
print(f"Count: {count:05d}")      # Count: 00042 (pad with zeros)
percent = 0.756
print(f"Progress: {percent:.1%}") # Progress: 75.6%

# Alignment
for item in ["nginx", "istio", "prometheus"]:
    print(f"{item:<15} | installed")
# nginx           | installed
# istio           | installed
# prometheus      | installed

# Debug formatting (Python 3.8+)
x = 10
y = 20
print(f"{x=}, {y=}")  # x=10, y=20
```

### .format() Method

```python
# Positional arguments
msg = "Deploying {} v{}".format("nginx", "1.25")
print(msg)  # Deploying nginx v1.25

# Named arguments
msg = "Deploying {name} v{version}".format(name="nginx", version="1.25")
print(msg)  # Deploying nginx v1.25

# From dictionary
config = {"name": "nginx", "version": "1.25"}
msg = "Deploying {name} v{version}".format(**config)
print(msg)  # Deploying nginx v1.25
```

### % Operator (Old Style)

```python
# Still works but not recommended for new code
name = "nginx"
version = "1.25"
count = 3

print("Name: %s" % name)                    # Name: nginx
print("Name: %s, Version: %s" % (name, version))  # Name: nginx, Version: 1.25
print("Count: %d" % count)                  # Count: 3
print("Float: %.2f" % 3.14159)              # Float: 3.14
```

**📝 Practice:** [Exercise 1.6 - String Formatting](./exercises/phase-1/README.md#exercise-16-string-formatting)

---

# Week 2: Collections and Control Flow

## 2.1 Lists

Lists are **ordered, mutable collections** that can hold any type of data.

### Creating Lists

```python
# Empty list
empty = []
empty2 = list()

# List with values
components = ["nginx", "istio", "prometheus"]
numbers = [1, 2, 3, 4, 5]
mixed = ["nginx", 1, True, None, 3.14]  # Can mix types

# List from other iterables
chars = list("hello")  # ['h', 'e', 'l', 'l', 'o']
nums = list(range(5))  # [0, 1, 2, 3, 4]
```

### Accessing Elements

```python
components = ["nginx", "istio", "prometheus", "grafana"]

# Indexing
print(components[0])   # nginx (first)
print(components[-1])  # grafana (last)

# Slicing
print(components[1:3])  # ['istio', 'prometheus']
print(components[:2])   # ['nginx', 'istio']
print(components[2:])   # ['prometheus', 'grafana']
print(components[::2])  # ['nginx', 'prometheus'] (every 2nd)

# Check if exists
print("nginx" in components)  # True
```

### Modifying Lists

```python
components = ["nginx", "istio"]

# Add elements
components.append("prometheus")     # Add to end: ['nginx', 'istio', 'prometheus']
components.insert(0, "haproxy")     # Add at index: ['haproxy', 'nginx', 'istio', 'prometheus']
components.extend(["grafana", "loki"])  # Add multiple: adds 2 more

# Change elements
components[0] = "traefik"  # Replace first element

# Remove elements
components.remove("traefik")  # Remove by value
popped = components.pop()     # Remove & return last: 'loki'
popped = components.pop(0)    # Remove & return at index
del components[0]             # Delete at index
components.clear()            # Remove all

# Sorting
nums = [3, 1, 4, 1, 5, 9, 2, 6]
nums.sort()                  # Sort in place: [1, 1, 2, 3, 4, 5, 6, 9]
nums.sort(reverse=True)      # Descending: [9, 6, 5, 4, 3, 2, 1, 1]

names = ["Istio", "nginx", "Prometheus"]
names.sort(key=str.lower)    # Case-insensitive: ['Istio', 'nginx', 'Prometheus']

# Reversing
nums.reverse()  # Reverse in place

# Copying (important!)
original = [1, 2, 3]
shallow_copy = original.copy()      # Creates new list
shallow_copy2 = original[:]         # Same result
shallow_copy3 = list(original)      # Same result

# Deep copy (for nested lists)
import copy
nested = [[1, 2], [3, 4]]
deep = copy.deepcopy(nested)
```

### List Operations

```python
list1 = [1, 2, 3]
list2 = [4, 5, 6]

# Concatenation
combined = list1 + list2  # [1, 2, 3, 4, 5, 6]

# Repetition
repeated = list1 * 3  # [1, 2, 3, 1, 2, 3, 1, 2, 3]

# Length, min, max, sum
nums = [5, 2, 8, 1, 9]
print(len(nums))  # 5
print(min(nums))  # 1
print(max(nums))  # 9
print(sum(nums))  # 25

# Count occurrences
letters = ['a', 'b', 'a', 'c', 'a']
print(letters.count('a'))  # 3

# Find index
print(letters.index('b'))  # 1
```

**📝 Practice:** [Exercise 2.1 - List Operations](./exercises/phase-1/README.md#exercise-21-list-operations)

---

## 2.2 Tuples

Tuples are **ordered, immutable collections**. Once created, they cannot be changed.

```python
# Creating tuples
empty = ()
single = (42,)  # NOTE: Comma is required for single element!
coords = (10, 20)
mixed = ("nginx", 1, True)

# Without parentheses (packing)
point = 3, 4, 5  # This is also a tuple

# Accessing (same as lists)
print(coords[0])   # 10
print(coords[-1])  # 20

# Unpacking
x, y = coords
print(x, y)  # 10 20

# Extended unpacking
first, *rest = (1, 2, 3, 4, 5)
print(first)  # 1
print(rest)   # [2, 3, 4, 5]

# When to use tuples vs lists:
# - Tuples: Fixed data, dictionary keys, function returns
# - Lists: Dynamic data, needs modification

# Tuples are hashable (can be dict keys)
locations = {
    (0, 0): "origin",
    (10, 20): "point A"
}

# Multiple return values (actually returns a tuple)
def get_min_max(numbers):
    return min(numbers), max(numbers)

result = get_min_max([3, 1, 4, 1, 5])
print(result)  # (1, 5)

low, high = get_min_max([3, 1, 4, 1, 5])
print(f"Min: {low}, Max: {high}")  # Min: 1, Max: 5
```

**📝 Practice:** [Exercise 2.2 - Tuples](./exercises/phase-1/README.md#exercise-22-tuples)

---

## 2.3 Dictionaries

Dictionaries store **key-value pairs**. Keys must be unique and hashable.

### Creating Dictionaries

```python
# Empty dict
empty = {}
empty2 = dict()

# Dict with values
component = {
    "name": "nginx",
    "version": "1.25.0",
    "replicas": 3,
    "enabled": True
}

# From list of tuples
pairs = [("name", "nginx"), ("version", "1.25")]
config = dict(pairs)

# Using dict()
config = dict(name="nginx", version="1.25")

# Dict comprehension
squares = {x: x**2 for x in range(5)}
# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}
```

### Accessing Values

```python
component = {"name": "nginx", "version": "1.25.0", "replicas": 3}

# Direct access (raises KeyError if missing)
print(component["name"])  # nginx
# print(component["missing"])  # KeyError!

# Safe access with get() (returns None or default if missing)
print(component.get("name"))        # nginx
print(component.get("missing"))     # None
print(component.get("missing", "default"))  # default

# Check if key exists
print("name" in component)      # True
print("missing" in component)   # False
```

### Modifying Dictionaries

```python
component = {"name": "nginx", "version": "1.25.0"}

# Add/Update
component["replicas"] = 3            # Add new key
component["version"] = "1.26.0"      # Update existing

# Update with another dict
component.update({"enabled": True, "replicas": 5})

# Remove
del component["enabled"]             # Delete key (raises KeyError if missing)
version = component.pop("version")   # Remove and return value
# missing = component.pop("missing")  # KeyError!
missing = component.pop("missing", None)  # Safe with default

# setdefault - get value or set it if missing
namespace = component.setdefault("namespace", "default")
# If "namespace" exists, return its value
# If not, set it to "default" and return "default"

# Clear all
component.clear()
```

### Iterating Over Dictionaries

```python
config = {"name": "nginx", "version": "1.25", "replicas": 3}

# Iterate over keys (default)
for key in config:
    print(key)
# name, version, replicas

# Explicit keys
for key in config.keys():
    print(key)

# Iterate over values
for value in config.values():
    print(value)
# nginx, 1.25, 3

# Iterate over key-value pairs
for key, value in config.items():
    print(f"{key}: {value}")
# name: nginx
# version: 1.25
# replicas: 3
```

### Nested Dictionaries

```python
inventory = {
    "prod": {
        "region": "eu-central-1",
        "clusters": {
            "main": {"nodes": 5},
            "backup": {"nodes": 2}
        }
    },
    "dev": {
        "region": "eu-west-1",
        "clusters": {
            "default": {"nodes": 1}
        }
    }
}

# Access nested values
print(inventory["prod"]["region"])  # eu-central-1
print(inventory["prod"]["clusters"]["main"]["nodes"])  # 5

# Safe nested access
def get_nested(data, *keys, default=None):
    """Safely get nested dict value."""
    for key in keys:
        if isinstance(data, dict):
            data = data.get(key, default)
        else:
            return default
    return data

print(get_nested(inventory, "prod", "region"))  # eu-central-1
print(get_nested(inventory, "missing", "region"))  # None
```

**📝 Practice:** [Exercise 2.3 - Dictionary Operations](./exercises/phase-1/README.md#exercise-23-dictionary-operations)

---

## 2.4 Sets

Sets are **unordered collections of unique elements**.

```python
# Creating sets
empty = set()  # Note: {} creates empty dict, not set!
components = {"nginx", "istio", "nginx", "prometheus"}  # Duplicates removed
print(components)  # {'nginx', 'istio', 'prometheus'}

# From list (removes duplicates)
names = ["nginx", "istio", "nginx", "prometheus"]
unique = set(names)  # {'nginx', 'istio', 'prometheus'}

# Add/Remove
components.add("grafana")
components.remove("nginx")     # Raises KeyError if missing
components.discard("missing")  # Safe - no error if missing
popped = components.pop()      # Remove and return arbitrary element

# Set operations
set1 = {1, 2, 3, 4}
set2 = {3, 4, 5, 6}

print(set1 | set2)  # Union: {1, 2, 3, 4, 5, 6}
print(set1 & set2)  # Intersection: {3, 4}
print(set1 - set2)  # Difference: {1, 2}
print(set1 ^ set2)  # Symmetric difference: {1, 2, 5, 6}

# Subset/Superset
print({1, 2}.issubset({1, 2, 3}))    # True
print({1, 2, 3}.issuperset({1, 2}))  # True

# Practical use: Remove duplicates while preserving order
def unique_ordered(items):
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result

print(unique_ordered([3, 1, 2, 1, 3, 2]))  # [3, 1, 2]
```

**📝 Practice:** [Exercise 2.4 - Sets](./exercises/phase-1/README.md#exercise-24-sets)

---

## 2.5 Conditional Statements

Control program flow based on conditions.

```python
# Basic if
temperature = 25
if temperature > 30:
    print("It's hot!")

# if-else
if temperature > 30:
    print("It's hot!")
else:
    print("It's pleasant")

# if-elif-else
if temperature > 30:
    print("It's hot!")
elif temperature > 20:
    print("It's warm")
elif temperature > 10:
    print("It's cool")
else:
    print("It's cold")

# Nested if
user_role = "admin"
is_active = True

if user_role == "admin":
    if is_active:
        print("Full access granted")
    else:
        print("Account suspended")
else:
    print("Limited access")

# Ternary operator (conditional expression)
status = "enabled" if is_active else "disabled"
print(status)  # enabled

# Multiple conditions
age = 25
has_license = True
has_car = True

if age >= 18 and has_license and has_car:
    print("Can drive")

# Any and All
conditions = [True, True, False, True]
print(any(conditions))  # True (at least one is True)
print(all(conditions))  # False (not all are True)

# Match statement (Python 3.10+)
status_code = 404
match status_code:
    case 200:
        print("OK")
    case 404:
        print("Not Found")
    case 500:
        print("Server Error")
    case _:
        print("Unknown")
```

**📝 Practice:** [Exercise 2.5 - Conditionals](./exercises/phase-1/README.md#exercise-25-conditionals)

---

## 2.6 For Loops

Iterate over sequences.

```python
# Basic for loop
components = ["nginx", "istio", "prometheus"]
for component in components:
    print(f"Installing {component}")

# With range()
for i in range(5):  # 0, 1, 2, 3, 4
    print(i)

for i in range(2, 8):  # 2, 3, 4, 5, 6, 7
    print(i)

for i in range(0, 10, 2):  # 0, 2, 4, 6, 8
    print(i)

# With enumerate() - get index and value
for index, component in enumerate(components):
    print(f"{index}: {component}")
# 0: nginx
# 1: istio
# 2: prometheus

# Start from 1
for num, component in enumerate(components, start=1):
    print(f"{num}. {component}")

# With zip() - iterate multiple sequences together
names = ["nginx", "istio"]
versions = ["1.25", "1.20"]
for name, version in zip(names, versions):
    print(f"{name}: {version}")

# Iterate over dictionary
config = {"name": "nginx", "version": "1.25"}
for key, value in config.items():
    print(f"{key}: {value}")

# break - exit loop early
for i in range(10):
    if i == 5:
        break  # Stop at 5
    print(i)
# Output: 0, 1, 2, 3, 4

# continue - skip to next iteration
for i in range(5):
    if i == 2:
        continue  # Skip 2
    print(i)
# Output: 0, 1, 3, 4

# else clause (runs if loop completes without break)
for item in components:
    if item == "kafka":
        print("Found Kafka!")
        break
else:
    print("Kafka not found")  # This runs because break wasn't triggered
```

**📝 Practice:** [Exercise 2.6 - For Loops](./exercises/phase-1/README.md#exercise-26-for-loops)

---

## 2.7 While Loops

Repeat while condition is true.

```python
# Basic while
count = 0
while count < 5:
    print(count)
    count += 1
# Output: 0, 1, 2, 3, 4

# With break
while True:  # Infinite loop
    user_input = input("Enter 'quit' to exit: ")
    if user_input == "quit":
        break
    print(f"You entered: {user_input}")

# Retry pattern
max_retries = 3
attempt = 0
success = False

while attempt < max_retries and not success:
    attempt += 1
    print(f"Attempt {attempt}")
    # Simulate: success = try_operation()
    if attempt == 2:
        success = True

if success:
    print("Success!")
else:
    print("Failed after all retries")

# While with else
count = 0
while count < 3:
    print(count)
    count += 1
else:
    print("Loop completed normally")  # Runs if no break
```

**📝 Practice:** [Exercise 2.7 - While Loops](./exercises/phase-1/README.md#exercise-27-while-loops)

---

## 2.8 List Comprehensions

Compact way to create lists.

```python
# Basic syntax: [expression for item in iterable]

# Traditional way
squares = []
for x in range(5):
    squares.append(x ** 2)

# List comprehension (same result, one line)
squares = [x ** 2 for x in range(5)]
# [0, 1, 4, 9, 16]

# With condition (filter)
evens = [x for x in range(10) if x % 2 == 0]
# [0, 2, 4, 6, 8]

# With if-else (transform)
labels = [("even" if x % 2 == 0 else "odd") for x in range(5)]
# ['even', 'odd', 'even', 'odd', 'even']

# Multiple conditions
result = [x for x in range(20) if x % 2 == 0 if x % 3 == 0]
# [0, 6, 12, 18]  (divisible by both 2 and 3)

# Nested loops
matrix = [[1, 2], [3, 4], [5, 6]]
flat = [num for row in matrix for num in row]
# [1, 2, 3, 4, 5, 6]

# Practical examples
components = ["nginx", "istio", "prometheus"]

# Convert to uppercase
upper = [c.upper() for c in components]
# ['NGINX', 'ISTIO', 'PROMETHEUS']

# Filter by length
long_names = [c for c in components if len(c) > 5]
# ['prometheus']

# Dict comprehension
versions = {c: "1.0" for c in components}
# {'nginx': '1.0', 'istio': '1.0', 'prometheus': '1.0'}

# Set comprehension
unique_lengths = {len(c) for c in components}
# {5, 10}  (nginx=5, istio=5, prometheus=10)
```

**📝 Practice:** [Exercise 2.8 - List Comprehensions](./exercises/phase-1/README.md#exercise-28-list-comprehensions)

---

# Week 3: Functions and Exception Handling

## 3.1 Function Basics

Functions are reusable blocks of code.

```python
# Basic function
def greet():
    """Say hello."""  # Docstring - describes what function does
    print("Hello!")

greet()  # Call the function

# Function with parameter
def greet(name):
    """Greet someone by name."""
    print(f"Hello, {name}!")

greet("Alice")  # Hello, Alice!

# Function with return value
def add(a, b):
    """Add two numbers and return result."""
    return a + b

result = add(3, 5)
print(result)  # 8

# Function without explicit return returns None
def say_hi():
    print("Hi!")

result = say_hi()  # Prints: Hi!
print(result)      # Prints: None
```

**📝 Practice:** [Exercise 3.1 - Basic Functions](./exercises/phase-1/README.md#exercise-31-basic-functions)

---

## 3.2 Parameters and Arguments

```python
# Positional arguments (order matters)
def create_resource(name, namespace, replicas):
    return f"{namespace}/{name} with {replicas} replicas"

result = create_resource("nginx", "web", 3)
print(result)  # web/nginx with 3 replicas

# Keyword arguments (can be in any order)
result = create_resource(replicas=3, name="nginx", namespace="web")

# Default parameter values
def create_resource(name, namespace="default", replicas=1):
    return f"{namespace}/{name} with {replicas} replicas"

print(create_resource("nginx"))  # default/nginx with 1 replicas
print(create_resource("nginx", "web"))  # web/nginx with 1 replicas
print(create_resource("nginx", replicas=5))  # default/nginx with 5 replicas

# IMPORTANT: Default values are evaluated once!
# Don't use mutable defaults like []

# ❌ WRONG
def add_item(item, items=[]):  # items is shared between calls!
    items.append(item)
    return items

# ✅ CORRECT
def add_item(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items
```

**📝 Practice:** [Exercise 3.2 - Function Parameters](./exercises/phase-1/README.md#exercise-32-function-parameters)

---

## 3.3 *args and **kwargs

```python
# *args - Variable positional arguments (tuple)
def print_all(*args):
    print(f"Received {len(args)} arguments:")
    for arg in args:
        print(f"  - {arg}")

print_all("nginx", "istio", "prometheus")
# Received 3 arguments:
#   - nginx
#   - istio
#   - prometheus

# **kwargs - Variable keyword arguments (dict)
def print_config(**kwargs):
    print("Configuration:")
    for key, value in kwargs.items():
        print(f"  {key}: {value}")

print_config(name="nginx", version="1.25", replicas=3)
# Configuration:
#   name: nginx
#   version: 1.25
#   replicas: 3

# Combined
def component(name, *features, **options):
    print(f"Component: {name}")
    print(f"Features: {features}")
    print(f"Options: {options}")

component("nginx", "ssl", "cache", version="1.25", enabled=True)
# Component: nginx
# Features: ('ssl', 'cache')
# Options: {'version': '1.25', 'enabled': True}

# Unpacking when calling functions
def add(a, b, c):
    return a + b + c

numbers = [1, 2, 3]
print(add(*numbers))  # Unpack list as positional args: 6

config = {"a": 1, "b": 2, "c": 3}
print(add(**config))  # Unpack dict as keyword args: 6
```

**📝 Practice:** [Exercise 3.3 - *args and **kwargs](./exercises/phase-1/README.md#exercise-33-args-and-kwargs)

---

## 3.4 Return Values

```python
# Single return value
def square(n):
    return n ** 2

# Multiple return values (actually returns a tuple)
def get_min_max(numbers):
    return min(numbers), max(numbers)

result = get_min_max([3, 1, 4, 1, 5])
print(result)  # (1, 5)

# Unpack directly
minimum, maximum = get_min_max([3, 1, 4, 1, 5])
print(f"Min: {minimum}, Max: {maximum}")

# Early return (guard clauses)
def divide(a, b):
    if b == 0:
        return None  # Early exit
    return a / b

# Return different types (not recommended but possible)
def find_user(user_id):
    if user_id == 1:
        return {"name": "Alice", "id": 1}
    return None  # User not found

# Return complex structures
def analyze_components(components):
    return {
        "count": len(components),
        "names": [c["name"] for c in components],
        "total_replicas": sum(c.get("replicas", 1) for c in components)
    }
```

**📝 Practice:** [Exercise 3.4 - Return Values](./exercises/phase-1/README.md#exercise-34-return-values)

---

## 3.5 Lambda Functions

Anonymous, single-expression functions.

```python
# Regular function
def add(a, b):
    return a + b

# Equivalent lambda
add = lambda a, b: a + b
print(add(3, 5))  # 8

# Common use: sorting
components = [
    {"name": "nginx", "priority": 2},
    {"name": "istio", "priority": 1},
    {"name": "prometheus", "priority": 3}
]

# Sort by priority
sorted_components = sorted(components, key=lambda c: c["priority"])
# [{'name': 'istio', ...}, {'name': 'nginx', ...}, {'name': 'prometheus', ...}]

# Common use: map, filter
numbers = [1, 2, 3, 4, 5]

# Double each number
doubled = list(map(lambda x: x * 2, numbers))
# [2, 4, 6, 8, 10]

# Keep only evens
evens = list(filter(lambda x: x % 2 == 0, numbers))
# [2, 4]

# Note: List comprehensions are often clearer
doubled = [x * 2 for x in numbers]
evens = [x for x in numbers if x % 2 == 0]
```

**📝 Practice:** [Exercise 3.5 - Lambda Functions](./exercises/phase-1/README.md#exercise-35-lambda-functions)

---

## 3.6 Type Hints

Type hints make code more readable and enable IDE support.

```python
# Basic type hints
def greet(name: str) -> str:
    return f"Hello, {name}!"

def add(a: int, b: int) -> int:
    return a + b

def is_valid(value: str) -> bool:
    return len(value) > 0

# Optional and Union (from typing module)
from typing import Optional, Union, List, Dict, Any

def find_user(user_id: int) -> Optional[dict]:
    """Return user dict or None if not found."""
    pass

def process(value: Union[str, int]) -> str:
    """Accept string or int."""
    return str(value)

# Collections
def get_names() -> List[str]:
    return ["nginx", "istio"]

def get_config() -> Dict[str, Any]:
    return {"name": "nginx", "replicas": 3}

# Type alias
ComponentConfig = Dict[str, Any]
def process_component(config: ComponentConfig) -> bool:
    pass

# Python 3.9+ can use built-in types directly
def get_names() -> list[str]:
    return ["nginx", "istio"]

def get_config() -> dict[str, any]:
    return {"name": "nginx"}

# Note: Type hints are not enforced at runtime!
# They are for documentation and IDE/type checker support
greet(123)  # This runs but type checkers will warn
```

**📝 Practice:** [Exercise 3.6 - Type Hints](./exercises/phase-1/README.md#exercise-36-type-hints)

---

## 3.7 Exception Handling

Handle errors gracefully.

```python
# Basic try-except
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero!")

# Catch multiple exceptions
try:
    value = int("not a number")
except ValueError:
    print("Invalid number format")
except TypeError:
    print("Type error occurred")

# Catch multiple exceptions together
try:
    # some operation
    pass
except (ValueError, TypeError) as e:
    print(f"Error: {e}")

# Catch all exceptions (use sparingly!)
try:
    # some operation
    pass
except Exception as e:
    print(f"Unexpected error: {e}")

# else clause (runs if no exception)
try:
    result = 10 / 2
except ZeroDivisionError:
    print("Division error")
else:
    print(f"Result: {result}")  # Runs: Result: 5.0

# finally clause (always runs)
try:
    file = open("data.txt")
    data = file.read()
except FileNotFoundError:
    print("File not found")
finally:
    print("Cleanup completed")  # Always runs

# Practical example: Config loading
def load_config(path):
    try:
        with open(path) as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"Config file not found: {path}")
        return {}
    except json.JSONDecodeError as e:
        print(f"Invalid JSON: {e}")
        return {}
```

**📝 Practice:** [Exercise 3.7 - Exception Handling](./exercises/phase-1/README.md#exercise-37-exception-handling)

---

## 3.8 Raising Exceptions

```python
# Raise built-in exceptions
def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# With more context
def get_component(name, components):
    if name not in components:
        raise KeyError(f"Component '{name}' not found in {list(components.keys())}")
    return components[name]

# Re-raise after logging
import logging

def process(data):
    try:
        # some operation
        pass
    except Exception as e:
        logging.error(f"Processing failed: {e}")
        raise  # Re-raise the same exception

# Raise from (exception chaining)
def load_config(path):
    try:
        with open(path) as f:
            return json.load(f)
    except json.JSONDecodeError as e:
        raise ValueError(f"Invalid config file: {path}") from e
```

**📝 Practice:** [Exercise 3.8 - Raising Exceptions](./exercises/phase-1/README.md#exercise-38-raising-exceptions)

---

## 3.9 Custom Exceptions

```python
# Basic custom exception
class ComponentError(Exception):
    """Base exception for component errors."""
    pass

class ComponentNotFoundError(ComponentError):
    """Raised when component is not found."""
    pass

class ComponentValidationError(ComponentError):
    """Raised when component validation fails."""
    pass

# Custom exception with extra data
class DeploymentError(Exception):
    """Raised when deployment fails."""
    
    def __init__(self, component, message, details=None):
        self.component = component
        self.message = message
        self.details = details or {}
        super().__init__(self.message)
    
    def __str__(self):
        return f"DeploymentError[{self.component}]: {self.message}"

# Usage
def deploy(component):
    if not component.get("image"):
        raise DeploymentError(
            component=component["name"],
            message="Missing container image",
            details={"config": component}
        )

try:
    deploy({"name": "nginx"})
except DeploymentError as e:
    print(f"Failed: {e}")
    print(f"Component: {e.component}")
    print(f"Details: {e.details}")
```

**📝 Practice:** [Exercise 3.9 - Custom Exceptions](./exercises/phase-1/README.md#exercise-39-custom-exceptions)

---

# 🎯 Phase 1 Summary

After completing Phase 1, you should be able to:

✅ Declare variables with proper naming conventions  
✅ Work with all basic data types (int, float, str, bool, None)  
✅ Use all operators (arithmetic, comparison, logical)  
✅ Manipulate strings with methods and formatting  
✅ Work with all collection types (list, tuple, dict, set)  
✅ Control flow with if/elif/else, for, and while  
✅ Write list comprehensions  
✅ Create functions with various parameter types  
✅ Handle exceptions properly  
✅ Create custom exceptions  

**Next Step:** [Phase 2 - Data Handling](./phase-2-data-handling.md)


---

# 🎓 BEGINNER / INTERMEDIATE / ADVANCED EXAMPLES

The following sections provide three levels of examples for each topic covered in Phase 1. This allows you to progressively deepen your understanding without searching the internet.

---

## 1.1 Variables and Naming - Three Level Examples

### 🟢 Beginner Level - Basic Variable Usage

At this level, focus on understanding what variables are and how to name them correctly.

```python
# Variables store values that you can use later
# Think of them as labeled containers

# Simple variable assignments
name = "nginx"              # Store text (string)
port = 8080                 # Store a number (integer)
is_running = True           # Store True/False (boolean)
cpu_usage = 75.5            # Store decimal (float)

# Using variables
print(name)                 # Output: nginx
print(port)                 # Output: 8080
print(f"Service {name} is running on port {port}")
# Output: Service nginx is running on port 8080

# Variables can be changed (reassigned)
count = 1
print(count)                # Output: 1
count = 5
print(count)                # Output: 5

# Naming rules:
# 1. Must start with letter or underscore (_)
# 2. Can contain letters, numbers, underscores
# 3. Cannot be a Python keyword (like if, for, while)
# 4. Case-sensitive (name and Name are different)

# Good names (follow snake_case)
user_name = "admin"
max_connections = 100
is_active = True

# Bad names (avoid these)
# 1name = "bad"             # Cannot start with number
# my-variable = "bad"       # Cannot use hyphens
# class = "bad"             # Cannot use reserved keywords
```

### 🟡 Intermediate Level - Variable Patterns and Operations

At this level, understand multiple assignment, augmented operators, and common patterns.

```python
# Multiple assignment - assign same value to multiple variables
# Useful when initializing counters or flags
success_count = error_count = warning_count = 0
print(success_count, error_count, warning_count)  # 0 0 0

# Multiple assignment - different values in one line
# Also called "tuple unpacking"
host, port, protocol = "localhost", 8080, "https"
print(f"{protocol}://{host}:{port}")  # https://localhost:8080

# Swapping variables without temporary variable
# Python makes this elegant
a, b = 10, 20
print(f"Before swap: a={a}, b={b}")  # Before swap: a=10, b=20
a, b = b, a  # Swap in one line!
print(f"After swap: a={a}, b={b}")   # After swap: a=20, b=10

# Augmented assignment operators (shortcuts)
count = 100
count += 10    # count = count + 10 → 110
count -= 5     # count = count - 5  → 105
count *= 2     # count = count * 2  → 210
count //= 3    # count = count // 3 → 70 (floor division)
count %= 15    # count = count % 15 → 10 (remainder)
count **= 2    # count = count ** 2 → 100 (exponentiation)

# String augmented assignment
message = "Status: "
message += "OK"        # Concatenate
print(message)         # Status: OK

# Naming conventions in practice
# Constants (values that never change) - use UPPER_CASE
DEFAULT_TIMEOUT_SECONDS = 30
MAX_RETRY_ATTEMPTS = 3
API_BASE_URL = "https://api.example.com"

# Variables (values that may change) - use snake_case
current_timeout = DEFAULT_TIMEOUT_SECONDS
retry_count = 0
api_endpoint = f"{API_BASE_URL}/v1/users"

# Private/internal variables - prefix with underscore
_internal_cache = {}
_session_token = None

# "Really private" - double underscore (name mangling in classes)
# __very_private = "hidden"  # Used in classes

# Checking variable type and identity
value = 42
print(type(value))           # <class 'int'>
print(id(value))             # Memory address (e.g., 140234567890)
```

### 🔴 Advanced Level - Variable Scope, Namespaces, and Best Practices

At this level, understand scope, namespace, memory, and production patterns.

```python
# Variable scope - where a variable can be accessed
# 1. Local scope - inside a function
# 2. Enclosing scope - in outer function (for nested functions)
# 3. Global scope - at module level
# 4. Built-in scope - Python built-ins

# LEGB Rule - Python looks for variables in this order:
# Local → Enclosing → Global → Built-in

global_var = "I am global"

def outer_function():
    enclosing_var = "I am enclosing"
    
    def inner_function():
        local_var = "I am local"
        
        # Access all scopes
        print(local_var)      # Local scope
        print(enclosing_var)  # Enclosing scope
        print(global_var)     # Global scope
        print(len)            # Built-in scope (the len function)
    
    inner_function()

outer_function()

# Modifying outer scope variables requires explicit declaration
counter = 0

def increment():
    global counter  # Declare we want to modify global
    counter += 1

increment()
print(counter)  # 1

# nonlocal - modify enclosing scope (not global)
def outer():
    count = 0
    
    def inner():
        nonlocal count  # Modify enclosing, not global
        count += 1
        return count
    
    return inner

counter = outer()
print(counter())  # 1
print(counter())  # 2 (count persists - this is a closure!)

# Variable shadowing (avoid this!)
name = "global_name"

def process():
    name = "local_name"  # This shadows the global!
    print(name)  # local_name

process()
print(name)  # global_name (unchanged)

# Best practice: Different names to avoid confusion
default_name = "global_default"

def process_user(user_name):  # Different name
    print(user_name)

# Memory and reference semantics
# Variables are references to objects, not the objects themselves

# Immutable objects (int, str, tuple) - new object on change
x = 10
y = x      # y references same object
print(id(x) == id(y))  # True - same object

x = 20     # x now references a NEW object
print(id(x) == id(y))  # False - different objects
print(y)   # 10 - y unchanged

# Mutable objects (list, dict, set) - same object modified
list1 = [1, 2, 3]
list2 = list1  # Both reference SAME list!
list1.append(4)
print(list2)   # [1, 2, 3, 4] - list2 also changed!

# To avoid this, make a copy
list1 = [1, 2, 3]
list2 = list1.copy()  # Or: list(list1) or list1[:]
list1.append(4)
print(list2)   # [1, 2, 3] - list2 unchanged

# Production patterns: Configuration with environment fallback
import os

class Config:
    """Production configuration pattern with defaults."""
    
    # Class-level constants (shared by all instances)
    DEFAULT_HOST = "localhost"
    DEFAULT_PORT = 8080
    DEFAULT_TIMEOUT = 30
    
    def __init__(self):
        # Instance variables from environment with fallbacks
        self.host = os.getenv("APP_HOST", self.DEFAULT_HOST)
        self.port = int(os.getenv("APP_PORT", self.DEFAULT_PORT))
        self.timeout = int(os.getenv("APP_TIMEOUT", self.DEFAULT_TIMEOUT))
        self.debug = os.getenv("APP_DEBUG", "").lower() in ("true", "1", "yes")
        
        # Computed/derived variables
        self.base_url = f"http://{self.host}:{self.port}"
        
        # Private cache (convention: single underscore)
        self._connection_pool = None

# Namespace inspection (debugging/learning)
print(dir())  # All names in current scope
print(globals().keys())  # All global variables
# print(locals())  # All local variables (inside function)
```

---

## 1.2 Data Types - Three Level Examples

### 🟢 Beginner Level - Understanding Basic Types

```python
# Python has several built-in data types
# The most common ones are: int, float, str, bool, None

# INTEGER (int) - Whole numbers, positive or negative
age = 25
temperature = -10
population = 1000000
year = 2024

print(type(age))  # <class 'int'>

# FLOAT - Numbers with decimal points
price = 19.99
pi = 3.14159
percentage = 85.5
negative_float = -0.5

print(type(price))  # <class 'float'>

# STRING (str) - Text, enclosed in quotes
name = "John"              # Double quotes
city = 'New York'          # Single quotes (same thing)
message = "Hello, World!"
empty_string = ""

print(type(name))  # <class 'str'>

# BOOLEAN (bool) - True or False
is_active = True
is_deleted = False
has_permission = True

print(type(is_active))  # <class 'bool'>

# NONE - Represents absence of a value
result = None
user = None

print(type(result))  # <class 'NoneType'>

# Checking types
print(type(42))           # <class 'int'>
print(type(3.14))         # <class 'float'>
print(type("hello"))      # <class 'str'>
print(type(True))         # <class 'bool'>
print(type(None))         # <class 'NoneType'>

# Simple type checking
if type(age) == int:
    print("age is an integer")
```

### 🟡 Intermediate Level - Type Behavior and Conversion

```python
# Understanding type behavior and conversions

# INTEGER operations
a = 17
b = 5

print(a + b)   # Addition: 22
print(a - b)   # Subtraction: 12
print(a * b)   # Multiplication: 85
print(a / b)   # True division: 3.4 (always returns float!)
print(a // b)  # Floor division: 3 (rounds down to int)
print(a % b)   # Modulo: 2 (remainder)
print(a ** b)  # Power: 1419857 (17^5)

# Large integers - Python handles them automatically!
big_number = 10 ** 100  # 1 followed by 100 zeros
print(type(big_number))  # Still <class 'int'>

# FLOAT precision issues (important!)
print(0.1 + 0.2)  # 0.30000000000000004 (not exactly 0.3!)

# For precise decimal arithmetic, use Decimal
from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))  # 0.3 (exact)

# FLOAT special values
print(float('inf'))   # Positive infinity
print(float('-inf'))  # Negative infinity
# print(float('nan'))   # Not a Number

# TYPE CONVERSION
# String to int/float
port_str = "8080"
port_int = int(port_str)
print(port_int + 1)  # 8081

cpu_str = "0.75"
cpu_float = float(cpu_str)
print(cpu_float * 100)  # 75.0

# Int/float to string
count = 42
count_str = str(count)
print("Count: " + count_str)  # Count: 42

# Float to int (truncates, doesn't round!)
value = 3.9
print(int(value))  # 3 (not 4!)

# To round:
print(round(3.5))   # 4 (round to nearest even - banker's rounding)
print(round(3.4))   # 3
print(round(3.567, 2))  # 3.57 (round to 2 decimal places)

# BOOLEAN truthiness
# These are "falsy" (evaluate to False):
print(bool(0))        # False
print(bool(0.0))      # False
print(bool(""))       # False (empty string)
print(bool(None))     # False
print(bool([]))       # False (empty list)
print(bool({}))       # False (empty dict)

# These are "truthy" (evaluate to True):
print(bool(1))        # True
print(bool(-1))       # True (any non-zero number)
print(bool("hello"))  # True (any non-empty string)
print(bool([1, 2]))   # True (non-empty list)

# isinstance() - Preferred way to check types
value = 42

# Check single type
print(isinstance(value, int))    # True
print(isinstance(value, str))    # False

# Check multiple types
print(isinstance(value, (int, float)))  # True (is int OR float)

# Works with inheritance (type() doesn't)
print(isinstance(True, int))  # True (bool is subclass of int!)
print(type(True) == int)      # False
```

### 🔴 Advanced Level - Type System Deep Dive

```python
# Advanced type concepts and production patterns

# Type hierarchy in Python
# object
# ├── int
# │   └── bool (bool is subclass of int!)
# ├── float
# ├── str
# ├── NoneType
# └── ... (other types)

# Proof that bool is subclass of int
print(issubclass(bool, int))  # True
print(True + True)  # 2 (True == 1, False == 0)
print(True * 10)    # 10

# Custom type checking function
from typing import Any, Type, Union, get_origin, get_args

def strict_type_check(value: Any, expected_type: Type) -> bool:
    """Check type strictly (bool is NOT int)."""
    return type(value) is expected_type

print(strict_type_check(True, bool))  # True
print(strict_type_check(True, int))   # False (strict!)

# Type coercion in operations
# Python has implicit type promotion
print(1 + 1.5)      # 2.5 (int + float = float)
print(True + 1)     # 2 (bool + int = int)
print("a" * 3)      # "aaa" (str * int = str)

# No implicit string conversion!
# print("Value: " + 42)  # TypeError!
print("Value: " + str(42))  # "Value: 42"
print(f"Value: {42}")       # "Value: 42" (f-string handles it)

# Duck typing - "If it walks like a duck..."
# Python doesn't care about declared types, only behavior

def get_length(obj):
    """Works with anything that has __len__."""
    return len(obj)

print(get_length("hello"))     # 5 (string)
print(get_length([1, 2, 3]))   # 3 (list)
print(get_length({"a": 1}))    # 1 (dict)

# Protocols for duck typing (Python 3.8+)
from typing import Protocol, runtime_checkable

@runtime_checkable
class Sized(Protocol):
    def __len__(self) -> int: ...

print(isinstance("hello", Sized))  # True
print(isinstance(42, Sized))       # False

# Type narrowing patterns
def process_value(value: Union[str, int, None]) -> str:
    """Handle different types safely."""
    if value is None:
        return "No value"
    
    if isinstance(value, str):
        # Type is narrowed to str here
        return value.upper()
    
    if isinstance(value, int):
        # Type is narrowed to int here
        return str(value * 2)
    
    # This should never happen with proper typing
    raise TypeError(f"Unexpected type: {type(value)}")

# Numeric tower (numbers module)
from numbers import Number, Integral, Real

print(isinstance(42, Number))     # True
print(isinstance(3.14, Number))   # True
print(isinstance(42, Integral))   # True (whole numbers)
print(isinstance(3.14, Integral)) # False
print(isinstance(3.14, Real))     # True

# Custom __bool__ for truthiness
class Component:
    def __init__(self, name: str, enabled: bool = True):
        self.name = name
        self.enabled = enabled
    
    def __bool__(self):
        """Component is truthy only if enabled."""
        return self.enabled

nginx = Component("nginx", enabled=True)
disabled = Component("old", enabled=False)

if nginx:
    print("nginx is active")  # Prints

if not disabled:
    print("old is disabled")  # Prints

# Singleton None pattern
# None is a singleton - only one instance exists
a = None
b = None
print(a is b)  # True (same object)
print(id(a) == id(b))  # True

# Production pattern: Type-safe configuration
from dataclasses import dataclass
from typing import Optional

@dataclass
class ServerConfig:
    """Type-safe server configuration."""
    host: str
    port: int
    timeout: float = 30.0
    debug: bool = False
    max_connections: Optional[int] = None
    
    def __post_init__(self):
        """Validate types after initialization."""
        if not isinstance(self.host, str):
            raise TypeError(f"host must be str, got {type(self.host)}")
        if not isinstance(self.port, int):
            raise TypeError(f"port must be int, got {type(self.port)}")
        if not 1 <= self.port <= 65535:
            raise ValueError(f"port must be 1-65535, got {self.port}")

# Usage
config = ServerConfig(host="localhost", port=8080)
print(config)  # ServerConfig(host='localhost', port=8080, timeout=30.0, ...)
```

---

## 1.3 Type Conversion - Three Level Examples

### 🟢 Beginner Level - Basic Conversions

```python
# Converting between types is very common in Python
# Use int(), float(), str(), bool() functions

# STRING to INTEGER
age_str = "25"
age_int = int(age_str)
print(age_int + 5)  # 30 (now we can do math!)

port_str = "8080"
port_int = int(port_str)
print(f"Next port: {port_int + 1}")  # Next port: 8081

# STRING to FLOAT
price_str = "19.99"
price_float = float(price_str)
print(price_float * 2)  # 39.98

# INTEGER/FLOAT to STRING
count = 42
count_str = str(count)
print("Count is " + count_str)  # Count is 42

temperature = 98.6
temp_str = str(temperature)
print("Temperature: " + temp_str)  # Temperature: 98.6

# TO BOOLEAN
# 0, empty string, None → False
# Everything else → True
print(bool(0))        # False
print(bool(1))        # True
print(bool(""))       # False
print(bool("hello"))  # True
print(bool(None))     # False

# Common error: trying to convert invalid string
# int("hello")  # ValueError: invalid literal for int()
# int("12.5")   # ValueError: cannot convert float string to int

# Fix: Convert float string → float → int
value = "12.5"
result = int(float(value))  # First to float, then to int
print(result)  # 12
```

### 🟡 Intermediate Level - Safe Conversions and Edge Cases

```python
# Safe type conversion with error handling

def safe_int(value, default=0):
    """Convert to int safely, return default on failure."""
    try:
        return int(value)
    except (ValueError, TypeError):
        return default

print(safe_int("42"))       # 42
print(safe_int("hello"))    # 0 (default)
print(safe_int(None))       # 0 (default)
print(safe_int("", -1))     # -1 (custom default)

def safe_float(value, default=0.0):
    """Convert to float safely."""
    try:
        return float(value)
    except (ValueError, TypeError):
        return default

print(safe_float("3.14"))   # 3.14
print(safe_float("invalid")) # 0.0

# Converting with different bases
# int(string, base) - convert from different number systems
print(int("1010", 2))   # 10 (binary to decimal)
print(int("FF", 16))    # 255 (hexadecimal to decimal)
print(int("77", 8))     # 63 (octal to decimal)

# Convert decimal to other bases
number = 255
print(bin(number))  # '0b11111111' (binary)
print(oct(number))  # '0o377' (octal)
print(hex(number))  # '0xff' (hexadecimal)

# Remove prefix for clean output
print(bin(255)[2:])  # '11111111'
print(hex(255)[2:])  # 'ff'

# Float to int - understand the difference!
value = 3.7

print(int(value))           # 3 (truncates toward zero)
print(round(value))         # 4 (rounds to nearest)

import math
print(math.floor(value))    # 3 (always round down)
print(math.ceil(value))     # 4 (always round up)
print(math.trunc(value))    # 3 (same as int() for positive)

# Negative numbers behave differently!
value = -3.7
print(int(value))           # -3 (toward zero)
print(math.floor(value))    # -4 (toward negative infinity)
print(math.ceil(value))     # -3 (toward positive infinity)

# String to boolean (common in configs)
def str_to_bool(value):
    """Convert string to boolean (config-style)."""
    if isinstance(value, bool):
        return value
    if isinstance(value, str):
        return value.lower() in ('true', '1', 'yes', 'on', 'enabled')
    return bool(value)

print(str_to_bool("true"))    # True
print(str_to_bool("yes"))     # True
print(str_to_bool("1"))       # True
print(str_to_bool("false"))   # False
print(str_to_bool("no"))      # False
print(str_to_bool(""))        # False

# List/tuple/set conversions
my_list = [1, 2, 2, 3, 3, 3]
my_tuple = tuple(my_list)     # (1, 2, 2, 3, 3, 3)
my_set = set(my_list)         # {1, 2, 3} (duplicates removed)
back_to_list = list(my_set)   # [1, 2, 3] (order may vary)

# String to list (split)
csv = "apple,banana,cherry"
fruits = csv.split(",")       # ['apple', 'banana', 'cherry']

# List to string (join)
fruits = ['apple', 'banana', 'cherry']
csv = ",".join(fruits)        # 'apple,banana,cherry'
```

### 🔴 Advanced Level - Custom Conversions and Production Patterns

```python
# Advanced conversion patterns used in production code

from typing import Any, TypeVar, Type, Optional, Union
from datetime import datetime, date
import json

T = TypeVar('T')

class TypeConverter:
    """Production-grade type converter with validation."""
    
    @staticmethod
    def to_int(value: Any, default: Optional[int] = None) -> Optional[int]:
        """Convert to int with comprehensive handling."""
        if value is None:
            return default
        if isinstance(value, bool):
            # Explicitly handle bool before int (bool is subclass of int)
            return 1 if value else 0
        if isinstance(value, int):
            return value
        if isinstance(value, float):
            return int(value)
        if isinstance(value, str):
            value = value.strip()
            if not value:
                return default
            try:
                # Handle float strings like "3.14"
                return int(float(value))
            except ValueError:
                return default
        return default
    
    @staticmethod
    def to_float(value: Any, default: Optional[float] = None) -> Optional[float]:
        """Convert to float with comprehensive handling."""
        if value is None:
            return default
        if isinstance(value, (int, float)):
            return float(value)
        if isinstance(value, str):
            value = value.strip()
            if not value:
                return default
            try:
                return float(value)
            except ValueError:
                return default
        return default
    
    @staticmethod
    def to_bool(value: Any, default: bool = False) -> bool:
        """Convert to bool with config-style string support."""
        if isinstance(value, bool):
            return value
        if isinstance(value, str):
            lower = value.lower().strip()
            if lower in ('true', '1', 'yes', 'on', 'enabled', 'y'):
                return True
            if lower in ('false', '0', 'no', 'off', 'disabled', 'n', ''):
                return False
            return default
        if isinstance(value, (int, float)):
            return value != 0
        if value is None:
            return default
        return bool(value)
    
    @staticmethod
    def to_list(value: Any, default: Optional[list] = None) -> Optional[list]:
        """Convert to list from various sources."""
        if value is None:
            return default if default is not None else []
        if isinstance(value, list):
            return value
        if isinstance(value, (tuple, set, frozenset)):
            return list(value)
        if isinstance(value, str):
            # Try JSON first
            try:
                result = json.loads(value)
                if isinstance(result, list):
                    return result
            except json.JSONDecodeError:
                pass
            # Try comma-separated
            if ',' in value:
                return [item.strip() for item in value.split(',') if item.strip()]
            # Single value
            return [value] if value.strip() else []
        # Iterable?
        try:
            return list(value)
        except TypeError:
            return [value]  # Wrap single value

# Usage
conv = TypeConverter()
print(conv.to_int("42"))          # 42
print(conv.to_int("3.14"))        # 3
print(conv.to_int("invalid"))     # None
print(conv.to_bool("yes"))        # True
print(conv.to_list("a,b,c"))      # ['a', 'b', 'c']
print(conv.to_list("[1,2,3]"))    # [1, 2, 3]

# Environment variable conversion pattern
import os

class EnvConfig:
    """Type-safe environment configuration."""
    
    @classmethod
    def get_str(cls, key: str, default: str = "") -> str:
        return os.getenv(key, default)
    
    @classmethod
    def get_int(cls, key: str, default: int = 0) -> int:
        value = os.getenv(key)
        if value is None:
            return default
        try:
            return int(value)
        except ValueError:
            return default
    
    @classmethod
    def get_float(cls, key: str, default: float = 0.0) -> float:
        value = os.getenv(key)
        if value is None:
            return default
        try:
            return float(value)
        except ValueError:
            return default
    
    @classmethod
    def get_bool(cls, key: str, default: bool = False) -> bool:
        value = os.getenv(key)
        if value is None:
            return default
        return value.lower() in ('true', '1', 'yes', 'on')
    
    @classmethod
    def get_list(cls, key: str, separator: str = ",", default: list = None) -> list:
        value = os.getenv(key)
        if value is None:
            return default or []
        return [item.strip() for item in value.split(separator) if item.strip()]

# Usage in production
# os.environ["APP_PORT"] = "8080"
# os.environ["APP_DEBUG"] = "true"
# os.environ["APP_HOSTS"] = "host1,host2,host3"

# port = EnvConfig.get_int("APP_PORT", 3000)
# debug = EnvConfig.get_bool("APP_DEBUG", False)
# hosts = EnvConfig.get_list("APP_HOSTS")

# Custom conversion with __init__ and validators
from dataclasses import dataclass, field
from typing import List

@dataclass
class ServerConfig:
    """Auto-converting configuration from raw data."""
    
    host: str
    port: int
    timeout: float = 30.0
    debug: bool = False
    allowed_ips: List[str] = field(default_factory=list)
    
    @classmethod
    def from_dict(cls, data: dict) -> 'ServerConfig':
        """Create from dict with automatic type conversion."""
        conv = TypeConverter()
        return cls(
            host=str(data.get('host', 'localhost')),
            port=conv.to_int(data.get('port'), 8080),
            timeout=conv.to_float(data.get('timeout'), 30.0),
            debug=conv.to_bool(data.get('debug'), False),
            allowed_ips=conv.to_list(data.get('allowed_ips'), [])
        )

# Usage
raw_config = {
    'host': 'api.example.com',
    'port': '8080',      # String, will be converted
    'timeout': '45.5',   # String, will be converted
    'debug': 'true',     # String, will be converted
    'allowed_ips': '10.0.0.1,10.0.0.2'  # String, will be converted to list
}

config = ServerConfig.from_dict(raw_config)
print(config)
# ServerConfig(host='api.example.com', port=8080, timeout=45.5, debug=True, allowed_ips=['10.0.0.1', '10.0.0.2'])
```

---

## 1.4 Operators - Three Level Examples

### 🟢 Beginner Level - Basic Operators

```python
# Arithmetic Operators - for math operations

a = 10
b = 3

# Basic math
print(a + b)   # Addition: 13
print(a - b)   # Subtraction: 7
print(a * b)   # Multiplication: 30
print(a / b)   # Division: 3.333... (always gives float)
print(a // b)  # Floor division: 3 (rounds down, gives int)
print(a % b)   # Modulo: 1 (remainder after division)
print(a ** b)  # Power: 1000 (10 to the power of 3)

# Comparison Operators - return True or False

x = 5
y = 10

print(x == y)  # Equal to: False
print(x != y)  # Not equal: True
print(x < y)   # Less than: True
print(x > y)   # Greater than: False
print(x <= y)  # Less than or equal: True
print(x >= y)  # Greater than or equal: False

# Logical Operators - combine conditions

is_sunny = True
is_warm = True

# AND - both must be True
print(is_sunny and is_warm)  # True

# OR - at least one must be True
print(is_sunny or is_warm)   # True

# NOT - inverts the value
print(not is_sunny)          # False

# Practical example
age = 25
has_id = True

can_enter = age >= 18 and has_id
print(f"Can enter: {can_enter}")  # Can enter: True
```

### 🟡 Intermediate Level - Operator Behavior and Shortcuts

```python
# Assignment Operators (shortcuts)

count = 100

# These are equivalent:
# count = count + 10  →  count += 10
# count = count - 5   →  count -= 5
# count = count * 2   →  count *= 2
# count = count / 4   →  count /= 4
# count = count // 3  →  count //= 3
# count = count % 7   →  count %= 7
# count = count ** 2  →  count **= 2

count += 50    # count is now 150
count -= 25    # count is now 125
count *= 2     # count is now 250
count //= 3    # count is now 83

print(count)   # 83

# Chained Comparisons (Python special feature!)
age = 25

# Traditional way (other languages)
if age >= 18 and age <= 65:
    print("Working age")

# Python way (more readable)
if 18 <= age <= 65:
    print("Working age")

# Multiple chains work too
x = 5
if 0 < x < 10 < 100:
    print("x is between 0 and 10, and 10 is less than 100")

# Identity Operators: is, is not
# Checks if two variables point to the SAME object in memory

a = [1, 2, 3]
b = [1, 2, 3]
c = a

print(a == b)   # True (same VALUE)
print(a is b)   # False (different OBJECTS in memory)
print(a is c)   # True (same object - c is just another name for a)

# Always use 'is' for None comparison
result = None
print(result is None)      # ✅ Correct
print(result == None)      # Works but not recommended

# Membership Operators: in, not in
components = ["nginx", "istio", "prometheus"]

print("nginx" in components)       # True
print("kafka" in components)       # False
print("kafka" not in components)   # True

# Works with strings too
message = "Hello World"
print("World" in message)          # True
print("world" in message)          # False (case-sensitive!)
print("world" in message.lower())  # True

# Works with dictionaries (checks keys by default)
config = {"name": "nginx", "port": 8080}
print("name" in config)            # True (key exists)
print("nginx" in config)           # False (nginx is a value, not key)
print("nginx" in config.values())  # True (check values)

# Bitwise Operators (less common, but useful)
a = 5    # Binary: 0101
b = 3    # Binary: 0011

print(a & b)   # AND: 1  (0001)
print(a | b)   # OR: 7   (0111)
print(a ^ b)   # XOR: 6  (0110)
print(~a)      # NOT: -6 (inverts bits)
print(a << 1)  # Left shift: 10  (1010)
print(a >> 1)  # Right shift: 2  (0010)

# Practical use: Flags
READ = 1     # 001
WRITE = 2    # 010
EXECUTE = 4  # 100

permissions = READ | WRITE  # 011 = 3
print(permissions & READ)   # 1 (has read)
print(permissions & EXECUTE)  # 0 (no execute)
```

### 🔴 Advanced Level - Operator Precedence and Custom Operators

```python
# Operator Precedence (from highest to lowest)
# 1. ** (exponentiation)
# 2. +x, -x, ~x (unary)
# 3. *, /, //, % (multiplication/division)
# 4. +, - (addition/subtraction)
# 5. <<, >> (bit shifts)
# 6. & (bitwise AND)
# 7. ^ (bitwise XOR)
# 8. | (bitwise OR)
# 9. ==, !=, <, <=, >, >=, is, is not, in, not in
# 10. not (logical NOT)
# 11. and (logical AND)
# 12. or (logical OR)

# Examples of precedence
print(2 + 3 * 4)      # 14 (not 20) - multiplication first
print((2 + 3) * 4)    # 20 - parentheses override
print(2 ** 3 ** 2)    # 512 (not 64) - ** is right-associative: 2^(3^2) = 2^9

# Logical operator precedence
# not > and > or

a, b, c = True, False, True

print(not a or b)           # False: (not True) or False = False or False
print(not (a or b))         # False: not (True or False) = not True

print(a or b and c)         # True: a or (b and c) = True or False
print((a or b) and c)       # True: (True or False) and True = True and True

# Short-circuit evaluation
# and: if first is False, second is not evaluated
# or: if first is True, second is not evaluated

def expensive_operation():
    print("Running expensive operation...")
    return True

# Second part never runs because first is False
result = False and expensive_operation()
print(result)  # False (no "Running..." printed)

# Second part never runs because first is True
result = True or expensive_operation()
print(result)  # True (no "Running..." printed)

# Practical use: Default values pattern
username = None
display_name = username or "Anonymous"
print(display_name)  # "Anonymous"

# Be careful with falsy values!
count = 0
result = count or 10  # 10 (0 is falsy!)
# Better approach for explicit None check:
result = count if count is not None else 10  # 0

# Custom operators via magic methods
class Vector:
    """2D vector with custom operators."""
    
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y
    
    def __add__(self, other: 'Vector') -> 'Vector':
        """v1 + v2"""
        return Vector(self.x + other.x, self.y + other.y)
    
    def __sub__(self, other: 'Vector') -> 'Vector':
        """v1 - v2"""
        return Vector(self.x - other.x, self.y - other.y)
    
    def __mul__(self, scalar: float) -> 'Vector':
        """v * scalar"""
        return Vector(self.x * scalar, self.y * scalar)
    
    def __rmul__(self, scalar: float) -> 'Vector':
        """scalar * v (reverse multiply)"""
        return self.__mul__(scalar)
    
    def __eq__(self, other: 'Vector') -> bool:
        """v1 == v2"""
        return self.x == other.x and self.y == other.y
    
    def __neg__(self) -> 'Vector':
        """-v (unary minus)"""
        return Vector(-self.x, -self.y)
    
    def __abs__(self) -> float:
        """abs(v) - magnitude"""
        return (self.x ** 2 + self.y ** 2) ** 0.5
    
    def __repr__(self) -> str:
        return f"Vector({self.x}, {self.y})"

# Usage
v1 = Vector(3, 4)
v2 = Vector(1, 2)

print(v1 + v2)      # Vector(4, 6)
print(v1 - v2)      # Vector(2, 2)
print(v1 * 2)       # Vector(6, 8)
print(2 * v1)       # Vector(6, 8) (rmul)
print(-v1)          # Vector(-3, -4)
print(abs(v1))      # 5.0
print(v1 == Vector(3, 4))  # True

# Walrus operator := (Python 3.8+)
# Assign and use in one expression

# Traditional
data = get_data()
if data:
    process(data)

# With walrus operator
if (data := get_data()):
    process(data)

# Useful in loops
while (line := input("Enter text (empty to quit): ")):
    print(f"You entered: {line}")

# Useful in list comprehensions
numbers = [1, 2, 3, 4, 5]
# Filter and use computed value
results = [y for x in numbers if (y := x * 2) > 5]
print(results)  # [6, 8, 10]

# Comparison with tolerance (floating point)
def float_eq(a: float, b: float, tolerance: float = 1e-9) -> bool:
    """Compare floats with tolerance."""
    return abs(a - b) < tolerance

print(0.1 + 0.2 == 0.3)           # False!
print(float_eq(0.1 + 0.2, 0.3))   # True

# Production pattern: Safe navigation with operators
from typing import Optional, TypeVar, Callable

T = TypeVar('T')

class Maybe:
    """Optional value with chainable operations."""
    
    def __init__(self, value: Optional[T]):
        self._value = value
    
    def __bool__(self) -> bool:
        return self._value is not None
    
    def __or__(self, default: T) -> T:
        """maybe | default - return value or default"""
        return self._value if self._value is not None else default
    
    def __rshift__(self, func: Callable[[T], T]) -> 'Maybe[T]':
        """maybe >> func - apply func if value exists"""
        if self._value is None:
            return Maybe(None)
        return Maybe(func(self._value))
    
    @property
    def value(self) -> Optional[T]:
        return self._value

# Usage
result = Maybe(5) >> (lambda x: x * 2) >> (lambda x: x + 1)
print(result | 0)  # 11

result = Maybe(None) >> (lambda x: x * 2)
print(result | 0)  # 0 (default)
```

---

## 1.5 Strings - Three Level Examples

### 🟢 Beginner Level - String Basics

```python
# Strings are text - sequences of characters
# Create with single quotes, double quotes, or triple quotes

# Single and double quotes are the same
name = 'nginx'
name = "nginx"

# Use one kind when string contains the other
message = "It's working"      # Contains apostrophe
html = '<div class="container">'  # Contains double quotes

# Triple quotes for multi-line strings
description = """This is a
multi-line
string"""

# Or use \n for new lines
description = "Line 1\nLine 2\nLine 3"

# String length
name = "kubernetes"
print(len(name))  # 10

# Accessing characters (indexing)
print(name[0])    # 'k' (first character)
print(name[1])    # 'u' (second character)
print(name[-1])   # 's' (last character)
print(name[-2])   # 'e' (second to last)

# Strings are immutable (cannot change in place)
# name[0] = 'K'  # ERROR! Cannot modify

# To change, create a new string
new_name = 'K' + name[1:]  # 'Kubernetes'

# Common string methods
text = "  Hello World  "

print(text.upper())       # "  HELLO WORLD  "
print(text.lower())       # "  hello world  "
print(text.strip())       # "Hello World" (remove whitespace)
print(text.replace("World", "Python"))  # "  Hello Python  "

# Checking content
print("Hello" in text)    # True
print(text.startswith("  Hello"))  # True
print(text.endswith("  "))  # True
```

### 🟡 Intermediate Level - String Methods and Slicing

```python
# String Slicing - extract parts of strings
# Syntax: string[start:end:step]
# Note: end is NOT included!

text = "kubernetes"
#       0123456789  (positive index)
#     -10        -1 (negative index)

# Basic slicing
print(text[0:4])    # "kube" (index 0, 1, 2, 3)
print(text[:4])     # "kube" (start defaults to 0)
print(text[4:])     # "rnetes" (to the end)
print(text[2:7])    # "berne"

# Negative indices
print(text[-3:])    # "tes" (last 3 characters)
print(text[:-3])    # "kuberne" (all except last 3)
print(text[-6:-2])  # "rnet"

# Step
print(text[::2])    # "kbrts" (every 2nd character)
print(text[1::2])   # "uenee" (every 2nd, starting at 1)
print(text[::-1])   # "setenrebuk" (reversed!)

# Practical slicing
filename = "config.yaml"
name = filename[:-5]       # "config" (remove .yaml)
extension = filename[-4:]  # "yaml" (get extension)

# Or use proper methods
import os
name, ext = os.path.splitext(filename)  # ('config', '.yaml')

# String Methods for Searching
text = "deploy nginx to production server nginx"

print(text.find("nginx"))       # 7 (first occurrence index)
print(text.find("nginx", 10))   # 35 (search from index 10)
print(text.find("apache"))      # -1 (not found)

print(text.rfind("nginx"))      # 35 (last occurrence)
print(text.count("nginx"))      # 2 (count occurrences)

print(text.index("nginx"))      # 7 (like find, but raises error if not found)
# print(text.index("apache"))   # ValueError!

# String Methods for Transformation
name = "  nginx-ingress-controller_v2.0  "

print(name.strip())         # Remove whitespace both sides
print(name.lstrip())        # Remove whitespace left side
print(name.rstrip())        # Remove whitespace right side
print(name.strip('_ '))     # Remove specific characters

print(name.upper())         # All uppercase
print(name.lower())         # All lowercase
print(name.title())         # Title Case
print(name.capitalize())    # First letter uppercase
print(name.swapcase())      # Swap case

# Replace
text = "deploy to staging server"
print(text.replace("staging", "production"))
print(text.replace("e", "3"))       # All occurrences
print(text.replace("e", "3", 1))    # Only first occurrence

# Split and Join
csv_line = "nginx,istio,prometheus,grafana"
components = csv_line.split(",")
print(components)  # ['nginx', 'istio', 'prometheus', 'grafana']

# Join back
print("-".join(components))   # "nginx-istio-prometheus-grafana"
print("\n".join(components))  # Each on new line

# Split with limit
text = "a,b,c,d,e"
print(text.split(",", 2))  # ['a', 'b', 'c,d,e'] (max 2 splits)

# Split lines
multiline = "line1\nline2\nline3"
print(multiline.splitlines())  # ['line1', 'line2', 'line3']

# Validation methods
print("nginx123".isalnum())   # True (letters and numbers only)
print("nginx".isalpha())      # True (letters only)
print("12345".isdigit())      # True (digits only)
print("12345".isnumeric())    # True (numeric characters)
print("nginx".islower())      # True
print("NGINX".isupper())      # True
print("   ".isspace())        # True (whitespace only)

# Check if string starts/ends with any of multiple options
filename = "config.yaml"
print(filename.endswith(('.yaml', '.yml', '.json')))  # True
```

### 🔴 Advanced Level - String Processing and Patterns

```python
# Advanced string operations for production code

# Efficient string building (avoid + in loops!)
# Bad - creates new string each iteration
result = ""
for i in range(1000):
    result += str(i) + ","  # O(n²) - very slow!

# Good - use list and join
parts = []
for i in range(1000):
    parts.append(str(i))
result = ",".join(parts)  # O(n) - fast!

# Best - use list comprehension
result = ",".join(str(i) for i in range(1000))

# String formatting comparison
name = "nginx"
version = "1.25.0"
replicas = 3

# f-strings (Python 3.6+) - RECOMMENDED
message = f"Deploy {name} v{version} with {replicas} replicas"

# .format() method
message = "Deploy {} v{} with {} replicas".format(name, version, replicas)
message = "Deploy {n} v{v} with {r} replicas".format(n=name, v=version, r=replicas)

# % formatting (old style)
message = "Deploy %s v%s with %d replicas" % (name, version, replicas)

# Template strings (safe for user input)
from string import Template
t = Template("Deploy $name v$version")
message = t.substitute(name=name, version=version)
# Safe: Template("$name").substitute(name="$malicious") works correctly

# Advanced f-string features
value = 123.456789

# Number formatting
print(f"{value:.2f}")      # "123.46" (2 decimal places)
print(f"{value:10.2f}")    # "    123.46" (width 10)
print(f"{value:010.2f}")   # "0000123.46" (zero-padded)
print(f"{value:+.2f}")     # "+123.46" (always show sign)
print(f"{value:,.2f}")     # "123.46" (thousands separator)

# Integer formatting
count = 42
print(f"{count:05d}")      # "00042" (zero-padded)
print(f"{count:>10}")      # "        42" (right-aligned)
print(f"{count:<10}")      # "42        " (left-aligned)
print(f"{count:^10}")      # "    42    " (centered)
print(f"{count:b}")        # "101010" (binary)
print(f"{count:x}")        # "2a" (hex)
print(f"{count:#x}")       # "0x2a" (hex with prefix)

# Debug formatting (Python 3.8+)
x, y = 10, 20
print(f"{x=}, {y=}")       # "x=10, y=20"
print(f"{x=:05d}")         # "x=00010"
print(f"{len([1,2,3])=}")  # "len([1,2,3])=3"

# String alignment for tables
components = [
    ("nginx", "1.25.0", "running"),
    ("istio", "1.20.0", "pending"),
    ("prometheus", "2.47.0", "running"),
]

# Create aligned table
print(f"{'Component':<15} {'Version':<10} {'Status':>10}")
print("-" * 37)
for name, version, status in components:
    print(f"{name:<15} {version:<10} {status:>10}")
# Output:
# Component       Version    Status
# -------------------------------------
# nginx           1.25.0        running
# istio           1.20.0        pending
# prometheus      2.47.0        running

# Unicode and encoding
text = "Привет мир 你好世界 🚀"
print(len(text))  # 17 characters

# Encode to bytes
utf8_bytes = text.encode('utf-8')
print(utf8_bytes)       # b'...'
print(len(utf8_bytes))  # More bytes than characters!

# Decode back
decoded = utf8_bytes.decode('utf-8')
print(decoded == text)  # True

# Handling encoding errors
bad_bytes = b'\xff\xfe'
# bad_bytes.decode('utf-8')  # UnicodeDecodeError!
safe = bad_bytes.decode('utf-8', errors='replace')  # Uses replacement char
safe = bad_bytes.decode('utf-8', errors='ignore')   # Skips bad bytes

# String interning (optimization)
# Python automatically interns small strings and identifiers
a = "hello"
b = "hello"
print(a is b)  # True (same object - interned)

a = "hello world"
b = "hello world"
print(a is b)  # May be False (not always interned)

# Force interning
import sys
a = sys.intern("hello world")
b = sys.intern("hello world")
print(a is b)  # True (forced interning)

# Production pattern: Template-based configuration
from typing import Dict, Any
import re

class ConfigTemplate:
    """Safe template expansion for configuration files."""
    
    # Pattern: ${var_name} or ${var_name:-default}
    PATTERN = re.compile(r'\$\{([^}:]+)(?::-([^}]*))?\}')
    
    def __init__(self, template: str):
        self.template = template
    
    def render(self, variables: Dict[str, Any]) -> str:
        """Render template with variables."""
        def replace(match):
            var_name = match.group(1)
            default = match.group(2)
            
            value = variables.get(var_name)
            if value is not None:
                return str(value)
            if default is not None:
                return default
            return match.group(0)  # Keep original if not found
        
        return self.PATTERN.sub(replace, self.template)

# Usage
template = ConfigTemplate("""
apiVersion: v1
kind: ConfigMap
metadata:
  name: ${APP_NAME}
  namespace: ${NAMESPACE:-default}
data:
  replicas: "${REPLICAS:-1}"
""")

result = template.render({
    "APP_NAME": "nginx",
    "REPLICAS": "3"
})
print(result)
# namespace will be "default" (using default value)
# replicas will be "3" (from variables)

# Efficient string searching with str methods vs regex
text = "Error: Connection failed at 2024-01-15 10:30:45"

# For simple patterns, use string methods (faster)
if "Error:" in text:
    print("Found error")

# For complex patterns, use regex
import re
match = re.search(r'\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}', text)
if match:
    print(f"Timestamp: {match.group()}")  # "2024-01-15 10:30:45"
```

---

## 1.6 String Formatting - Three Level Examples

### 🟢 Beginner Level - Basic Formatting

```python
# String formatting lets you insert values into strings
# f-strings are the modern, recommended way (Python 3.6+)

# Basic f-string
name = "nginx"
version = "1.25.0"

message = f"Installing {name} version {version}"
print(message)  # Installing nginx version 1.25.0

# You can put any expression inside {}
replicas = 3
print(f"Total pods: {replicas * 2}")  # Total pods: 6

# Call methods
print(f"Name uppercase: {name.upper()}")  # Name uppercase: NGINX

# Multiple values
host = "localhost"
port = 8080
print(f"Server running at {host}:{port}")
# Server running at localhost:8080

# Using variables in calculations
price = 19.99
quantity = 3
print(f"Total: ${price * quantity}")  # Total: $59.97

# Simple number formatting
pi = 3.14159
print(f"Pi is approximately {pi:.2f}")  # Pi is approximately 3.14

# The :.2f means: 2 decimal places, f = float
```

### 🟡 Intermediate Level - Format Specifications

```python
# Format specification: {value:format_spec}
# format_spec: [[fill]align][sign][#][0][width][,][.precision][type]

# NUMBER FORMATTING

# Decimal places for floats
value = 123.456789
print(f"{value:.2f}")   # 123.46 (2 decimal places)
print(f"{value:.4f}")   # 123.4568 (4 decimal places)
print(f"{value:.0f}")   # 123 (no decimal places)

# Width (minimum characters)
print(f"{value:10.2f}")   # "    123.46" (width 10, right-aligned)
print(f"{value:010.2f}")  # "0000123.46" (width 10, zero-padded)

# Thousands separator
big_number = 1234567.89
print(f"{big_number:,.2f}")   # "1,234,567.89"
print(f"{big_number:_.2f}")   # "1_234_567.89" (underscore separator)

# Sign
positive = 42
negative = -42
print(f"{positive:+}")   # "+42" (always show sign)
print(f"{negative:+}")   # "-42"
print(f"{positive: }")   # " 42" (space for positive)

# Percentage
ratio = 0.756
print(f"{ratio:.1%}")    # "75.6%"
print(f"{ratio:.0%}")    # "76%"

# INTEGER FORMATTING

count = 42

# Different bases
print(f"{count:b}")    # "101010" (binary)
print(f"{count:o}")    # "52" (octal)
print(f"{count:x}")    # "2a" (hex lowercase)
print(f"{count:X}")    # "2A" (hex uppercase)
print(f"{count:#b}")   # "0b101010" (with prefix)
print(f"{count:#x}")   # "0x2a" (with prefix)

# Padding
print(f"{count:5d}")   # "   42" (width 5)
print(f"{count:05d}")  # "00042" (zero-padded)

# STRING ALIGNMENT

text = "nginx"

# Alignment: < (left), > (right), ^ (center)
print(f"{text:<10}")   # "nginx     " (left, width 10)
print(f"{text:>10}")   # "     nginx" (right, width 10)
print(f"{text:^10}")   # "  nginx   " (center, width 10)

# Custom fill character
print(f"{text:*<10}")  # "nginx*****"
print(f"{text:*>10}")  # "*****nginx"
print(f"{text:*^10}")  # "**nginx***"

# Practical: Building aligned tables
components = [
    ("nginx", "1.25.0", 3),
    ("istio", "1.20.0", 2),
    ("prometheus", "2.47.0", 1),
]

# Header
print(f"{'Name':<15} {'Version':^10} {'Replicas':>8}")
print("-" * 35)

# Rows
for name, version, replicas in components:
    print(f"{name:<15} {version:^10} {replicas:>8}")

# Output:
# Name            Version    Replicas
# -----------------------------------
# nginx            1.25.0           3
# istio            1.20.0           2
# prometheus       2.47.0           1

# USING .format() METHOD

# Positional arguments
print("Hello, {}!".format("World"))
print("{} + {} = {}".format(2, 3, 5))

# Numbered arguments (can reuse)
print("{0} vs {1}: {0} wins".format("Python", "Java"))
# "Python vs Java: Python wins"

# Named arguments
print("{name} v{version}".format(name="nginx", version="1.25"))

# From dictionary
config = {"name": "nginx", "version": "1.25", "port": 8080}
print("Deploy {name} on port {port}".format(**config))
```

### 🔴 Advanced Level - Complex Formatting and Patterns

```python
# Advanced f-string features

# Debug formatting (Python 3.8+)
x = 10
y = [1, 2, 3]
name = "nginx"

print(f"{x=}")           # "x=10"
print(f"{y=}")           # "y=[1, 2, 3]"
print(f"{name=}")        # "name='nginx'"
print(f"{len(y)=}")      # "len(y)=3"
print(f"{x + 5=}")       # "x + 5=15"

# With format spec
print(f"{x=:05d}")       # "x=00010"
print(f"{3.14159=:.2f}") # "3.14159=3.14"

# Nested f-strings (Python 3.12+)
width = 10
precision = 2
value = 123.456
print(f"{value:{width}.{precision}f}")  # "    123.46"

# Dynamic format specs
def format_number(value, width=0, decimals=2):
    return f"{value:{width}.{decimals}f}"

print(format_number(123.456))         # "123.46"
print(format_number(123.456, 10, 3))  # "   123.456"

# Escape braces
print(f"{{literal braces}}")  # "{literal braces}"
print(f"{{{x}}}")             # "{10}"

# Multi-line f-strings
component = {
    "name": "nginx",
    "version": "1.25.0",
    "replicas": 3,
    "namespace": "web"
}

yaml_output = f"""
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {component['name']}
  namespace: {component['namespace']}
spec:
  replicas: {component['replicas']}
  template:
    spec:
      containers:
      - name: {component['name']}
        image: {component['name']}:{component['version']}
"""
print(yaml_output)

# Custom format support via __format__
class Duration:
    """Duration with custom formatting support."""
    
    def __init__(self, seconds: int):
        self.seconds = seconds
    
    def __format__(self, format_spec: str) -> str:
        if format_spec == 'short':
            # Short format: 1h30m
            hours, remainder = divmod(self.seconds, 3600)
            minutes, secs = divmod(remainder, 60)
            parts = []
            if hours:
                parts.append(f"{hours}h")
            if minutes:
                parts.append(f"{minutes}m")
            if secs or not parts:
                parts.append(f"{secs}s")
            return "".join(parts)
        
        elif format_spec == 'long':
            # Long format: 1 hour, 30 minutes, 0 seconds
            hours, remainder = divmod(self.seconds, 3600)
            minutes, secs = divmod(remainder, 60)
            parts = []
            if hours:
                parts.append(f"{hours} hour{'s' if hours != 1 else ''}")
            if minutes:
                parts.append(f"{minutes} minute{'s' if minutes != 1 else ''}")
            parts.append(f"{secs} second{'s' if secs != 1 else ''}")
            return ", ".join(parts)
        
        elif format_spec == 'iso':
            # ISO format: PT1H30M0S
            hours, remainder = divmod(self.seconds, 3600)
            minutes, secs = divmod(remainder, 60)
            return f"PT{hours}H{minutes}M{secs}S"
        
        else:
            # Default: total seconds
            return str(self.seconds)

# Usage
d = Duration(5430)  # 1 hour, 30 minutes, 30 seconds
print(f"{d}")         # "5430"
print(f"{d:short}")   # "1h30m30s"
print(f"{d:long}")    # "1 hour, 30 minutes, 30 seconds"
print(f"{d:iso}")     # "PT1H30M30S"

# Production pattern: Safe user message formatting
from typing import Any, Dict
import html

class SafeFormatter:
    """Format strings safely with user input."""
    
    @staticmethod
    def html_safe(template: str, **kwargs: Any) -> str:
        """Format with HTML escaping for web output."""
        escaped = {k: html.escape(str(v)) for k, v in kwargs.items()}
        return template.format(**escaped)
    
    @staticmethod
    def sql_safe(template: str, params: Dict[str, Any]) -> tuple:
        """
        Return template with placeholders and params for parameterized query.
        NEVER use format/f-strings for SQL with user input!
        """
        # Convert {name} to :name for parameterized queries
        import re
        placeholders = re.findall(r'\{(\w+)\}', template)
        sql = re.sub(r'\{(\w+)\}', r':\1', template)
        return sql, {k: params[k] for k in placeholders if k in params}

# Usage
# HTML safe
user_input = "<script>alert('xss')</script>"
safe_html = SafeFormatter.html_safe(
    "<p>Welcome, {name}!</p>",
    name=user_input
)
print(safe_html)
# <p>Welcome, &lt;script&gt;alert(&#x27;xss&#x27;)&lt;/script&gt;!</p>

# SQL safe
sql, params = SafeFormatter.sql_safe(
    "SELECT * FROM users WHERE name = {name} AND status = {status}",
    {"name": "admin'; DROP TABLE users;--", "status": "active"}
)
print(sql)     # SELECT * FROM users WHERE name = :name AND status = :status
print(params)  # Safe to pass to database execute()

# Locale-aware formatting
import locale

# Set locale (depends on system)
# locale.setlocale(locale.LC_ALL, 'de_DE.UTF-8')

value = 1234567.89

# Using 'n' format for locale-aware number
# print(f"{value:n}")  # "1.234.567,89" in German locale

# Manual formatting for specific locales
def format_currency(value: float, currency: str = "USD", locale_name: str = "en_US") -> str:
    """Format currency with locale support."""
    formats = {
        "en_US": {"symbol": "$", "decimal": ".", "thousands": ",", "position": "before"},
        "de_DE": {"symbol": "€", "decimal": ",", "thousands": ".", "position": "after"},
        "ja_JP": {"symbol": "¥", "decimal": ".", "thousands": ",", "position": "before"},
    }
    
    fmt = formats.get(locale_name, formats["en_US"])
    
    # Format number
    int_part, dec_part = f"{abs(value):.2f}".split(".")
    
    # Add thousands separator
    int_part = fmt["thousands"].join(
        [int_part[max(0, i-3):i] for i in range(len(int_part), 0, -3)][::-1]
    )
    
    formatted = f"{int_part}{fmt['decimal']}{dec_part}"
    
    if fmt["position"] == "before":
        return f"{fmt['symbol']}{formatted}"
    else:
        return f"{formatted} {fmt['symbol']}"

print(format_currency(1234567.89, locale_name="en_US"))  # "$1,234,567.89"
print(format_currency(1234567.89, locale_name="de_DE"))  # "1.234.567,89 €"
```

---

## 2.1-2.4 Collections (Lists, Tuples, Dicts, Sets) - Three Level Examples

### 🟢 Beginner Level - Basic Collection Operations

```python
# LISTS - Ordered, mutable (changeable) collections

# Creating lists
components = ["nginx", "istio", "prometheus"]
numbers = [1, 2, 3, 4, 5]
mixed = ["nginx", 1, True, 3.14]  # Can mix types
empty = []

# Accessing elements
print(components[0])    # "nginx" (first)
print(components[-1])   # "prometheus" (last)
print(components[1:3])  # ["istio", "prometheus"] (slice)

# Modifying lists
components.append("grafana")       # Add to end
components.insert(0, "haproxy")    # Add at index 0
components[0] = "traefik"          # Change element
components.remove("istio")         # Remove by value
del components[0]                  # Remove by index
popped = components.pop()          # Remove and return last

# TUPLES - Ordered, immutable (cannot change) collections

# Creating tuples
point = (10, 20)
single = (42,)  # Note: comma needed for single element!
rgb = (255, 128, 0)

# Accessing (same as lists)
print(point[0])   # 10
print(point[-1])  # 20

# Unpacking
x, y = point
print(f"x={x}, y={y}")  # x=10, y=20

# DICTIONARIES - Key-value pairs

# Creating dicts
component = {
    "name": "nginx",
    "version": "1.25.0",
    "replicas": 3
}

# Accessing values
print(component["name"])           # "nginx"
print(component.get("port", 80))   # 80 (default if key missing)

# Modifying
component["port"] = 8080           # Add new key
component["replicas"] = 5          # Update existing
del component["port"]              # Remove key

# SETS - Unordered, unique elements only

# Creating sets
unique_names = {"nginx", "nginx", "istio"}
print(unique_names)  # {"nginx", "istio"} - duplicates removed

# Set operations
set1 = {1, 2, 3}
set2 = {2, 3, 4}
print(set1 | set2)  # {1, 2, 3, 4} (union)
print(set1 & set2)  # {2, 3} (intersection)
print(set1 - set2)  # {1} (difference)
```

### 🟡 Intermediate Level - Collection Methods and Patterns

```python
# LIST METHODS AND PATTERNS

components = ["nginx", "istio", "prometheus", "grafana"]

# Sorting
components.sort()                    # Sort in place (alphabetically)
components.sort(reverse=True)        # Reverse sort
components.sort(key=len)             # Sort by length
components.sort(key=str.lower)       # Case-insensitive sort

# sorted() returns new list (doesn't modify original)
original = [3, 1, 4, 1, 5]
sorted_list = sorted(original)       # [1, 1, 3, 4, 5]
print(original)                      # [3, 1, 4, 1, 5] (unchanged)

# Finding elements
print(components.index("istio"))     # Index of first occurrence
print(components.count("nginx"))     # Count occurrences

# List operations
list1 = [1, 2, 3]
list2 = [4, 5, 6]
combined = list1 + list2             # [1, 2, 3, 4, 5, 6]
repeated = list1 * 3                 # [1, 2, 3, 1, 2, 3, 1, 2, 3]

# Copying (important!)
original = [1, 2, [3, 4]]
shallow = original.copy()            # or original[:] or list(original)
shallow[0] = 99                      # Doesn't affect original
shallow[2][0] = 99                   # DOES affect original! (nested ref)

import copy
deep = copy.deepcopy(original)       # Fully independent copy

# DICTIONARY METHODS

config = {"name": "nginx", "version": "1.25", "port": 8080}

# Getting keys, values, items
print(list(config.keys()))           # ['name', 'version', 'port']
print(list(config.values()))         # ['nginx', '1.25', 8080]
print(list(config.items()))          # [('name', 'nginx'), ...]

# Iterating
for key in config:                   # Iterate keys
    print(key)

for key, value in config.items():    # Iterate key-value pairs
    print(f"{key}: {value}")

# setdefault - get or set
namespace = config.setdefault("namespace", "default")
# If "namespace" exists, return its value
# If not, set to "default" and return "default"

# update - merge dictionaries
config.update({"port": 9090, "enabled": True})
# Or: config |= {"port": 9090}  (Python 3.9+)

# pop - remove and return
port = config.pop("port", None)      # Remove and return, None if missing

# Merge dictionaries (Python 3.9+)
defaults = {"timeout": 30, "retries": 3}
overrides = {"timeout": 60}
merged = defaults | overrides        # {'timeout': 60, 'retries': 3}

# SET OPERATIONS

installed = {"nginx", "istio", "prometheus"}
required = {"nginx", "istio", "cert-manager"}

# Set operations
all_components = installed | required      # Union
common = installed & required              # Intersection
missing = required - installed             # In required but not installed
extra = installed - required               # In installed but not required
different = installed ^ required           # In one but not both

print(f"Missing: {missing}")               # {'cert-manager'}
print(f"Extra: {extra}")                   # {'prometheus'}

# Subset/superset checks
print({"nginx"}.issubset(installed))       # True
print(installed.issuperset({"nginx"}))     # True

# Frozen set (immutable set - can be dict key)
immutable_set = frozenset(["a", "b", "c"])

# TUPLE PATTERNS

# Named tuples (better than plain tuples)
from collections import namedtuple

Component = namedtuple("Component", ["name", "version", "replicas"])
nginx = Component("nginx", "1.25.0", 3)

print(nginx.name)       # "nginx" (access by name)
print(nginx[0])         # "nginx" (access by index)
print(nginx._asdict())  # {'name': 'nginx', 'version': '1.25.0', 'replicas': 3}

# Multiple return values (tuple unpacking)
def analyze(data):
    return min(data), max(data), sum(data) / len(data)

minimum, maximum, average = analyze([1, 2, 3, 4, 5])
print(f"Min: {minimum}, Max: {maximum}, Avg: {average}")
```

### 🔴 Advanced Level - Collection Optimization and Production Patterns

```python
# ADVANCED LIST PATTERNS

from typing import List, TypeVar, Callable
from functools import reduce
import itertools

T = TypeVar('T')

# Efficient list building
# Bad: O(n²) due to string concatenation in loop
result = []
for i in range(10000):
    result.append(str(i))

# Good: Use list comprehension (faster, more Pythonic)
result = [str(i) for i in range(10000)]

# Generator for memory efficiency (lazy evaluation)
def large_range(n):
    for i in range(n):
        yield i

# Use generator when you don't need all values at once
for item in large_range(1000000):
    if item > 10:
        break

# itertools for advanced iteration
items = [1, 2, 3, 4, 5]

# Chain multiple iterables
combined = list(itertools.chain([1, 2], [3, 4], [5, 6]))
# [1, 2, 3, 4, 5, 6]

# Group consecutive items
data = [("a", 1), ("a", 2), ("b", 3), ("b", 4)]
for key, group in itertools.groupby(data, key=lambda x: x[0]):
    print(f"{key}: {list(group)}")
# a: [('a', 1), ('a', 2)]
# b: [('b', 3), ('b', 4)]

# Combinations and permutations
print(list(itertools.combinations([1, 2, 3], 2)))
# [(1, 2), (1, 3), (2, 3)]

print(list(itertools.permutations([1, 2, 3], 2)))
# [(1, 2), (1, 3), (2, 1), (2, 3), (3, 1), (3, 2)]

# ADVANCED DICTIONARY PATTERNS

from collections import defaultdict, Counter, OrderedDict

# defaultdict - auto-initialize missing keys
word_counts = defaultdict(int)
for word in ["apple", "banana", "apple", "cherry", "apple"]:
    word_counts[word] += 1  # No KeyError for new words
print(dict(word_counts))  # {'apple': 3, 'banana': 1, 'cherry': 1}

# defaultdict with list
grouped = defaultdict(list)
items = [("fruit", "apple"), ("vegetable", "carrot"), ("fruit", "banana")]
for category, item in items:
    grouped[category].append(item)
print(dict(grouped))  # {'fruit': ['apple', 'banana'], 'vegetable': ['carrot']}

# Counter - count occurrences
components = ["nginx", "nginx", "istio", "nginx", "prometheus"]
counts = Counter(components)
print(counts)                    # Counter({'nginx': 3, 'istio': 1, 'prometheus': 1})
print(counts.most_common(2))     # [('nginx', 3), ('istio', 1)]

# Dict comprehension with conditions
inventory = {
    "nginx": {"version": "1.25", "replicas": 3, "enabled": True},
    "old-service": {"version": "0.1", "replicas": 1, "enabled": False},
    "prometheus": {"version": "2.47", "replicas": 2, "enabled": True},
}

# Filter enabled components
enabled = {k: v for k, v in inventory.items() if v["enabled"]}
print(enabled.keys())  # dict_keys(['nginx', 'prometheus'])

# Transform values
versions = {k: v["version"] for k, v in inventory.items()}
print(versions)  # {'nginx': '1.25', 'old-service': '0.1', 'prometheus': '2.47'}

# Deep dictionary access pattern
def get_deep(data: dict, *keys, default=None):
    """Safely access nested dict keys."""
    for key in keys:
        if isinstance(data, dict):
            data = data.get(key)
        else:
            return default
        if data is None:
            return default
    return data

config = {
    "cluster": {
        "nodes": {
            "master": {"count": 3, "size": "large"}
        }
    }
}

print(get_deep(config, "cluster", "nodes", "master", "count"))  # 3
print(get_deep(config, "cluster", "missing", "key"))            # None
print(get_deep(config, "cluster", "missing", default=0))        # 0

# SET ADVANCED PATTERNS

# Using sets for fast lookups (O(1) average)
# Bad: O(n) lookup in list
allowed_users = ["alice", "bob", "charlie"]
if "alice" in allowed_users:  # O(n)
    pass

# Good: O(1) lookup in set
allowed_users = {"alice", "bob", "charlie"}
if "alice" in allowed_users:  # O(1)
    pass

# Set for deduplication while preserving order
def unique_ordered(items):
    """Remove duplicates while preserving order."""
    seen = set()
    result = []
    for item in items:
        if item not in seen:
            seen.add(item)
            result.append(item)
    return result

# Or use dict.fromkeys() (Python 3.7+ preserves order)
def unique_ordered_v2(items):
    return list(dict.fromkeys(items))

print(unique_ordered([3, 1, 2, 1, 3, 2, 4]))  # [3, 1, 2, 4]

# PRODUCTION COLLECTION PATTERNS

from dataclasses import dataclass, field
from typing import Dict, List, Optional, Set

@dataclass
class ComponentRegistry:
    """Thread-safe component registry pattern."""
    
    _components: Dict[str, dict] = field(default_factory=dict)
    _installed: Set[str] = field(default_factory=set)
    _dependencies: Dict[str, List[str]] = field(default_factory=lambda: defaultdict(list))
    
    def register(self, name: str, config: dict) -> None:
        """Register a component."""
        self._components[name] = config
    
    def install(self, name: str) -> bool:
        """Mark component as installed."""
        if name not in self._components:
            raise ValueError(f"Unknown component: {name}")
        
        # Check dependencies first
        for dep in self._dependencies.get(name, []):
            if dep not in self._installed:
                raise ValueError(f"Missing dependency: {dep}")
        
        self._installed.add(name)
        return True
    
    def add_dependency(self, component: str, depends_on: str) -> None:
        """Add dependency relationship."""
        self._dependencies[component].append(depends_on)
    
    def get_install_order(self, components: List[str]) -> List[str]:
        """Get correct installation order (topological sort)."""
        result = []
        visited = set()
        
        def visit(name: str):
            if name in visited:
                return
            visited.add(name)
            for dep in self._dependencies.get(name, []):
                visit(dep)
            if name in components:
                result.append(name)
        
        for comp in components:
            visit(comp)
        
        return result
    
    @property
    def installed(self) -> Set[str]:
        return self._installed.copy()
    
    @property
    def available(self) -> Set[str]:
        return set(self._components.keys())
    
    @property
    def missing(self) -> Set[str]:
        """Components not yet installed."""
        return self.available - self._installed

# Usage
registry = ComponentRegistry()

# Register components
registry.register("cert-manager", {"version": "1.14.0"})
registry.register("istio", {"version": "1.20.0"})
registry.register("nginx", {"version": "1.25.0"})

# Add dependencies
registry.add_dependency("nginx", "cert-manager")
registry.add_dependency("istio", "cert-manager")

# Get install order
order = registry.get_install_order(["nginx", "istio", "cert-manager"])
print(order)  # ['cert-manager', 'nginx', 'istio']

# Install in order
for component in order:
    registry.install(component)

print(f"Installed: {registry.installed}")
```

This continues the pattern. Let me continue with more topics in the next append to keep the content organized.


---

## 2.5 Conditional Statements - Three Level Examples

### 🟢 Beginner Level - Basic If/Else

```python
# Conditionals control which code runs based on conditions

# Basic if statement
temperature = 25

if temperature > 30:
    print("It's hot!")
# Nothing prints because 25 is not > 30

# if-else
if temperature > 30:
    print("It's hot!")
else:
    print("It's not too hot")
# Output: It's not too hot

# if-elif-else (multiple conditions)
if temperature > 30:
    print("Hot")
elif temperature > 20:
    print("Warm")  # This runs (25 > 20)
elif temperature > 10:
    print("Cool")
else:
    print("Cold")
# Output: Warm

# Comparison operators in conditions
age = 18

if age >= 18:
    print("You are an adult")

if age == 18:
    print("You just became an adult")

if age != 21:
    print("You are not 21")

# Multiple conditions with and/or
has_ticket = True
has_id = True

if has_ticket and has_id:
    print("You can enter")

if not has_ticket:
    print("You need a ticket")

# Checking membership
components = ["nginx", "istio", "prometheus"]

if "nginx" in components:
    print("nginx is installed")

if "kafka" not in components:
    print("kafka is not installed")
```

### 🟡 Intermediate Level - Complex Conditions and Patterns

```python
# Combining multiple conditions
user_role = "admin"
is_active = True
has_mfa = True

# Multiple AND conditions
if user_role == "admin" and is_active and has_mfa:
    print("Full admin access granted")

# OR conditions
if user_role == "admin" or user_role == "superuser":
    print("Elevated privileges")

# Combining AND and OR (use parentheses for clarity!)
if (user_role == "admin" or user_role == "superuser") and is_active:
    print("Active elevated user")

# Ternary operator (conditional expression)
# value_if_true if condition else value_if_false
status = "active" if is_active else "inactive"
print(f"User status: {status}")

# Ternary with function calls
def get_message(success):
    return "Success!" if success else "Failed!"

print(get_message(True))   # Success!
print(get_message(False))  # Failed!

# Nested ternary (avoid if too complex!)
score = 85
grade = "A" if score >= 90 else "B" if score >= 80 else "C" if score >= 70 else "F"
print(f"Grade: {grade}")  # B

# Better: Use if-elif for clarity
def get_grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    else:
        return "F"

# Truthy/Falsy values in conditions
# Falsy: False, None, 0, 0.0, "", [], {}, set()
# Truthy: Everything else

config = {"name": "nginx"}

# Check if dict has content
if config:
    print("Config has data")

# Check if string is not empty
name = "nginx"
if name:
    print(f"Name is: {name}")

# Common pattern: Default value
user_name = None
display_name = user_name if user_name else "Anonymous"
# Or: display_name = user_name or "Anonymous"

# Using any() and all()
conditions = [True, True, False, True]

if any(conditions):
    print("At least one is True")  # Runs

if all(conditions):
    print("All are True")  # Doesn't run

# Practical example
components = [
    {"name": "nginx", "healthy": True},
    {"name": "istio", "healthy": True},
    {"name": "prometheus", "healthy": False},
]

if all(c["healthy"] for c in components):
    print("All components healthy")
else:
    unhealthy = [c["name"] for c in components if not c["healthy"]]
    print(f"Unhealthy: {unhealthy}")  # Unhealthy: ['prometheus']
```

### 🔴 Advanced Level - Pattern Matching and Guard Clauses

```python
# Match statement (Python 3.10+) - Structural Pattern Matching

def handle_response(response):
    """Handle different response types."""
    match response:
        case {"status": 200, "data": data}:
            return f"Success: {data}"
        
        case {"status": 404}:
            return "Not found"
        
        case {"status": status} if status >= 500:
            return f"Server error: {status}"
        
        case {"status": status}:
            return f"HTTP {status}"
        
        case None:
            return "No response"
        
        case _:
            return "Unknown response format"

# Usage
print(handle_response({"status": 200, "data": "OK"}))  # Success: OK
print(handle_response({"status": 404}))                 # Not found
print(handle_response({"status": 503}))                 # Server error: 503

# Pattern matching with sequences
def describe_sequence(seq):
    match seq:
        case []:
            return "Empty sequence"
        case [single]:
            return f"Single element: {single}"
        case [first, second]:
            return f"Pair: {first} and {second}"
        case [first, *middle, last]:
            return f"Sequence from {first} to {last} with {len(middle)} in between"

print(describe_sequence([]))           # Empty sequence
print(describe_sequence([1]))          # Single element: 1
print(describe_sequence([1, 2]))       # Pair: 1 and 2
print(describe_sequence([1, 2, 3, 4])) # Sequence from 1 to 4 with 2 in between

# Pattern matching with classes
from dataclasses import dataclass

@dataclass
class Point:
    x: float
    y: float

@dataclass
class Circle:
    center: Point
    radius: float

@dataclass
class Rectangle:
    top_left: Point
    width: float
    height: float

def describe_shape(shape):
    match shape:
        case Circle(center=Point(x=0, y=0), radius=r):
            return f"Circle at origin with radius {r}"
        case Circle(center=c, radius=r):
            return f"Circle at ({c.x}, {c.y}) with radius {r}"
        case Rectangle(width=w, height=h) if w == h:
            return f"Square with side {w}"
        case Rectangle(width=w, height=h):
            return f"Rectangle {w}x{h}"
        case _:
            return "Unknown shape"

# Guard clauses pattern (early return)
def process_deployment(deployment: dict) -> str:
    """Process deployment with guard clauses for validation."""
    
    # Guard: Check if deployment exists
    if not deployment:
        return "Error: No deployment data"
    
    # Guard: Check required fields
    if "name" not in deployment:
        return "Error: Missing name"
    
    if "replicas" not in deployment:
        return "Error: Missing replicas"
    
    # Guard: Validate values
    if deployment["replicas"] < 1:
        return "Error: Replicas must be >= 1"
    
    if deployment["replicas"] > 100:
        return "Error: Replicas cannot exceed 100"
    
    # Main logic (only reached if all guards pass)
    name = deployment["name"]
    replicas = deployment["replicas"]
    
    return f"Deploying {name} with {replicas} replicas"

# Without guard clauses (harder to read):
def process_deployment_nested(deployment: dict) -> str:
    if deployment:
        if "name" in deployment:
            if "replicas" in deployment:
                if deployment["replicas"] >= 1:
                    if deployment["replicas"] <= 100:
                        return f"Deploying {deployment['name']}"
                    else:
                        return "Error: Too many replicas"
                else:
                    return "Error: Not enough replicas"
            else:
                return "Error: Missing replicas"
        else:
            return "Error: Missing name"
    else:
        return "Error: No data"

# Conditional expressions in comprehensions
components = [
    {"name": "nginx", "enabled": True, "replicas": 3},
    {"name": "istio", "enabled": False, "replicas": 2},
    {"name": "prometheus", "enabled": True, "replicas": 1},
]

# Filter and transform
active = [
    f"{c['name']} ({c['replicas']} replicas)"
    for c in components
    if c["enabled"]
]
print(active)  # ['nginx (3 replicas)', 'prometheus (1 replicas)']

# Conditional value in comprehension
status = [
    f"{c['name']}: {'active' if c['enabled'] else 'disabled'}"
    for c in components
]
print(status)
# ['nginx: active', 'istio: disabled', 'prometheus: active']

# Production pattern: Feature flags
from typing import Dict, Any, Callable

class FeatureFlags:
    """Feature flag system with conditional execution."""
    
    def __init__(self, flags: Dict[str, bool]):
        self._flags = flags
    
    def is_enabled(self, flag: str) -> bool:
        return self._flags.get(flag, False)
    
    def when_enabled(self, flag: str) -> Callable:
        """Decorator to conditionally enable functions."""
        def decorator(func: Callable) -> Callable:
            def wrapper(*args, **kwargs):
                if self.is_enabled(flag):
                    return func(*args, **kwargs)
                return None
            return wrapper
        return decorator
    
    def execute_if(self, flag: str, func: Callable, *args, **kwargs) -> Any:
        """Execute function only if flag is enabled."""
        if self.is_enabled(flag):
            return func(*args, **kwargs)
        return None

# Usage
features = FeatureFlags({
    "new_ui": True,
    "beta_api": False,
    "dark_mode": True,
})

@features.when_enabled("new_ui")
def render_new_ui():
    return "New UI rendered"

@features.when_enabled("beta_api")
def use_beta_api():
    return "Using beta API"

print(render_new_ui())   # "New UI rendered"
print(use_beta_api())    # None (disabled)
```

---

## 2.6-2.8 Loops and Comprehensions - Three Level Examples

### 🟢 Beginner Level - Basic Loops

```python
# FOR LOOPS - iterate over sequences

# Loop through a list
components = ["nginx", "istio", "prometheus"]

for component in components:
    print(f"Installing {component}")
# Installing nginx
# Installing istio
# Installing prometheus

# Loop through numbers with range()
for i in range(5):  # 0, 1, 2, 3, 4
    print(i)

for i in range(2, 6):  # 2, 3, 4, 5
    print(i)

for i in range(0, 10, 2):  # 0, 2, 4, 6, 8 (step of 2)
    print(i)

# Get index with enumerate()
for index, component in enumerate(components):
    print(f"{index}: {component}")
# 0: nginx
# 1: istio
# 2: prometheus

# Start enumeration from 1
for num, component in enumerate(components, start=1):
    print(f"{num}. {component}")
# 1. nginx
# 2. istio
# 3. prometheus

# WHILE LOOPS - repeat while condition is true

count = 0
while count < 5:
    print(count)
    count += 1  # Don't forget to update!
# 0, 1, 2, 3, 4

# break - exit loop early
for i in range(10):
    if i == 5:
        break  # Stop at 5
    print(i)
# 0, 1, 2, 3, 4

# continue - skip to next iteration
for i in range(5):
    if i == 2:
        continue  # Skip 2
    print(i)
# 0, 1, 3, 4

# LIST COMPREHENSIONS - compact way to create lists

# Traditional way
squares = []
for x in range(5):
    squares.append(x ** 2)
# [0, 1, 4, 9, 16]

# List comprehension (same result)
squares = [x ** 2 for x in range(5)]
# [0, 1, 4, 9, 16]

# With filter condition
evens = [x for x in range(10) if x % 2 == 0]
# [0, 2, 4, 6, 8]
```

### 🟡 Intermediate Level - Loop Patterns and Techniques

```python
# MULTIPLE SEQUENCES with zip()
names = ["nginx", "istio", "prometheus"]
versions = ["1.25", "1.20", "2.47"]

for name, version in zip(names, versions):
    print(f"{name}: {version}")
# nginx: 1.25
# istio: 1.20
# prometheus: 2.47

# zip with different lengths (stops at shortest)
a = [1, 2, 3, 4, 5]
b = ["a", "b", "c"]
for x, y in zip(a, b):
    print(x, y)  # Only 3 pairs

# Use zip_longest for all elements
from itertools import zip_longest
for x, y in zip_longest(a, b, fillvalue="-"):
    print(x, y)  # 5 pairs, missing filled with "-"

# DICTIONARY ITERATION
config = {"name": "nginx", "version": "1.25", "replicas": 3}

# Keys only (default)
for key in config:
    print(key)

# Values only
for value in config.values():
    print(value)

# Key-value pairs
for key, value in config.items():
    print(f"{key}: {value}")

# LOOP ELSE CLAUSE
# Runs if loop completes without break

for component in components:
    if component == "kafka":
        print("Found Kafka!")
        break
else:
    print("Kafka not found")  # This runs (no break occurred)

# Practical use: Search with confirmation
def find_component(name, components):
    for c in components:
        if c["name"] == name:
            return c
    else:
        # Only runs if not found
        return None

# NESTED LOOPS
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

for row in matrix:
    for cell in row:
        print(cell, end=" ")
    print()  # New line after each row
# 1 2 3
# 4 5 6
# 7 8 9

# Flatten with comprehension
flat = [cell for row in matrix for cell in row]
# [1, 2, 3, 4, 5, 6, 7, 8, 9]

# COMPREHENSION VARIATIONS

# Dict comprehension
names = ["nginx", "istio", "prometheus"]
lengths = {name: len(name) for name in names}
# {'nginx': 5, 'istio': 5, 'prometheus': 10}

# Set comprehension
numbers = [1, 2, 2, 3, 3, 3]
unique_squares = {x ** 2 for x in numbers}
# {1, 4, 9}

# Generator expression (memory efficient)
# Use () instead of [] - creates generator, not list
sum_of_squares = sum(x ** 2 for x in range(1000000))
# Doesn't create list of 1 million items in memory!

# Conditional in comprehension
# if at end = filter
evens = [x for x in range(10) if x % 2 == 0]

# if-else in expression = transform
labels = ["even" if x % 2 == 0 else "odd" for x in range(5)]
# ['even', 'odd', 'even', 'odd', 'even']

# WHILE LOOP PATTERNS

# Retry pattern
max_retries = 3
attempt = 0
success = False

while attempt < max_retries and not success:
    attempt += 1
    print(f"Attempt {attempt}")
    # success = try_operation()
    if attempt == 2:
        success = True

# Infinite loop with break
while True:
    user_input = input("Enter command (quit to exit): ")
    if user_input.lower() == "quit":
        break
    print(f"Processing: {user_input}")

# Sentinel value pattern
def read_until_empty():
    items = []
    while (item := input("Enter item (empty to stop): ")):
        items.append(item)
    return items
```

### 🔴 Advanced Level - Iterators, Generators, and Production Patterns

```python
# UNDERSTANDING ITERATORS

# Any iterable can be used in for loops
# Iterable: has __iter__() method
# Iterator: has __next__() method

# Manual iteration
components = ["nginx", "istio", "prometheus"]
iterator = iter(components)

print(next(iterator))  # nginx
print(next(iterator))  # istio
print(next(iterator))  # prometheus
# print(next(iterator))  # StopIteration error!

# CUSTOM ITERATOR
class ComponentIterator:
    """Iterator that yields component names."""
    
    def __init__(self, components):
        self.components = components
        self.index = 0
    
    def __iter__(self):
        return self
    
    def __next__(self):
        if self.index >= len(self.components):
            raise StopIteration
        component = self.components[self.index]
        self.index += 1
        return component

# GENERATORS - Easier way to create iterators

def component_generator(components):
    """Generator function - uses yield."""
    for component in components:
        yield component["name"]

components = [
    {"name": "nginx", "version": "1.25"},
    {"name": "istio", "version": "1.20"},
]

for name in component_generator(components):
    print(name)

# Generator with filtering
def active_components(components):
    """Yield only enabled components."""
    for c in components:
        if c.get("enabled", True):
            yield c

# Generator for large data (memory efficient)
def read_large_file_lines(filepath):
    """Read file line by line without loading entire file."""
    with open(filepath, 'r') as f:
        for line in f:
            yield line.strip()

# Generator expression vs list comprehension
# List: [x**2 for x in range(1000000)]  # Creates 1M item list
# Generator: (x**2 for x in range(1000000))  # Lazy, uses O(1) memory

# ADVANCED COMPREHENSION PATTERNS

# Walrus operator in comprehensions (Python 3.8+)
# Process and filter in one pass
data = ["  nginx  ", "", "  istio  ", "  ", "prometheus"]

# Clean and filter empty
cleaned = [c for s in data if (c := s.strip())]
# ['nginx', 'istio', 'prometheus']

# Multiple conditions
components = [
    {"name": "nginx", "cpu": 0.5, "memory": 128, "enabled": True},
    {"name": "istio", "cpu": 1.0, "memory": 256, "enabled": True},
    {"name": "old-svc", "cpu": 0.1, "memory": 64, "enabled": False},
    {"name": "heavy", "cpu": 4.0, "memory": 2048, "enabled": True},
]

# Multiple filter conditions
light_active = [
    c["name"]
    for c in components
    if c["enabled"]
    if c["cpu"] < 1.0
    if c["memory"] < 200
]
# ['nginx']

# Nested comprehension with condition
matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
# Get even numbers from all rows
evens = [
    num
    for row in matrix
    for num in row
    if num % 2 == 0
]
# [2, 4, 6, 8]

# ITERTOOLS FOR ADVANCED ITERATION
from itertools import (
    chain, cycle, repeat, 
    islice, takewhile, dropwhile,
    groupby, combinations, permutations,
    accumulate, starmap
)

# chain - combine iterables
all_items = list(chain([1, 2], [3, 4], [5, 6]))
# [1, 2, 3, 4, 5, 6]

# cycle - infinite cycling (use with islice!)
cycler = cycle(['A', 'B', 'C'])
first_7 = list(islice(cycler, 7))
# ['A', 'B', 'C', 'A', 'B', 'C', 'A']

# takewhile / dropwhile - conditional iteration
numbers = [2, 4, 6, 7, 8, 10]
before_odd = list(takewhile(lambda x: x % 2 == 0, numbers))
# [2, 4, 6] (stops at first odd)

after_first_odd = list(dropwhile(lambda x: x % 2 == 0, numbers))
# [7, 8, 10] (starts after first non-matching)

# groupby - group consecutive items
data = [
    ("web", "nginx"), ("web", "apache"),
    ("db", "postgres"), ("db", "mysql"),
    ("cache", "redis")
]

# Must be sorted by key first!
data.sort(key=lambda x: x[0])

for category, items in groupby(data, key=lambda x: x[0]):
    print(f"{category}: {[i[1] for i in items]}")
# cache: ['redis']
# db: ['postgres', 'mysql']
# web: ['nginx', 'apache']

# accumulate - running totals
from itertools import accumulate
nums = [1, 2, 3, 4, 5]
running_sum = list(accumulate(nums))
# [1, 3, 6, 10, 15]

running_max = list(accumulate(nums, max))
# [1, 2, 3, 4, 5]

# PRODUCTION PATTERNS

# Batch processing generator
def batch(iterable, size):
    """Yield successive batches of specified size."""
    iterator = iter(iterable)
    while True:
        batch_items = list(islice(iterator, size))
        if not batch_items:
            return
        yield batch_items

items = list(range(10))
for b in batch(items, 3):
    print(b)
# [0, 1, 2]
# [3, 4, 5]
# [6, 7, 8]
# [9]

# Progress-reporting iterator
def with_progress(iterable, total=None, prefix="Processing"):
    """Wrap iterable with progress reporting."""
    if total is None:
        try:
            total = len(iterable)
        except TypeError:
            total = "?"
    
    for i, item in enumerate(iterable, 1):
        print(f"\r{prefix}: {i}/{total}", end="", flush=True)
        yield item
    print()  # New line at end

# Usage
for item in with_progress(range(100), prefix="Deploying"):
    # process item
    pass

# Parallel-safe iteration pattern
from typing import Iterator, TypeVar, Generic
from threading import Lock

T = TypeVar('T')

class ThreadSafeIterator(Generic[T]):
    """Thread-safe wrapper for iterators."""
    
    def __init__(self, iterator: Iterator[T]):
        self._iterator = iterator
        self._lock = Lock()
    
    def __iter__(self):
        return self
    
    def __next__(self) -> T:
        with self._lock:
            return next(self._iterator)

# Retry loop with exponential backoff
import time
from typing import Callable, TypeVar

T = TypeVar('T')

def retry_with_backoff(
    func: Callable[[], T],
    max_retries: int = 3,
    base_delay: float = 1.0,
    max_delay: float = 60.0,
) -> T:
    """Retry function with exponential backoff."""
    last_exception = None
    
    for attempt in range(max_retries):
        try:
            return func()
        except Exception as e:
            last_exception = e
            if attempt < max_retries - 1:
                delay = min(base_delay * (2 ** attempt), max_delay)
                print(f"Attempt {attempt + 1} failed, retrying in {delay}s...")
                time.sleep(delay)
    
    raise last_exception
```

---

## 3.1-3.9 Functions and Exceptions - Three Level Examples

### 🟢 Beginner Level - Basic Functions

```python
# DEFINING FUNCTIONS

# Simple function - no parameters, no return
def say_hello():
    """Greet the user."""  # Docstring
    print("Hello!")

say_hello()  # Call the function

# Function with parameter
def greet(name):
    """Greet someone by name."""
    print(f"Hello, {name}!")

greet("Alice")  # Hello, Alice!

# Function with return value
def add(a, b):
    """Add two numbers and return the result."""
    return a + b

result = add(3, 5)
print(result)  # 8

# Multiple parameters
def create_message(name, action, component):
    return f"{name} is {action} {component}"

msg = create_message("Admin", "installing", "nginx")
print(msg)  # Admin is installing nginx

# Default parameter values
def deploy(component, replicas=1):
    """Deploy component with optional replicas."""
    print(f"Deploying {component} with {replicas} replicas")

deploy("nginx")        # Uses default replicas=1
deploy("nginx", 3)     # Uses replicas=3
deploy("nginx", replicas=5)  # Keyword argument

# BASIC EXCEPTION HANDLING

# try-except catches errors
try:
    result = 10 / 0
except ZeroDivisionError:
    print("Cannot divide by zero!")

# Catch and use the error
try:
    value = int("not a number")
except ValueError as e:
    print(f"Error: {e}")

# Multiple except blocks
try:
    # some code
    value = int(input("Enter a number: "))
    result = 10 / value
except ValueError:
    print("That's not a valid number")
except ZeroDivisionError:
    print("Cannot divide by zero")

# finally - always runs
try:
    file = open("data.txt")
    data = file.read()
except FileNotFoundError:
    print("File not found")
finally:
    print("Cleanup completed")  # Always runs
```

### 🟡 Intermediate Level - Advanced Functions and Exception Patterns

```python
# FUNCTION PARAMETERS

# *args - Accept any number of positional arguments
def print_all(*args):
    """Print all arguments."""
    for arg in args:
        print(arg)

print_all("nginx", "istio", "prometheus")

# **kwargs - Accept any number of keyword arguments
def print_config(**kwargs):
    """Print configuration as key-value pairs."""
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_config(name="nginx", version="1.25", replicas=3)

# Combined: regular, *args, **kwargs
def deploy(environment, *components, **options):
    print(f"Environment: {environment}")
    print(f"Components: {components}")
    print(f"Options: {options}")

deploy("prod", "nginx", "istio", dry_run=True, timeout=30)

# Keyword-only arguments (after *)
def configure(name, *, timeout=30, retries=3):
    """timeout and retries MUST be passed as keywords."""
    print(f"{name}: timeout={timeout}, retries={retries}")

configure("nginx", timeout=60)  # OK
# configure("nginx", 60)  # Error! timeout is keyword-only

# Positional-only arguments (before /) - Python 3.8+
def greet(name, /):
    """name MUST be passed as positional."""
    print(f"Hello, {name}")

greet("Alice")  # OK
# greet(name="Alice")  # Error! name is positional-only

# TYPE HINTS
from typing import List, Dict, Optional, Union

def get_component(name: str) -> Optional[Dict[str, str]]:
    """Get component by name, return None if not found."""
    components = {"nginx": {"version": "1.25"}}
    return components.get(name)

def process_items(items: List[str]) -> List[str]:
    """Process list of items."""
    return [item.upper() for item in items]

def handle_value(value: Union[str, int]) -> str:
    """Handle string or integer value."""
    return str(value)

# LAMBDA FUNCTIONS

# Regular function
def double(x):
    return x * 2

# Equivalent lambda
double = lambda x: x * 2

# Common use: sorting
components = [
    {"name": "nginx", "priority": 2},
    {"name": "istio", "priority": 1},
    {"name": "prometheus", "priority": 3},
]

# Sort by priority
sorted_components = sorted(components, key=lambda c: c["priority"])

# ADVANCED EXCEPTION HANDLING

# Catch multiple exception types
try:
    # some operation
    pass
except (ValueError, TypeError) as e:
    print(f"Value or type error: {e}")

# Re-raise exception
try:
    result = risky_operation()
except Exception as e:
    print(f"Error occurred: {e}")
    raise  # Re-raise the same exception

# Raise new exception with cause
try:
    value = int("bad")
except ValueError as e:
    raise RuntimeError("Configuration failed") from e

# else clause - runs if no exception
try:
    result = 10 / 2
except ZeroDivisionError:
    print("Division error")
else:
    print(f"Success: {result}")  # Runs: Success: 5.0

# CUSTOM EXCEPTIONS

class ComponentError(Exception):
    """Base exception for component errors."""
    pass

class ComponentNotFoundError(ComponentError):
    """Raised when component is not found."""
    def __init__(self, component_name: str):
        self.component_name = component_name
        super().__init__(f"Component not found: {component_name}")

# Using custom exceptions
def get_component(name: str) -> dict:
    components = {"nginx": {"version": "1.25"}}
    if name not in components:
        raise ComponentNotFoundError(name)
    return components[name]

try:
    comp = get_component("missing")
except ComponentNotFoundError as e:
    print(f"Error: {e.component_name} not found")
```

### 🔴 Advanced Level - Decorators, Closures, and Production Patterns

```python
# CLOSURES - Functions that remember their environment

def make_multiplier(factor):
    """Return a function that multiplies by factor."""
    def multiplier(x):
        return x * factor  # 'factor' is captured from outer scope
    return multiplier

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(5))  # 10
print(triple(5))  # 15

# Practical closure: Counter
def make_counter(start=0):
    """Return a counter function."""
    count = start
    
    def counter():
        nonlocal count
        count += 1
        return count
    
    return counter

counter = make_counter(10)
print(counter())  # 11
print(counter())  # 12

# DECORATORS - Modify function behavior

import functools
import time
from typing import Callable, TypeVar

T = TypeVar('T')

# Basic decorator
def log_calls(func):
    """Log function calls."""
    @functools.wraps(func)  # Preserve function metadata
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        result = func(*args, **kwargs)
        print(f"{func.__name__} returned {result}")
        return result
    return wrapper

@log_calls
def add(a, b):
    return a + b

add(3, 5)
# Calling add
# add returned 8

# Decorator with arguments
def retry(max_attempts: int = 3, delay: float = 1.0):
    """Retry decorator with configurable attempts."""
    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last_exception = e
                    if attempt < max_attempts - 1:
                        time.sleep(delay)
            raise last_exception
        return wrapper
    return decorator

@retry(max_attempts=3, delay=0.5)
def fetch_data(url):
    """Fetch data with automatic retry."""
    # API call that might fail
    pass

# Timing decorator
def timed(func: Callable) -> Callable:
    """Measure function execution time."""
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__} took {elapsed:.4f} seconds")
        return result
    return wrapper

# Caching decorator
def cached(func: Callable) -> Callable:
    """Cache function results."""
    cache = {}
    
    @functools.wraps(func)
    def wrapper(*args):
        if args not in cache:
            cache[args] = func(*args)
        return cache[args]
    return wrapper

# Or use built-in
from functools import lru_cache

@lru_cache(maxsize=128)
def expensive_computation(n):
    """Cached expensive computation."""
    time.sleep(1)  # Simulate slow operation
    return n ** 2

# CONTEXT MANAGERS with functions

from contextlib import contextmanager

@contextmanager
def timer(name: str):
    """Context manager to time a block of code."""
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = time.perf_counter() - start
        print(f"{name}: {elapsed:.4f} seconds")

# Usage
with timer("Data processing"):
    # Code to time
    time.sleep(0.5)
# Data processing: 0.5001 seconds

@contextmanager
def temporary_env(**env_vars):
    """Temporarily set environment variables."""
    import os
    original = {}
    
    # Save and set
    for key, value in env_vars.items():
        original[key] = os.environ.get(key)
        os.environ[key] = value
    
    try:
        yield
    finally:
        # Restore
        for key, value in original.items():
            if value is None:
                os.environ.pop(key, None)
            else:
                os.environ[key] = value

# PRODUCTION EXCEPTION PATTERNS

from dataclasses import dataclass
from typing import Optional, Dict, Any
from enum import Enum
import traceback

class ErrorCode(Enum):
    VALIDATION_ERROR = "VALIDATION_ERROR"
    NOT_FOUND = "NOT_FOUND"
    PERMISSION_DENIED = "PERMISSION_DENIED"
    INTERNAL_ERROR = "INTERNAL_ERROR"
    TIMEOUT = "TIMEOUT"

@dataclass
class ApplicationError(Exception):
    """Structured application error."""
    code: ErrorCode
    message: str
    details: Optional[Dict[str, Any]] = None
    cause: Optional[Exception] = None
    
    def __str__(self):
        return f"[{self.code.value}] {self.message}"
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert to API response format."""
        result = {
            "error": {
                "code": self.code.value,
                "message": self.message,
            }
        }
        if self.details:
            result["error"]["details"] = self.details
        return result

class ValidationError(ApplicationError):
    """Validation error with field details."""
    def __init__(self, message: str, field: str = None, **kwargs):
        super().__init__(
            code=ErrorCode.VALIDATION_ERROR,
            message=message,
            details={"field": field} if field else None,
            **kwargs
        )

class NotFoundError(ApplicationError):
    """Resource not found error."""
    def __init__(self, resource_type: str, resource_id: str):
        super().__init__(
            code=ErrorCode.NOT_FOUND,
            message=f"{resource_type} not found: {resource_id}",
            details={"resource_type": resource_type, "resource_id": resource_id}
        )

# Error handling decorator
def handle_errors(func: Callable) -> Callable:
    """Convert exceptions to ApplicationError."""
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        try:
            return func(*args, **kwargs)
        except ApplicationError:
            raise  # Already an ApplicationError
        except FileNotFoundError as e:
            raise NotFoundError("file", str(e.filename)) from e
        except ValueError as e:
            raise ValidationError(str(e)) from e
        except Exception as e:
            raise ApplicationError(
                code=ErrorCode.INTERNAL_ERROR,
                message="An unexpected error occurred",
                cause=e
            ) from e
    return wrapper

# Usage
@handle_errors
def process_config(path: str) -> dict:
    """Process configuration file."""
    with open(path) as f:
        return json.load(f)

# DEPENDENCY INJECTION PATTERN

from typing import Protocol, runtime_checkable

@runtime_checkable
class Logger(Protocol):
    def info(self, message: str) -> None: ...
    def error(self, message: str) -> None: ...

@runtime_checkable
class ConfigProvider(Protocol):
    def get(self, key: str, default: Any = None) -> Any: ...

class ComponentManager:
    """Component manager with dependency injection."""
    
    def __init__(
        self,
        logger: Logger,
        config: ConfigProvider,
    ):
        self._logger = logger
        self._config = config
    
    def deploy(self, name: str) -> bool:
        """Deploy a component."""
        self._logger.info(f"Deploying {name}")
        
        timeout = self._config.get("deploy_timeout", 300)
        
        try:
            # Deployment logic here
            self._logger.info(f"Successfully deployed {name}")
            return True
        except Exception as e:
            self._logger.error(f"Failed to deploy {name}: {e}")
            return False

# This design allows easy testing with mock implementations
```

---

# 🏁 Phase 1 Complete Examples Summary

You now have three levels of examples for every Phase 1 topic:

| Topic | Beginner | Intermediate | Advanced |
|-------|----------|--------------|----------|
| Variables | Basic assignment, naming | Multiple assignment, augmented operators | Scope, namespaces, closures |
| Data Types | int, float, str, bool, None | Type conversion, truthiness | Type system, protocols |
| Type Conversion | int(), str(), float() | Safe conversion, edge cases | Custom converters, production patterns |
| Operators | Arithmetic, comparison, logical | Precedence, short-circuit | Custom operators, walrus operator |
| Strings | Basic operations, methods | Slicing, formatting | Unicode, templates, production patterns |
| String Formatting | f-strings basics | Format specs, alignment | Custom __format__, localization |
| Collections | Lists, tuples, dicts, sets | Methods, comprehensions | Itertools, production patterns |
| Conditionals | if/elif/else | Ternary, any/all | Pattern matching, guard clauses |
| Loops | for, while, break, continue | zip, enumerate, comprehensions | Generators, itertools |
| Functions | Definition, parameters, return | *args, **kwargs, type hints | Decorators, closures |
| Exceptions | try/except/finally | Custom exceptions, raise | Error hierarchies, patterns |

**Next:** Continue to [Phase 2 - Data Handling](./phase-2-data-handling.md) for YAML, JSON, file I/O, and more!
