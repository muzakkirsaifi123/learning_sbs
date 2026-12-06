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
