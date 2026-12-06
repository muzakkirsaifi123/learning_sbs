# Phase 2: Data Handling & File I/O
## Duration: 4 Weeks | Difficulty: ⭐⭐ Intermediate

[⬅️ Back to Roadmap](./README.md) | [📝 Phase 2 Exercises](./exercises/phase-2/README.md)

---

# 📚 TOPICS TO SEARCH & STUDY (Notebook Reference)

Before diving into the detailed content below, here are **all the topics** covered in this phase. Use this as a checklist to search online and write notes in your notebook. Each topic links to its exercise for practice!

## Week 1 Topics Checklist

### File I/O Advanced → [Exercise 2.3](./exercises/phase-2/README.md#exercise-23-file-reading-patterns)
- [ ] File modes in detail (r, w, a, x, b, t, +)
- [ ] Binary vs text mode
- [ ] File encoding (UTF-8, ASCII, Latin-1)
- [ ] Handling encoding errors
- [ ] Reading large files efficiently
- [ ] Reading file line by line (memory efficient)
- [ ] File buffering
- [ ] File position with seek() and tell()
- [ ] Truncating files
- [ ] File locking concepts
- [ ] Temporary files (tempfile module)
- [ ] Context managers for files (with statement)
- [ ] Multiple files with single with statement

### pathlib Module → [Exercise 2.1](./exercises/phase-2/README.md#exercise-21-pathlib-basics), [Exercise 2.2](./exercises/phase-2/README.md#exercise-22-directory-operations)
- [ ] Path object creation
- [ ] Path.cwd() - current working directory
- [ ] Path.home() - home directory
- [ ] Path parts: .parent, .name, .stem, .suffix
- [ ] Path.exists() - check existence
- [ ] Path.is_file(), Path.is_dir()
- [ ] Path.mkdir() - creating directories
- [ ] Path.rmdir(), Path.unlink() - removing
- [ ] Path.rename() - renaming files
- [ ] Path.glob() - pattern matching
- [ ] Path.rglob() - recursive glob
- [ ] Path.iterdir() - listing directory contents
- [ ] Path.read_text(), Path.write_text()
- [ ] Path.read_bytes(), Path.write_bytes()
- [ ] Path.resolve() - absolute path
- [ ] Path.relative_to() - relative paths
- [ ] Joining paths with /  operator
- [ ] Path.stat() - file statistics

### os Module → [Exercise 2.5](./exercises/phase-2/README.md#exercise-25-environment-variables)
- [ ] os.getcwd() - current directory
- [ ] os.chdir() - change directory
- [ ] os.listdir() - list directory
- [ ] os.mkdir(), os.makedirs()
- [ ] os.remove(), os.rmdir()
- [ ] os.rename(), os.replace()
- [ ] os.path.join() - joining paths
- [ ] os.path.exists(), os.path.isfile(), os.path.isdir()
- [ ] os.path.basename(), os.path.dirname()
- [ ] os.path.splitext() - split extension
- [ ] os.path.getsize() - file size
- [ ] os.environ - environment variables
- [ ] os.getenv() - get environment variable
- [ ] os.walk() - recursive directory traversal
- [ ] os vs pathlib comparison

### shutil Module → [Exercise 2.2](./exercises/phase-2/README.md#exercise-22-directory-operations)
- [ ] shutil.copy() - copy file
- [ ] shutil.copy2() - copy with metadata
- [ ] shutil.copytree() - copy directory tree
- [ ] shutil.move() - move files/directories
- [ ] shutil.rmtree() - remove directory tree
- [ ] shutil.make_archive() - create archives
- [ ] shutil.unpack_archive() - extract archives
- [ ] shutil.disk_usage() - disk statistics

### Glob Patterns → [Exercise 2.4](./exercises/phase-2/README.md#exercise-24-glob-patterns)
- [ ] glob.glob() - find files
- [ ] glob.iglob() - iterator version
- [ ] ** for recursive matching
- [ ] * for any characters
- [ ] ? for single character
- [ ] [abc] for character classes

## Week 2 Topics Checklist

### YAML Fundamentals → [Exercise 2.6](./exercises/phase-2/README.md#exercise-26-basic-yaml-operations), [Exercise 2.7](./exercises/phase-2/README.md#exercise-27-yaml-manipulation)
- [ ] What is YAML? (YAML Ain't Markup Language)
- [ ] YAML vs JSON vs XML comparison
- [ ] YAML basic syntax
- [ ] YAML scalars (strings, numbers, booleans, null)
- [ ] YAML strings (plain, quoted, literal, folded)
- [ ] Literal block scalar (|)
- [ ] Folded block scalar (>)
- [ ] YAML lists/sequences (- syntax)
- [ ] YAML dictionaries/mappings (key: value)
- [ ] Nested structures in YAML
- [ ] YAML anchors (&) and aliases (*)
- [ ] YAML merge key (<<)
- [ ] Multi-document YAML (---)
- [ ] YAML comments (#)
- [ ] YAML indentation rules
- [ ] Common YAML errors and debugging

### ruamel.yaml Library → [Exercise 2.6](./exercises/phase-2/README.md#exercise-26-basic-yaml-operations), [Exercise 2.8](./exercises/phase-2/README.md#exercise-28-safe-nested-access)
- [ ] Why ruamel.yaml over PyYAML?
- [ ] Installing ruamel.yaml
- [ ] YAML() instance creation
- [ ] Round-trip loading (preserves comments)
- [ ] yaml.load() - loading YAML
- [ ] yaml.dump() - writing YAML
- [ ] Loading from file vs string
- [ ] Dumping to file vs string
- [ ] CommentedMap and CommentedSeq
- [ ] Preserving order in dictionaries
- [ ] Preserving comments
- [ ] Preserving formatting/style
- [ ] Safe loading
- [ ] Multi-document handling
- [ ] Custom representers
- [ ] Custom constructors

### Environment Variable Resolution → [Exercise 2.9](./exercises/phase-2/README.md#exercise-29-env-var-resolution)
- [ ] ${VAR} pattern recognition
- [ ] re.sub for replacement
- [ ] Recursive resolution in nested dicts
- [ ] Default values handling
- [ ] Workspace patterns from sbcp_platform_utils

## Week 3 Topics Checklist

### JSON Fundamentals → [Exercise 2.10](./exercises/phase-2/README.md#exercise-210-json-operations)
- [ ] What is JSON?
- [ ] JSON data types (string, number, boolean, null, array, object)
- [ ] JSON syntax rules
- [ ] JSON vs Python dict differences
- [ ] JSON limitations (no comments, no trailing commas)
- [ ] JSON5 and JSONC (JSON with comments)

### json Module → [Exercise 2.10](./exercises/phase-2/README.md#exercise-210-json-operations)
- [ ] json.load() - read from file
- [ ] json.loads() - parse string
- [ ] json.dump() - write to file
- [ ] json.dumps() - convert to string
- [ ] indent parameter for pretty printing
- [ ] sort_keys parameter
- [ ] ensure_ascii parameter
- [ ] default parameter for custom serialization
- [ ] Handling non-serializable objects
- [ ] Custom JSONEncoder
- [ ] Custom JSONDecoder
- [ ] Handling dates in JSON
- [ ] JSON parsing errors (JSONDecodeError)

### JSON Schema → [Exercise 2.11](./exercises/phase-2/README.md#exercise-211-json-schema-creation)
- [ ] What is JSON Schema?
- [ ] JSON Schema specification versions
- [ ] Basic schema structure
- [ ] type keyword
- [ ] properties keyword
- [ ] required keyword
- [ ] items keyword (for arrays)
- [ ] additionalProperties keyword
- [ ] Pattern properties
- [ ] $ref for references
- [ ] Nested schemas
- [ ] Validation keywords: minimum, maximum, minLength, maxLength
- [ ] Validation keywords: pattern (regex)
- [ ] Validation keywords: enum
- [ ] Combining schemas: allOf, anyOf, oneOf, not

### jsonschema Library → [Exercise 2.12](./exercises/phase-2/README.md#exercise-212-schema-validation-wrapper)
- [ ] Installing jsonschema
- [ ] validate() function
- [ ] ValidationError exception
- [ ] SchemaError exception
- [ ] Draft validators (Draft7Validator, etc.)
- [ ] Custom validators
- [ ] Error messages customization
- [ ] Partial validation
- [ ] Schema referencing

## Week 4 Topics Checklist

### Jinja2 Templating → [Exercise 2.13](./exercises/phase-2/README.md#exercise-213-jinja2-templates)
- [ ] What is Jinja2?
- [ ] Template engines overview
- [ ] Installing Jinja2
- [ ] Basic template syntax
- [ ] Variable substitution {{ variable }}
- [ ] Dot notation for attributes
- [ ] Bracket notation for dict access
- [ ] Undefined variables handling
- [ ] Default values with default filter
- [ ] Control structures: {% if %}
- [ ] Control structures: {% for %}
- [ ] Loop variables: loop.index, loop.first, loop.last
- [ ] Whitespace control ({%- and -%})
- [ ] Comments {# comment #}
- [ ] Filters (|) overview
- [ ] Common filters: upper, lower, title, capitalize
- [ ] Common filters: trim, replace, default
- [ ] Common filters: join, length, first, last
- [ ] Common filters: sort, unique, map, select
- [ ] Custom filters
- [ ] Template inheritance ({% extends %})
- [ ] Block definitions ({% block %})
- [ ] Include ({% include %})
- [ ] Macros ({% macro %})
- [ ] Setting up Jinja2 Environment
- [ ] FileSystemLoader
- [ ] Template security (autoescape)
- [ ] Rendering templates to files

### Regular Expressions (Regex) → [Exercise 2.14](./exercises/phase-2/README.md#exercise-214-regular-expressions)
- [ ] What are regular expressions?
- [ ] re module overview
- [ ] re.match() - match at beginning
- [ ] re.search() - search anywhere
- [ ] re.findall() - find all matches
- [ ] re.finditer() - iterator of matches
- [ ] re.sub() - substitution
- [ ] re.split() - splitting
- [ ] re.compile() - compiled patterns
- [ ] Match object methods: group(), groups(), start(), end()
- [ ] Metacharacters: . ^ $ * + ? { } [ ] \ | ( )
- [ ] Character classes: \d, \w, \s, \D, \W, \S
- [ ] Anchors: ^, $, \b, \B
- [ ] Quantifiers: *, +, ?, {n}, {n,}, {n,m}
- [ ] Greedy vs non-greedy matching
- [ ] Groups and capturing ()
- [ ] Non-capturing groups (?:)
- [ ] Named groups (?P<name>)
- [ ] Lookahead and lookbehind assertions
- [ ] Flags: re.IGNORECASE, re.MULTILINE, re.DOTALL
- [ ] Raw strings for regex (r"pattern")
- [ ] Common regex patterns (email, URL, IP address)
- [ ] Regex debugging and testing tools

### Deep Merge Patterns → [Exercise 2.15](./exercises/phase-2/README.md#exercise-215-deep-merge)
- [ ] What is deep merge?
- [ ] Shallow copy vs deep copy
- [ ] copy.copy() vs copy.deepcopy()
- [ ] Dictionary update limitations
- [ ] Recursive merge implementation
- [ ] Handling lists in merge (replace vs append)
- [ ] Handling None values in merge
- [ ] Merge strategies (override, combine, skip)
- [ ] deepmerge library
- [ ] mergedeep library
- [ ] Configuration layering patterns
- [ ] Environment-specific overrides
- [ ] Default + custom config pattern

---

# 📖 DETAILED CONTENT

The following sections provide in-depth explanations, code examples, and workspace-specific patterns for each topic listed above.

---

## 📋 Phase Overview

This phase covers the critical data handling skills that form the backbone of this workspace. You'll learn to work with YAML, JSON, files, templates, and configuration management.

### Weekly Breakdown:
- **Week 1**: File I/O, pathlib, os module
- **Week 2**: YAML handling with ruamel.yaml
- **Week 3**: JSON, JSON Schema validation
- **Week 4**: Jinja2 templating, Regex, Deep merge

---

# Week 1: File I/O and Path Operations

## 1.1 Basic File Operations

### Reading Files

```python
# Method 1: Basic file reading (not recommended)
f = open('config.yml', 'r')
content = f.read()
f.close()  # Must manually close

# Method 2: Using context manager (RECOMMENDED)
with open('config.yml', 'r') as f:
    content = f.read()
# File automatically closed after block

# Read entire file as string
with open('config.yml', 'r') as f:
    content = f.read()
    
# Read file line by line into list
with open('config.yml', 'r') as f:
    lines = f.readlines()       # ['line1\n', 'line2\n', ...]

# Read file line by line (memory efficient for large files)
with open('config.yml', 'r') as f:
    for line in f:
        process_line(line.strip())

# Read with encoding
with open('config.yml', 'r', encoding='utf-8') as f:
    content = f.read()
```

### Writing Files

```python
# Write string to file (overwrites existing)
with open('output.yml', 'w') as f:
    f.write(content)

# Write multiple lines
lines = ['line1', 'line2', 'line3']
with open('output.txt', 'w') as f:
    for line in lines:
        f.write(line + '\n')
    # Or using writelines
    f.writelines([line + '\n' for line in lines])

# Append to file
with open('log.txt', 'a') as f:
    f.write('New log entry\n')

# Write with encoding
with open('output.yml', 'w', encoding='utf-8') as f:
    f.write(content)
```

### Workspace File Examples:

From `env-config/sbs_inventory.py`:
```python
def read_file(filename):
    with open(filename, "r") as f:
        return f.read()

def get_groups(filename):
    return yaml.load(read_file(filename), Loader=yaml.FullLoader)
```

From `sbcp-platform-utils/sbcp_platform_utils/helm/helm_api.py`:
```python
def install_upgrade(self, release: str, chart: str, *args, options: list, values: dict):
    # Write values to file
    with open(VALUES_FILE, 'w') as f:
        LOGGER.debug(f"### Values file data -> {values}")
        self.yaml.dump(values, f)
    
    # ... run helm command ...
    
    # Optionally obfuscate values after
    if len(privates_values) > 0:
        values = obfuscate_values(values, privates_values)
        with open(VALUES_FILE, 'w') as f:
            self.yaml.dump(values, f)
```

---

## 1.2 The pathlib Module (Modern Approach)

`pathlib` is the modern, object-oriented way to handle file paths. Used throughout the workspace.

### Creating Paths

```python
from pathlib import Path

# Current file's directory
current_file = Path(__file__)
current_dir = Path(__file__).parent
project_root = Path(__file__).parent.parent

# Home directory
home = Path.home()
# Example: /home/saifi or C:\Users\saifi

# Absolute path
abs_path = Path('/home/saifi/project/config.yml')

# Relative path
rel_path = Path('config/settings.yml')

# Joining paths (use / operator)
config_path = project_root / 'config' / 'settings.yml'
# Same as: project_root.joinpath('config', 'settings.yml')
```

### Path Properties

```python
path = Path('/home/saifi/project/config.yml')

path.name           # 'config.yml' (filename with extension)
path.stem           # 'config' (filename without extension)
path.suffix         # '.yml' (extension)
path.parent         # Path('/home/saifi/project')
path.parents        # Sequence of parent directories
path.parts          # ('/', 'home', 'saifi', 'project', 'config.yml')
path.root           # '/'
path.anchor         # '/' on Unix, 'C:\' on Windows
```

### Path Methods

```python
path = Path('/home/saifi/project/config.yml')

# Existence checks
path.exists()       # True/False
path.is_file()      # True if file exists
path.is_dir()       # True if directory exists

# Reading/Writing (Python 3.5+)
content = path.read_text()
content = path.read_text(encoding='utf-8')
path.write_text('content')

content = path.read_bytes()
path.write_bytes(b'binary content')

# Create directories
Path('new_dir').mkdir()                    # Create directory
Path('a/b/c').mkdir(parents=True)          # Create with parents
Path('new_dir').mkdir(exist_ok=True)       # Don't error if exists

# Globbing (find files)
for yml_file in Path('.').glob('*.yml'):   # All .yml in current dir
    print(yml_file)

for yml_file in Path('.').glob('**/*.yml'):  # Recursive (all subdirs)
    print(yml_file)

# Rename/Move
path.rename('new_name.yml')

# Delete
path.unlink()                              # Delete file
path.rmdir()                               # Delete empty directory
```

### Workspace pathlib Examples:

From `env-config/tests/check_removed_versions.py`:
```python
from pathlib import Path

REPO_ROOT = Path(__file__).parent.parent
VERSIONS_FILE = REPO_ROOT / "versions" / "sbcp_platform_versions.json"
VERSIONS_GIT_PATH = "versions/sbcp_platform_versions.json"

def load_teams() -> dict:
    source = (REPO_ROOT / "sbs_inventory.py").read_text()
    # ... parse source ...

def get_current_versions() -> set[str]:
    with open(VERSIONS_FILE) as f:
        return {v["name"] for v in json.load(f)["versions"]}

def scan_inventories(removed: set[str]) -> list[tuple[str, str]]:
    teams = load_teams()
    for team, config in teams.items():
        inv_dir = REPO_ROOT / config["local_path"]
        if not inv_dir.is_dir():
            continue
        for filepath in sorted(glob.glob(str(inv_dir / "inventory_*.yml"))):
            # ... process file ...
```

From `workspaces/config_merger_demo/config_merger.py`:
```python
from pathlib import Path

def main():
    # Setup paths
    base_dir = Path(__file__).parent / "sample_data"
    
    defaults_path = base_dir / "defaults" / "default_values.yml"
    
    blueprint_paths = [
        base_dir / "blueprints" / "blueprint_1_base.yml",
        base_dir / "blueprints" / "blueprint_2_monitoring.yml",
        base_dir / "blueprints" / "blueprint_3_production.yml",
    ]
    
    user_config_path = base_dir / "user_config" / "my_env_config.yml"
    schema_path = base_dir / "schemas" / "config_schema.json"
    template_dir = base_dir / "templates"
    output_dir = base_dir / "output"
    
    # Create output directory
    output_dir.mkdir(parents=True, exist_ok=True)
    
    # Write output file
    output_path = output_dir / output_filename
    output_path.write_text(rendered_content)
```

---

## 1.3 The os Module

For environment variables and legacy path operations.

### Environment Variables

```python
import os

# Get environment variable
env_name = os.getenv("ENVIRONMENT")                    # None if not set
env_name = os.getenv("ENVIRONMENT", "development")     # Default value
env_name = os.environ.get("ENVIRONMENT", "development")  # Same thing

# Set environment variable
os.environ["MY_VAR"] = "value"

# Check if variable exists
if "ENVIRONMENT" in os.environ:
    print("ENVIRONMENT is set")

# Get all environment variables
all_vars = os.environ

# Remove environment variable
del os.environ["MY_VAR"]
os.environ.pop("MY_VAR", None)  # Safe remove (no error if missing)
```

### Workspace os Examples:

From `env-config/sbs_inventory.py`:
```python
import os

FETCH_REMOTE_INVENTORIES = os.getenv("FETCH_REMOTE_INVENTORIES", False)
TEAM_NAME = os.getenv("TEAM_NAME", "sre")
INV_NAME = os.getenv("INV_NAME", "").lower()
INV_NAMES = os.getenv("INV_NAMES", "").lower()
GROUP_NAME = os.getenv("GROUP_NAME", "")
CI_SERVER_URL = os.getenv('CI_SERVER_URL', 'https://gitlab.sbs-software.com')
```

From `sbcp-platform-utils/sbcp_platform_utils/config.py`:
```python
from os import getenv

def is_dry_run() -> bool:
    global force_dry
    if force_dry:
        return True
    
    branch = getenv("CI_COMMIT_BRANCH", "")
    if branch == getenv("CI_DEFAULT_BRANCH", "master") or utils.is_true_value(getenv("TEST_DEPLOY")):
        return False
    return True
```

### Path Operations with os.path (Legacy)

```python
import os

# Join paths
path = os.path.join('config', 'settings.yml')

# Check existence
os.path.exists(path)
os.path.isfile(path)
os.path.isdir(path)

# Get parts
os.path.basename('/path/to/file.txt')   # 'file.txt'
os.path.dirname('/path/to/file.txt')    # '/path/to'
os.path.splitext('file.txt')            # ('file', '.txt')

# Absolute path
os.path.abspath('relative/path')

# Expand user home
os.path.expanduser('~/.config')         # '/home/user/.config'
```

### File Operations with os

```python
import os

# List directory
files = os.listdir('.')

# Create directory
os.mkdir('new_dir')
os.makedirs('a/b/c', exist_ok=True)     # Create with parents

# Delete
os.remove('file.txt')                    # Delete file
os.rmdir('empty_dir')                    # Delete empty directory
import shutil
shutil.rmtree('dir_with_contents')       # Delete directory with contents

# Change directory
os.chdir('/new/path')
current = os.getcwd()                    # Get current directory
```

---

## 1.4 Glob Pattern Matching

```python
import glob
from pathlib import Path

# Using glob module
yml_files = glob.glob('*.yml')                    # Files in current dir
yml_files = glob.glob('**/*.yml', recursive=True)  # Recursive
yml_files = glob.glob('inventory_*.yml')          # Pattern matching

# Using pathlib (preferred)
yml_files = list(Path('.').glob('*.yml'))
yml_files = list(Path('.').glob('**/*.yml'))      # Recursive

# Common patterns
# *         - matches any characters
# ?         - matches single character
# [abc]     - matches a, b, or c
# [!abc]    - matches anything except a, b, c
# **        - matches directories recursively
```

### Workspace Glob Examples:

From `env-config/tests/check_removed_versions.py`:
```python
import glob

for filepath in sorted(glob.glob(str(inv_dir / "inventory_*.yml"))):
    try:
        with open(filepath) as f:
            data = yaml.safe_load(f)
    except (FileNotFoundError, yaml.YAMLError):
        continue
```

From `env-config/sbs_inventory.py`:
```python
def list_all_inventory_names():
    local_path = TEAMS[TEAM_NAME]['local_path']
    return sorted([
        os.path.basename(f).replace("inventory_", "").replace(".yml", "")
        for f in glob.glob(f"{local_path}/inventory_*.yml")
    ])
```

---

## Practice Exercises - Week 1

### Exercise 1.1: Path Operations
```python
# Given this structure:
# project/
# ├── config/
# │   ├── dev.yml
# │   └── prod.yml
# ├── inventories/
# │   ├── inventory_dev.yml
# │   └── inventory_prod.yml
# └── main.py

# Tasks:
# 1. From main.py, create Path to config/dev.yml
# 2. Find all .yml files in the entire project
# 3. Extract environment name from "inventory_dev.yml"
# 4. Create a new directory "output" if it doesn't exist
# 5. Write "Hello World" to output/result.txt
```

### Exercise 1.2: Environment Variables
```python
# Create a function that:
# 1. Gets ENVIRONMENT (default: "development")
# 2. Gets AWS_REGION (default: "us-east-1")
# 3. Gets DEBUG as boolean (default: False)
# 4. Returns a config dict

def get_config_from_env() -> dict:
    # Your code here
    pass
```

---

# Week 2: YAML Handling with ruamel.yaml

## 2.1 Why ruamel.yaml?

The workspace uses `ruamel.yaml` instead of `PyYAML` because:
1. **Preserves comments** - Important for config files
2. **Preserves formatting** - Maintains original style
3. **Preserves order** - Dictionary order is kept
4. **Round-trip support** - Load, modify, save without losing format

**WORKSPACE RULE**: Never use `yaml.safe_load()` from PyYAML. Always use `ruamel.yaml`.

```python
# ❌ WRONG - Don't use PyYAML
import yaml
data = yaml.safe_load(content)
yaml.dump(data, file)

# ✅ CORRECT - Use ruamel.yaml
from ruamel.yaml import YAML
yaml = YAML()
data = yaml.load(file)
yaml.dump(data, file)
```

---

## 2.2 Basic ruamel.yaml Usage

### Loading YAML

```python
from ruamel.yaml import YAML

# Create YAML instance
yaml = YAML()

# Load from file
with open('config.yml', 'r') as f:
    data = yaml.load(f)

# Load from string
from io import StringIO
yaml_string = """
name: production
region: eu-west-1
"""
data = yaml.load(StringIO(yaml_string))

# Access data (it's a dict-like object)
name = data['name']
region = data['region']
```

### Saving YAML

```python
from ruamel.yaml import YAML
from io import StringIO

yaml = YAML()

# Save to file
with open('output.yml', 'w') as f:
    yaml.dump(data, f)

# Save to string
stream = StringIO()
yaml.dump(data, stream)
yaml_string = stream.getvalue()
```

### YAML Options

```python
from ruamel.yaml import YAML

yaml = YAML()

# Preserve quotes in strings
yaml.preserve_quotes = True

# Set default flow style (False = block style)
yaml.default_flow_style = False

# Set indentation
yaml.indent(mapping=2, sequence=4, offset=2)

# Width for line wrapping (default: 80)
yaml.width = 4096  # Prevent line wrapping
```

---

## 2.3 Workspace YAML Pattern

Here's the standard pattern used in the workspace:

```python
from ruamel.yaml import YAML

def yaml_instance() -> YAML:
    """Create a configured YAML instance."""
    yaml = YAML()
    yaml.preserve_quotes = True
    return yaml

class ConfigLoader:
    def __init__(self):
        self.yaml = yaml_instance()
    
    def load_yaml(self, file_path) -> dict:
        """Load YAML file and return as dict."""
        with open(file_path, 'r') as f:
            return dict(self.yaml.load(f))
    
    def save_yaml(self, data: dict, file_path) -> None:
        """Save dict to YAML file."""
        with open(file_path, 'w') as f:
            self.yaml.dump(data, f)
```

### Workspace YAML Examples:

From `sbcp-platform-utils/sbcp_platform_utils/config.py`:
```python
def load_env_values(file: str = "", case_sensitive: bool = False) -> dict:
    if exists(file):
        with open(file, "r") as f:
            yaml = yaml_instance()
            values = yaml.load(f)
            if values is None:  # Occurs with empty yaml file
                values = {}
            resolve_env_vars(values)
            if not case_sensitive:
                values = {k.lower(): v for k, v in values.items()}
            return values
    return {}
```

From `workspaces/config_merger_demo/config_merger.py`:
```python
class ConfigMerger:
    def __init__(self):
        self.yaml = YAML()
        self.yaml.preserve_quotes = True
        self.merged_config: Dict[str, Any] = {}
    
    def load_yaml(self, file_path: Path) -> Dict[str, Any]:
        """Load a YAML file and return as dict."""
        with open(file_path, 'r') as f:
            return dict(self.yaml.load(f))
    
    def _print_config(self, config: Dict, indent: int = 2) -> None:
        """Pretty print config as YAML."""
        import io
        stream = io.StringIO()
        self.yaml.dump(config, stream)
        for line in stream.getvalue().split('\n'):
            if line.strip():
                print(f"  {line}")
```

---

## 2.4 Working with YAML Data

### Accessing Nested Data

```python
# YAML content:
# inventory:
#   envName: production
#   cluster:
#     size: large
#     nodeCount: 5

# Safe access with .get()
env_name = data.get('inventory', {}).get('envName', 'default')
cluster_size = data.get('inventory', {}).get('cluster', {}).get('size', 'small')

# Using a helper function
def get_nested(data: dict, keys: list, default=None):
    """Safely get nested dict value."""
    for key in keys:
        if isinstance(data, dict):
            data = data.get(key)
        else:
            return default
        if data is None:
            return default
    return data

cluster_size = get_nested(data, ['inventory', 'cluster', 'size'], 'small')
```

### Modifying YAML Data

```python
from ruamel.yaml import YAML

yaml = YAML()
yaml.preserve_quotes = True

# Load
with open('config.yml', 'r') as f:
    data = yaml.load(f)

# Modify
data['inventory']['nodeCount'] = 10
data['inventory']['features'] = {
    'monitoring': True,
    'logging': True,
}

# Delete key
if 'deprecated_key' in data:
    del data['deprecated_key']

# Save (preserves comments and formatting!)
with open('config.yml', 'w') as f:
    yaml.dump(data, f)
```

---

## 2.5 Environment Variable Resolution

Pattern from the workspace to resolve `${VAR}` in YAML:

```python
import re
import os
from ruamel.yaml import YAML

def replace_env_var(match: re.Match) -> str:
    """Replace ${VAR} with environment variable value."""
    var_name = match.group()[2:-1]  # Remove ${ and }
    return os.getenv(var_name, "")

def resolve_env_vars(values: dict) -> None:
    """Recursively resolve ${VAR} patterns in dict values."""
    for key, value in values.items():
        if isinstance(value, dict):
            resolve_env_vars(value)
        elif isinstance(value, str):
            resolved = re.sub(r'\${[^}]*}', replace_env_var, value)
            values[key] = resolved

# Usage
yaml = YAML()
with open('config.yml', 'r') as f:
    data = yaml.load(f)
resolve_env_vars(data)
```

---

## Practice Exercises - Week 2

### Exercise 2.1: YAML Loader
```python
# Create a YAMLConfig class that:
# 1. Loads YAML file
# 2. Provides get() method with default value
# 3. Provides get_nested() for deep access
# 4. Resolves ${ENV_VAR} patterns

class YAMLConfig:
    def __init__(self, filepath: str):
        # Your code here
        pass
    
    def get(self, key: str, default=None):
        # Your code here
        pass
    
    def get_nested(self, keys: list, default=None):
        # Your code here
        pass
```

### Exercise 2.2: YAML Merger
```python
# Load multiple YAML files and merge them in order
# Later files override earlier files

def merge_yaml_files(file_paths: list[str]) -> dict:
    # Your code here
    pass
```

---

# Week 3: JSON and JSON Schema Validation

## 3.1 JSON Basics

```python
import json

# Load from file
with open('config.json', 'r') as f:
    data = json.load(f)

# Load from string
json_string = '{"name": "production", "count": 5}'
data = json.loads(json_string)

# Save to file
with open('output.json', 'w') as f:
    json.dump(data, f)
    # With formatting
    json.dump(data, f, indent=2)

# Save to string
json_string = json.dumps(data)
json_string = json.dumps(data, indent=2)  # Pretty print

# Common options
json.dumps(data, 
    indent=2,           # Pretty print with indentation
    sort_keys=True,     # Sort dictionary keys
    ensure_ascii=False, # Allow non-ASCII characters
)
```

---

## 3.2 JSON Schema Validation

JSON Schema is used to validate configuration structure. Very important for `config_merger_demo`.

### Basic Schema Structure

```python
schema = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "type": "object",
    "required": ["name", "region"],
    "properties": {
        "name": {
            "type": "string",
            "minLength": 1
        },
        "region": {
            "type": "string",
            "enum": ["us-east-1", "us-west-2", "eu-west-1"]
        },
        "count": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100
        },
        "enabled": {
            "type": "boolean"
        }
    }
}
```

### Schema Types

```python
# String with constraints
{
    "type": "string",
    "minLength": 1,
    "maxLength": 100,
    "pattern": "^[a-z][a-z0-9-]*$"  # Regex pattern
}

# Number with constraints
{
    "type": "integer",
    "minimum": 1,
    "maximum": 10,
    "exclusiveMinimum": 0,
    "multipleOf": 1
}

# Array
{
    "type": "array",
    "items": {"type": "string"},
    "minItems": 1,
    "maxItems": 10,
    "uniqueItems": true
}

# Object with nested properties
{
    "type": "object",
    "properties": {
        "cluster": {
            "type": "object",
            "properties": {
                "size": {"type": "string"},
                "nodeCount": {"type": "integer"}
            }
        }
    }
}

# Enum (allowed values)
{
    "type": "string",
    "enum": ["small", "medium", "large"]
}
```

### Validation with jsonschema

```python
from jsonschema import validate, ValidationError

schema = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "type": "object",
    "required": ["envName", "region"],
    "properties": {
        "envName": {"type": "string", "minLength": 1},
        "region": {"type": "string", "enum": ["us-east-1", "eu-west-1"]},
        "cluster": {
            "type": "object",
            "properties": {
                "size": {"type": "string", "enum": ["small", "medium", "large"]},
                "nodeCount": {"type": "integer", "minimum": 1, "maximum": 10}
            }
        }
    }
}

# Valid config
config = {
    "envName": "production",
    "region": "eu-west-1",
    "cluster": {
        "size": "large",
        "nodeCount": 5
    }
}

# Validate
try:
    validate(instance=config, schema=schema)
    print("✅ Validation passed!")
except ValidationError as e:
    print(f"❌ Validation failed: {e.message}")
    print(f"   Path: {' -> '.join(str(p) for p in e.path)}")
    print(f"   Schema path: {' -> '.join(str(p) for p in e.schema_path)}")
```

### Workspace JSON Schema Example:

From `workspaces/config_merger_demo/sample_data/schemas/config_schema.json`:
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["inventory"],
  "properties": {
    "inventory": {
      "type": "object",
      "required": ["envName", "region"],
      "properties": {
        "envName": {
          "type": "string",
          "minLength": 1
        },
        "region": {
          "type": "string",
          "enum": ["us-east-1", "us-west-2", "eu-west-1", "ap-south-1"]
        },
        "cluster": {
          "type": "object",
          "properties": {
            "size": {"type": "string", "enum": ["small", "medium", "large"]},
            "nodeCount": {"type": "integer", "minimum": 1, "maximum": 10}
          }
        },
        "features": {
          "type": "object",
          "properties": {
            "monitoring": {"type": "boolean"},
            "logging": {"type": "boolean"},
            "backup": {"type": "boolean"}
          }
        }
      }
    }
  }
}
```

From `workspaces/config_merger_demo/config_merger.py`:
```python
def validate_schema(self, schema_path: Path) -> bool:
    """Validate merged config against JSON schema."""
    print("\n" + "="*60)
    print("STEP 4: VALIDATE against JSON Schema")
    print("="*60)
    
    with open(schema_path, 'r') as f:
        schema = json.load(f)
    
    try:
        validate(instance=self.merged_config, schema=schema)
        print("✅ Validation PASSED!")
        return True
    except ValidationError as e:
        print(f"❌ Validation FAILED: {e.message}")
        print(f"   Path: {' -> '.join(str(p) for p in e.path)}")
        return False
```

---

## Practice Exercises - Week 3

### Exercise 3.1: Create JSON Schema
```python
# Create a JSON Schema for this config structure:
config = {
    "environment": "production",
    "aws": {
        "region": "eu-west-1",  # Must be valid AWS region
        "account_id": "123456789012"  # 12 digit number as string
    },
    "kubernetes": {
        "cluster_name": "prod-cluster",
        "version": "1.28",  # Must match pattern X.XX
        "node_groups": [
            {"name": "default", "min_size": 2, "max_size": 10}
        ]
    },
    "features": {
        "monitoring": true,
        "logging": true,
        "backup": false
    }
}
```

### Exercise 3.2: Config Validator
```python
# Create a function that:
# 1. Loads a YAML config file
# 2. Loads a JSON schema file
# 3. Validates the config
# 4. Returns (is_valid, errors)

def validate_config(config_path: str, schema_path: str) -> tuple[bool, list[str]]:
    # Your code here
    pass
```

---

# Week 4: Jinja2 Templating and Deep Merge

## 4.1 Jinja2 Basics

Jinja2 is used to generate configuration files from templates.

### Basic Usage

```python
from jinja2 import Environment, FileSystemLoader, select_autoescape

# Setup environment
env = Environment(
    loader=FileSystemLoader('templates/'),
    autoescape=select_autoescape(['html', 'xml']),
    trim_blocks=True,
    lstrip_blocks=True,
)

# Load and render template
template = env.get_template('config.yml.jinja')
rendered = template.render(
    env_name="production",
    region="eu-west-1",
    node_count=5,
)

# Or render from string
from jinja2 import Template
template = Template("Hello {{ name }}!")
result = template.render(name="World")
```

### Template Syntax

```jinja
{# This is a comment #}

{# Variables #}
Environment: {{ env_name }}
Region: {{ region }}

{# Accessing dict values #}
Cluster Size: {{ inventory.cluster.size }}
Node Count: {{ inventory.cluster.nodeCount }}

{# Filters #}
Name: {{ env_name | upper }}
Lower: {{ env_name | lower }}
Default: {{ missing_var | default('default_value') }}
Length: {{ items | length }}

{# Conditionals #}
{% if inventory.features.monitoring %}
monitoring:
  enabled: true
{% endif %}

{% if cluster_size == "large" %}
  replicas: 5
{% elif cluster_size == "medium" %}
  replicas: 3
{% else %}
  replicas: 1
{% endif %}

{# Loops #}
tenants:
{% for tenant in tenants %}
  - name: {{ tenant.name }}
    domain: {{ tenant.domain }}
{% endfor %}

{# Loop with index #}
{% for item in items %}
  {{ loop.index }}: {{ item }}  {# 1-indexed #}
  {{ loop.index0 }}: {{ item }} {# 0-indexed #}
{% endfor %}

{# Check if defined #}
{% if security is defined %}
security:
  encryption: {{ security.encryption | lower }}
{% endif %}
```

### Workspace Jinja2 Example:

From `workspaces/config_merger_demo/sample_data/templates/inventory_{{ inventory.envName }}.yml.jinja`:
```jinja
# Generated Inventory for {{ inventory.envName }}
# Generated at: {{ generated_at }}

vars:
  envName: "{{ inventory.envName }}"
  region: "{{ inventory.region }}"
  
  cluster:
    size: "{{ inventory.cluster.size }}"
    nodeCount: {{ inventory.cluster.nodeCount }}
{% if inventory.network is defined %}
    vpcCidr: "{{ inventory.network.vpcCidr }}"
{% endif %}

  features:
    monitoring: {{ inventory.features.monitoring | lower }}
    logging: {{ inventory.features.logging | lower }}
    backup: {{ inventory.features.backup | lower }}

{% if inventory.monitoring is defined %}
  monitoring:
    tool: "{{ inventory.monitoring.tool }}"
    retention: {{ inventory.monitoring.retention }}
{% endif %}

{% if inventory.security is defined %}
  security:
    encryption: {{ inventory.security.encryption | lower }}
    mTLS: {{ inventory.security.mTLS | lower }}
{% endif %}
```

From `workspaces/config_merger_demo/config_merger.py`:
```python
def render_template(self, template_dir: Path, template_name: str, output_dir: Path) -> Path:
    """Render Jinja2 template with merged config."""
    
    # Setup Jinja2 environment
    env = Environment(
        loader=FileSystemLoader(str(template_dir)),
        trim_blocks=True,
        lstrip_blocks=True,
    )
    
    # Add extra data
    render_data = {
        **self.merged_config,
        "generated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    }
    
    # First, render the output filename (it has {{ inventory.envName }} in it)
    output_filename = Template(template_name.replace('.jinja', '')).render(render_data)
    
    # Load and render the template
    template = env.get_template(template_name)
    rendered_content = template.render(render_data)
    
    # Write output
    output_dir.mkdir(parents=True, exist_ok=True)
    output_path = output_dir / output_filename
    output_path.write_text(rendered_content)
    
    return output_path
```

---

## 4.2 Deep Dictionary Merge

The deep merge pattern is crucial for the config merging workflow.

```python
from typing import Dict, Any

def deep_merge(base: Dict[str, Any], overlay: Dict[str, Any]) -> Dict[str, Any]:
    """
    Deep merge two dictionaries.
    OVERLAY values override BASE values for same keys.
    Nested dicts are merged recursively.
    
    Args:
        base: The base dictionary
        overlay: The overlay dictionary (takes precedence)
    
    Returns:
        Merged dictionary
    
    Example:
        base = {"a": 1, "b": {"c": 2, "d": 3}}
        overlay = {"b": {"c": 10, "e": 5}, "f": 6}
        result = deep_merge(base, overlay)
        # {"a": 1, "b": {"c": 10, "d": 3, "e": 5}, "f": 6}
    """
    result = base.copy()
    
    for key, value in overlay.items():
        if key in result and isinstance(result[key], dict) and isinstance(value, dict):
            # Both are dicts - merge recursively
            result[key] = deep_merge(result[key], value)
        else:
            # Overlay wins (new key or non-dict value)
            result[key] = value
    
    return result


# Using it for config stacking
def merge_configs(*configs: Dict[str, Any]) -> Dict[str, Any]:
    """Merge multiple configs in order. Later configs override earlier."""
    result = {}
    for config in configs:
        result = deep_merge(result, config)
    return result


# Example usage
defaults = {"cluster": {"size": "small", "nodeCount": 1}}
blueprint = {"cluster": {"nodeCount": 3}, "features": {"monitoring": True}}
user_config = {"cluster": {"size": "large"}}

final = merge_configs(defaults, blueprint, user_config)
# Result:
# {
#     "cluster": {"size": "large", "nodeCount": 3},
#     "features": {"monitoring": True}
# }
```

### Workspace Deep Merge:

From `workspaces/config_merger_demo/config_merger.py`:
```python
def deep_merge(self, base: Dict, overlay: Dict) -> Dict:
    """
    Deep merge two dictionaries.
    OVERLAY values override BASE values (for same keys).
    
    This is the CORE of the merge logic!
    """
    result = base.copy()
    
    for key, value in overlay.items():
        if key in result and isinstance(result[key], dict) and isinstance(value, dict):
            # Recursively merge nested dicts
            result[key] = self.deep_merge(result[key], value)
        else:
            # Overlay wins for non-dict values or new keys
            result[key] = value
            
    return result

def merge_all(
    self,
    defaults_path: Path,
    blueprint_paths: List[Path],
    user_config_path: Path,
) -> Dict[str, Any]:
    """
    Merge everything in correct order.
    
    Order of operations:
    1. Start with DEFAULTS (lowest priority)
    2. Apply BLUEPRINTS one by one (each can override previous)
    3. Apply YOUR CONFIG last (highest priority - WINS everything)
    """
    # Step 1: Load defaults
    self.merged_config = self.load_yaml(defaults_path)
    
    # Step 2: Apply blueprints
    for bp_path in blueprint_paths:
        blueprint = self.load_yaml(bp_path)
        self.merged_config = self.deep_merge(self.merged_config, blueprint)
    
    # Step 3: Apply user config
    user_config = self.load_yaml(user_config_path)
    self.merged_config = self.deep_merge(self.merged_config, user_config)
    
    return self.merged_config
```

---

## 4.3 Regular Expressions

Used for pattern matching, validation, and text manipulation.

```python
import re

# Basic patterns
pattern = r'inventory_(\w+)\.yml'  # Capture environment name

# Match at start
match = re.match(r'^inventory_', 'inventory_prod.yml')
if match:
    print("Starts with inventory_")

# Search anywhere in string
match = re.search(r'prod', 'inventory_prod.yml')
if match:
    print("Contains 'prod'")

# Find all matches
matches = re.findall(r'\d+', 'version 1.28.0')  # ['1', '28', '0']

# Groups - capture parts
match = re.search(r'inventory_(\w+)\.yml', 'inventory_prod.yml')
if match:
    env_name = match.group(1)  # 'prod'

# Substitute
result = re.sub(r'\d+', 'X', 'version 1.28')  # 'version X.X'

# Compile for reuse
pattern = re.compile(r'inventory_(\w+)\.yml')
match = pattern.search(filename)
```

### Workspace Regex Examples:

From `sbcp-platform-utils/sbcp_platform_utils/config.py`:
```python
import re

def replace_env_var(m: re.Match) -> str:
    v = m.group()[2:-1]  # Extract VAR from ${VAR}
    return getenv(v)

def resolve_env_vars(values: dict) -> None:
    for key, value in values.items():
        if isinstance(value, dict):
            resolve_env_vars(value)
        else:
            if isinstance(value, str):
                resolved = re.subn(r'\${[^}]*}', replace_env_var, value)
                if resolved[0].startswith("int"):
                    values[key] = int(resolved[0][3:])
                else:
                    values[key] = resolved[0]
```

From `env-config/library/aws/aws_eks.py`:
```python
import re

def get_eks_expected_version(sbcp_version):
    # Find TERRAFORM_VERSION in file
    file_content = str(file.decode().decode('utf-8'))
    match = re.search(r'TERRAFORM_VERSION:\s*([^\s]+)', file_content)
    if match:
        terraform_version = match.group(1)
    
    # Find k8s-version variable
    variable_name = 'k8s-version'
    pattern = rf'variable\s*"{variable_name}"\s*{{.*?default\s*=\s*"([^"]+)".*?}}'
    match = re.search(pattern, content, re.DOTALL)
    if match:
        variable_value = match.group(1)
        return variable_value
```

---

## Practice Exercises - Week 4

### Exercise 4.1: Template Renderer
```python
# Create a function that:
# 1. Takes a template directory, template name, context dict
# 2. Renders the template
# 3. Returns the rendered string

def render_template(template_dir: str, template_name: str, context: dict) -> str:
    # Your code here
    pass
```

### Exercise 4.2: Complete Config Merger
```python
# Build a complete ConfigMerger class that:
# 1. Loads YAML configs
# 2. Deep merges them in order
# 3. Validates against JSON schema
# 4. Renders Jinja2 template
# 5. Writes output file

class ConfigMerger:
    def merge(self, defaults: str, blueprints: list[str], user_config: str) -> dict:
        pass
    
    def validate(self, schema_path: str) -> bool:
        pass
    
    def render(self, template_dir: str, template_name: str, output_dir: str) -> str:
        pass
```

---

## Phase 2 Checkpoint ✅

### You should now be able to:

- [ ] Read and write files using context managers
- [ ] Use `pathlib.Path` for path operations
- [ ] Use `os.getenv()` for environment variables
- [ ] Find files with glob patterns
- [ ] Load and save YAML with `ruamel.yaml`
- [ ] Safely access nested dictionary values
- [ ] Resolve `${ENV_VAR}` patterns in configs
- [ ] Parse and create JSON
- [ ] Create JSON Schemas for validation
- [ ] Validate configs with `jsonschema`
- [ ] Create Jinja2 templates
- [ ] Render templates with context
- [ ] Implement deep dictionary merge
- [ ] Use regular expressions for patterns

### Mini-Project: Config Generator

Build a complete config generator that:
1. Reads a defaults file (YAML)
2. Reads multiple blueprint files (YAML)
3. Reads a user config file (YAML)
4. Deep merges them: defaults → blueprints → user (user wins)
5. Resolves `${ENV_VAR}` patterns
6. Validates against a JSON Schema
7. Renders a Jinja2 template
8. Writes the output file

This is essentially what `config_merger_demo` does!

---

**Next Phase**: [Phase 3: OOP & Design Patterns](./phase-3-oop-patterns.md)


---

# 🎓 BEGINNER / INTERMEDIATE / ADVANCED EXAMPLES

The following sections provide three levels of examples for each topic covered in Phase 2. This allows you to progressively deepen your understanding without searching the internet.

---

## File I/O - Three Level Examples

### 🟢 Beginner Level - Basic File Operations

```python
# READING FILES

# Method 1: Open, read, close (not recommended)
file = open('config.txt', 'r')
content = file.read()
file.close()  # Must remember to close!

# Method 2: Using 'with' statement (RECOMMENDED)
# File is automatically closed when block ends
with open('config.txt', 'r') as file:
    content = file.read()
print(content)

# Read entire file as one string
with open('config.txt', 'r') as f:
    text = f.read()

# Read file line by line into a list
with open('config.txt', 'r') as f:
    lines = f.readlines()
# lines = ['line1\n', 'line2\n', 'line3\n']

# Read file line by line (memory efficient)
with open('config.txt', 'r') as f:
    for line in f:
        print(line.strip())  # strip() removes newline

# WRITING FILES

# Write a string to a file (creates or overwrites)
with open('output.txt', 'w') as f:
    f.write('Hello, World!')

# Write multiple lines
lines = ['line 1', 'line 2', 'line 3']
with open('output.txt', 'w') as f:
    for line in lines:
        f.write(line + '\n')

# Or use writelines (doesn't add newlines automatically)
with open('output.txt', 'w') as f:
    f.writelines([line + '\n' for line in lines])

# Append to file (adds to end, doesn't overwrite)
with open('log.txt', 'a') as f:
    f.write('New log entry\n')

# FILE MODES
# 'r'  - Read (default)
# 'w'  - Write (creates new or overwrites)
# 'a'  - Append (adds to end)
# 'x'  - Exclusive create (fails if file exists)
# 'b'  - Binary mode (add to other modes, e.g., 'rb')
# '+'  - Read and write (add to other modes, e.g., 'r+')
```

### 🟡 Intermediate Level - File Handling Patterns

```python
# ENCODING - Always specify for text files
with open('config.yml', 'r', encoding='utf-8') as f:
    content = f.read()

with open('output.yml', 'w', encoding='utf-8') as f:
    f.write(content)

# READING LARGE FILES EFFICIENTLY
def process_large_file(filepath):
    """Process file line by line without loading all into memory."""
    with open(filepath, 'r', encoding='utf-8') as f:
        for line_num, line in enumerate(f, 1):
            # Process each line
            if 'error' in line.lower():
                print(f"Line {line_num}: {line.strip()}")

# Read in chunks (for very large files)
def read_in_chunks(filepath, chunk_size=8192):
    """Read file in chunks."""
    with open(filepath, 'r', encoding='utf-8') as f:
        while True:
            chunk = f.read(chunk_size)
            if not chunk:
                break
            yield chunk

# BINARY FILES
# Read binary
with open('image.png', 'rb') as f:
    data = f.read()

# Write binary
with open('output.png', 'wb') as f:
    f.write(data)

# FILE POSITION
with open('data.txt', 'r') as f:
    content = f.read(10)      # Read first 10 chars
    position = f.tell()       # Get current position
    f.seek(0)                 # Go back to start
    f.seek(5)                 # Go to position 5
    f.seek(0, 2)              # Go to end (2 = from end)

# SAFE FILE OPERATIONS WITH ERROR HANDLING
def safe_read_file(filepath, default=""):
    """Read file with error handling."""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return f.read()
    except FileNotFoundError:
        print(f"File not found: {filepath}")
        return default
    except PermissionError:
        print(f"Permission denied: {filepath}")
        return default
    except Exception as e:
        print(f"Error reading {filepath}: {e}")
        return default

# ATOMIC WRITES (for safe config updates)
import os
import tempfile

def atomic_write(filepath, content):
    """Write file atomically to prevent corruption."""
    # Write to temp file first
    dir_name = os.path.dirname(filepath)
    with tempfile.NamedTemporaryFile(
        mode='w',
        dir=dir_name,
        delete=False,
        encoding='utf-8'
    ) as temp_file:
        temp_file.write(content)
        temp_path = temp_file.name
    
    # Rename temp to target (atomic on most systems)
    os.replace(temp_path, filepath)

# MULTIPLE FILES with single with statement
with open('input.txt', 'r') as infile, open('output.txt', 'w') as outfile:
    for line in infile:
        outfile.write(line.upper())
```

### 🔴 Advanced Level - Production File Handling

```python
from pathlib import Path
from typing import Iterator, Optional, Any
import tempfile
import os
import fcntl  # Unix file locking
from contextlib import contextmanager
from dataclasses import dataclass
import hashlib

# FILE LOCKING (Unix)
@contextmanager
def file_lock(filepath: str, exclusive: bool = True):
    """Context manager for file locking."""
    lock_path = filepath + '.lock'
    lock_file = open(lock_path, 'w')
    try:
        fcntl.flock(
            lock_file.fileno(),
            fcntl.LOCK_EX if exclusive else fcntl.LOCK_SH
        )
        yield
    finally:
        fcntl.flock(lock_file.fileno(), fcntl.LOCK_UN)
        lock_file.close()

# Usage
def update_config_safely(filepath: str, updates: dict):
    """Update config file with locking."""
    with file_lock(filepath):
        # Read current config
        with open(filepath, 'r') as f:
            config = yaml.safe_load(f)
        
        # Update
        config.update(updates)
        
        # Write back
        with open(filepath, 'w') as f:
            yaml.dump(config, f)

# STREAMING FILE PROCESSING
class FileProcessor:
    """Stream process large files."""
    
    def __init__(self, filepath: str, chunk_size: int = 65536):
        self.filepath = filepath
        self.chunk_size = chunk_size
    
    def lines(self) -> Iterator[str]:
        """Yield lines one at a time."""
        with open(self.filepath, 'r', encoding='utf-8') as f:
            for line in f:
                yield line.rstrip('\n')
    
    def chunks(self) -> Iterator[bytes]:
        """Yield chunks of bytes."""
        with open(self.filepath, 'rb') as f:
            while chunk := f.read(self.chunk_size):
                yield chunk
    
    def compute_hash(self, algorithm: str = 'sha256') -> str:
        """Compute file hash without loading entire file."""
        hasher = hashlib.new(algorithm)
        for chunk in self.chunks():
            hasher.update(chunk)
        return hasher.hexdigest()

# TEMPORARY FILE PATTERNS
@contextmanager
def temp_file_path(suffix: str = '', prefix: str = 'tmp_'):
    """Create temporary file, yield path, delete after use."""
    fd, path = tempfile.mkstemp(suffix=suffix, prefix=prefix)
    try:
        os.close(fd)
        yield Path(path)
    finally:
        try:
            os.unlink(path)
        except OSError:
            pass

# Usage
with temp_file_path(suffix='.yml') as temp_path:
    temp_path.write_text("temp content")
    # Use temp file...
# File automatically deleted

# BACKUP BEFORE MODIFY PATTERN
class SafeFileModifier:
    """Safely modify files with backup."""
    
    def __init__(self, filepath: str, backup_suffix: str = '.bak'):
        self.filepath = Path(filepath)
        self.backup_path = Path(str(filepath) + backup_suffix)
        self._backed_up = False
    
    def __enter__(self):
        # Create backup
        if self.filepath.exists():
            import shutil
            shutil.copy2(self.filepath, self.backup_path)
            self._backed_up = True
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        if exc_type is not None:
            # Error occurred - restore from backup
            if self._backed_up and self.backup_path.exists():
                import shutil
                shutil.copy2(self.backup_path, self.filepath)
                print(f"Restored from backup: {self.backup_path}")
        else:
            # Success - remove backup
            if self.backup_path.exists():
                self.backup_path.unlink()
        return False  # Don't suppress exceptions
    
    def read(self) -> str:
        return self.filepath.read_text(encoding='utf-8')
    
    def write(self, content: str) -> None:
        self.filepath.write_text(content, encoding='utf-8')

# Usage
with SafeFileModifier('config.yml') as modifier:
    content = modifier.read()
    # Modify content
    modified = content.replace('old', 'new')
    modifier.write(modified)
# If error occurs, original is restored from backup

# WATCH FILE CHANGES
import time
from typing import Callable

def watch_file(
    filepath: str,
    callback: Callable[[str], None],
    interval: float = 1.0
):
    """Watch file for changes and call callback."""
    path = Path(filepath)
    last_mtime = path.stat().st_mtime if path.exists() else 0
    
    while True:
        try:
            current_mtime = path.stat().st_mtime
            if current_mtime != last_mtime:
                last_mtime = current_mtime
                callback(str(path))
        except FileNotFoundError:
            pass
        time.sleep(interval)
```

---

## pathlib Module - Three Level Examples

### 🟢 Beginner Level - Basic Path Operations

```python
from pathlib import Path

# CREATING PATHS
# Current file's directory
current_dir = Path('.')                    # Current directory
home_dir = Path.home()                     # User's home directory
cwd = Path.cwd()                           # Current working directory

# Create from string
config_path = Path('/home/user/project/config.yml')
relative_path = Path('config/settings.yml')

# COMBINING PATHS (use / operator)
project_root = Path('/home/user/project')
config_path = project_root / 'config' / 'settings.yml'
# Same as: project_root.joinpath('config', 'settings.yml')

# PATH PROPERTIES
path = Path('/home/user/project/config.yml')

print(path.name)      # 'config.yml' (filename)
print(path.stem)      # 'config' (filename without extension)
print(path.suffix)    # '.yml' (extension)
print(path.parent)    # Path('/home/user/project')
print(path.parts)     # ('/', 'home', 'user', 'project', 'config.yml')

# EXISTENCE CHECKS
path = Path('config.yml')

path.exists()         # True if path exists
path.is_file()        # True if it's a file
path.is_dir()         # True if it's a directory

# READING AND WRITING
path = Path('output.txt')

# Write text
path.write_text('Hello, World!')

# Read text
content = path.read_text()
print(content)  # 'Hello, World!'

# Write bytes
path.write_bytes(b'binary data')

# Read bytes
data = path.read_bytes()

# CREATING DIRECTORIES
new_dir = Path('output/logs')
new_dir.mkdir()                    # Create (fails if parent missing)
new_dir.mkdir(parents=True)        # Create parent directories too
new_dir.mkdir(exist_ok=True)       # Don't error if exists
new_dir.mkdir(parents=True, exist_ok=True)  # Both
```

### 🟡 Intermediate Level - Path Patterns and Globbing

```python
from pathlib import Path

# FINDING FILES WITH GLOB
project_dir = Path('.')

# Find all YAML files in current directory
for yml_file in project_dir.glob('*.yml'):
    print(yml_file)

# Find all YAML files recursively (subdirectories too)
for yml_file in project_dir.glob('**/*.yml'):
    print(yml_file)

# Or use rglob for recursive (same as glob('**/*'))
for yml_file in project_dir.rglob('*.yml'):
    print(yml_file)

# Multiple patterns
for file in project_dir.glob('inventory_*.yml'):
    print(file)

# LIST DIRECTORY CONTENTS
for item in project_dir.iterdir():
    if item.is_file():
        print(f"File: {item.name}")
    elif item.is_dir():
        print(f"Dir: {item.name}")

# FILE INFORMATION
path = Path('config.yml')

# File stats
stats = path.stat()
print(f"Size: {stats.st_size} bytes")
print(f"Modified: {stats.st_mtime}")  # Unix timestamp

# More readable modification time
from datetime import datetime
mtime = datetime.fromtimestamp(stats.st_mtime)
print(f"Modified: {mtime}")

# RESOLVING PATHS
relative = Path('../config/settings.yml')
absolute = relative.resolve()  # Full absolute path

# Check if path is absolute
Path('/home/user').is_absolute()  # True
Path('config.yml').is_absolute()  # False

# Get relative path from one path to another
base = Path('/home/user/project')
target = Path('/home/user/project/config/settings.yml')
relative = target.relative_to(base)  # Path('config/settings.yml')

# FILE OPERATIONS
source = Path('config.yml')
dest = Path('config_backup.yml')

# Rename (move)
source.rename(dest)

# Delete file
Path('temp.txt').unlink()
Path('temp.txt').unlink(missing_ok=True)  # Don't error if missing

# Delete empty directory
Path('empty_dir').rmdir()

# MATCHING PATTERNS
path = Path('inventory_production.yml')

# Match against pattern
path.match('*.yml')           # True
path.match('inventory_*.yml') # True
path.match('*.json')          # False

# PRACTICAL EXAMPLE: Find all inventory files
def find_inventories(base_dir: str) -> list[Path]:
    """Find all inventory YAML files."""
    base = Path(base_dir)
    return sorted(base.glob('inventory_*.yml'))

inventories = find_inventories('.')
for inv in inventories:
    env_name = inv.stem.replace('inventory_', '')
    print(f"Found: {env_name} -> {inv}")
```

### 🔴 Advanced Level - Production Path Patterns

```python
from pathlib import Path
from typing import Iterator, Optional, List
from dataclasses import dataclass
from datetime import datetime
import shutil
import os

@dataclass
class FileInfo:
    """Detailed file information."""
    path: Path
    size: int
    modified: datetime
    is_symlink: bool = False
    
    @classmethod
    def from_path(cls, path: Path) -> 'FileInfo':
        stat = path.stat()
        return cls(
            path=path,
            size=stat.st_size,
            modified=datetime.fromtimestamp(stat.st_mtime),
            is_symlink=path.is_symlink()
        )

class ProjectPaths:
    """Centralized path management for a project."""
    
    def __init__(self, root: str | Path):
        self.root = Path(root).resolve()
    
    @property
    def config_dir(self) -> Path:
        return self.root / 'config'
    
    @property
    def output_dir(self) -> Path:
        return self.root / 'output'
    
    @property
    def templates_dir(self) -> Path:
        return self.root / 'templates'
    
    def ensure_dirs(self) -> None:
        """Create all required directories."""
        for dir_path in [self.config_dir, self.output_dir, self.templates_dir]:
            dir_path.mkdir(parents=True, exist_ok=True)
    
    def find_configs(self, pattern: str = '*.yml') -> List[Path]:
        """Find all config files matching pattern."""
        return sorted(self.config_dir.glob(pattern))
    
    def get_output_path(self, name: str) -> Path:
        """Get path for output file, ensuring directory exists."""
        self.output_dir.mkdir(parents=True, exist_ok=True)
        return self.output_dir / name

# RECURSIVE DIRECTORY OPERATIONS
def find_files_recursive(
    root: Path,
    pattern: str = '*',
    exclude_dirs: Optional[List[str]] = None
) -> Iterator[Path]:
    """
    Find files recursively with exclusions.
    
    Args:
        root: Starting directory
        pattern: Glob pattern for files
        exclude_dirs: Directory names to skip
    """
    exclude_dirs = exclude_dirs or ['.git', '__pycache__', 'node_modules']
    
    for path in root.iterdir():
        if path.is_dir():
            if path.name not in exclude_dirs:
                yield from find_files_recursive(path, pattern, exclude_dirs)
        elif path.match(pattern):
            yield path

# SAFE PATH OPERATIONS
class SafePath:
    """Path wrapper with safety checks."""
    
    def __init__(self, path: str | Path, base_dir: Optional[Path] = None):
        self.path = Path(path)
        self.base_dir = base_dir
    
    def _validate(self) -> None:
        """Validate path is within base directory (prevent path traversal)."""
        if self.base_dir:
            try:
                self.path.resolve().relative_to(self.base_dir.resolve())
            except ValueError:
                raise ValueError(f"Path {self.path} is outside base directory")
    
    def read(self) -> str:
        """Safely read file."""
        self._validate()
        return self.path.read_text(encoding='utf-8')
    
    def write(self, content: str) -> None:
        """Safely write file."""
        self._validate()
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.path.write_text(content, encoding='utf-8')

# DIRECTORY SYNCHRONIZATION
def sync_directories(
    source: Path,
    target: Path,
    pattern: str = '*',
    delete_extra: bool = False
) -> dict:
    """
    Sync files from source to target directory.
    
    Returns dict with counts of copied, updated, deleted files.
    """
    result = {'copied': 0, 'updated': 0, 'deleted': 0}
    
    # Ensure target exists
    target.mkdir(parents=True, exist_ok=True)
    
    # Track files in source
    source_files = set()
    
    # Copy/update files from source
    for src_file in source.rglob(pattern):
        if src_file.is_file():
            rel_path = src_file.relative_to(source)
            source_files.add(rel_path)
            tgt_file = target / rel_path
            
            # Check if needs update
            needs_copy = False
            if not tgt_file.exists():
                needs_copy = True
                result['copied'] += 1
            elif src_file.stat().st_mtime > tgt_file.stat().st_mtime:
                needs_copy = True
                result['updated'] += 1
            
            if needs_copy:
                tgt_file.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(src_file, tgt_file)
    
    # Delete extra files in target
    if delete_extra:
        for tgt_file in target.rglob(pattern):
            if tgt_file.is_file():
                rel_path = tgt_file.relative_to(target)
                if rel_path not in source_files:
                    tgt_file.unlink()
                    result['deleted'] += 1
    
    return result

# TEMPORARY DIRECTORY PATTERN
from contextlib import contextmanager
import tempfile

@contextmanager
def temp_copy(source: Path):
    """Create temporary copy of a directory."""
    with tempfile.TemporaryDirectory() as temp_dir:
        temp_path = Path(temp_dir) / source.name
        shutil.copytree(source, temp_path)
        yield temp_path
        # Automatically cleaned up when context exits

# Usage
with temp_copy(Path('config')) as temp_config:
    # Modify temp_config safely
    # Changes won't affect original
    pass
```

---

## YAML Handling (ruamel.yaml) - Three Level Examples

### 🟢 Beginner Level - Basic YAML Operations

```python
from ruamel.yaml import YAML

# CREATE YAML INSTANCE
yaml = YAML()

# READING YAML FROM FILE
with open('config.yml', 'r') as f:
    data = yaml.load(f)

# data is now a dictionary
print(data['name'])           # Access like a dict
print(data.get('missing'))    # Returns None if missing
print(data.get('missing', 'default'))  # With default value

# WRITING YAML TO FILE
data = {
    'name': 'nginx',
    'version': '1.25.0',
    'replicas': 3,
    'enabled': True
}

with open('output.yml', 'w') as f:
    yaml.dump(data, f)

# OUTPUT FILE:
# name: nginx
# version: 1.25.0
# replicas: 3
# enabled: true

# READING YAML FROM STRING
from io import StringIO

yaml_string = """
name: nginx
version: 1.25.0
replicas: 3
"""

data = yaml.load(StringIO(yaml_string))
print(data['name'])  # 'nginx'

# WRITING YAML TO STRING
stream = StringIO()
yaml.dump(data, stream)
yaml_string = stream.getvalue()
print(yaml_string)

# NESTED DATA
config = """
inventory:
  envName: production
  cluster:
    size: large
    nodeCount: 5
  features:
    monitoring: true
    logging: true
"""

data = yaml.load(StringIO(config))
print(data['inventory']['envName'])       # 'production'
print(data['inventory']['cluster']['size'])  # 'large'
```

### 🟡 Intermediate Level - YAML Configuration and Preservation

```python
from ruamel.yaml import YAML
from pathlib import Path
from io import StringIO

# CONFIGURE YAML INSTANCE FOR BEST RESULTS
def create_yaml() -> YAML:
    """Create properly configured YAML instance."""
    yaml = YAML()
    yaml.preserve_quotes = True      # Keep original quote style
    yaml.default_flow_style = False  # Use block style (readable)
    yaml.indent(mapping=2, sequence=4, offset=2)
    yaml.width = 4096                # Prevent line wrapping
    return yaml

yaml = create_yaml()

# PRESERVING COMMENTS (why we use ruamel.yaml!)
yaml_with_comments = """
# Main configuration
name: nginx
version: 1.25.0  # Latest stable

# Cluster settings
cluster:
  size: large
  nodeCount: 5
"""

data = yaml.load(StringIO(yaml_with_comments))

# Modify data
data['cluster']['nodeCount'] = 10

# Comments are preserved when writing back!
stream = StringIO()
yaml.dump(data, stream)
print(stream.getvalue())
# Output keeps comments!

# SAFE NESTED ACCESS
def get_nested(data: dict, *keys, default=None):
    """Safely get nested dict value."""
    for key in keys:
        if isinstance(data, dict):
            data = data.get(key)
        else:
            return default
        if data is None:
            return default
    return data

config = {
    'inventory': {
        'cluster': {
            'size': 'large'
        }
    }
}

size = get_nested(config, 'inventory', 'cluster', 'size')  # 'large'
missing = get_nested(config, 'inventory', 'missing', 'key')  # None
with_default = get_nested(config, 'missing', default='default')  # 'default'

# MODIFYING YAML IN PLACE
def update_yaml_file(filepath: str, updates: dict) -> None:
    """Update YAML file while preserving formatting."""
    yaml = create_yaml()
    path = Path(filepath)
    
    # Load
    with open(path, 'r') as f:
        data = yaml.load(f)
    
    # Update (simple version - overwrites keys)
    data.update(updates)
    
    # Save
    with open(path, 'w') as f:
        yaml.dump(data, f)

# MULTI-DOCUMENT YAML
multi_doc = """
---
name: nginx
version: 1.25
---
name: istio
version: 1.20
---
name: prometheus
version: 2.47
"""

yaml = YAML()
documents = list(yaml.load_all(StringIO(multi_doc)))
# documents = [{'name': 'nginx', ...}, {'name': 'istio', ...}, ...]

for doc in documents:
    print(f"{doc['name']}: {doc['version']}")

# YAML ANCHORS AND ALIASES (DRY configuration)
yaml_with_anchors = """
defaults: &defaults
  timeout: 30
  retries: 3

production:
  <<: *defaults      # Merge defaults
  environment: prod
  replicas: 5

development:
  <<: *defaults      # Merge defaults
  environment: dev
  replicas: 1
"""

data = yaml.load(StringIO(yaml_with_anchors))
print(data['production']['timeout'])  # 30 (from defaults)
print(data['production']['replicas']) # 5 (overridden)
```

### 🔴 Advanced Level - Production YAML Patterns

```python
from ruamel.yaml import YAML
from ruamel.yaml.comments import CommentedMap, CommentedSeq
from pathlib import Path
from typing import Any, Dict, Optional, Iterator
from io import StringIO
import os
import re

class YAMLConfig:
    """Production YAML configuration handler."""
    
    def __init__(self):
        self._yaml = YAML()
        self._yaml.preserve_quotes = True
        self._yaml.default_flow_style = False
        self._yaml.indent(mapping=2, sequence=4, offset=2)
        self._yaml.width = 4096
        self._data: Dict[str, Any] = {}
        self._filepath: Optional[Path] = None
    
    def load(self, filepath: str | Path) -> 'YAMLConfig':
        """Load YAML file."""
        self._filepath = Path(filepath)
        with open(self._filepath, 'r', encoding='utf-8') as f:
            self._data = self._yaml.load(f) or {}
        return self
    
    def load_string(self, content: str) -> 'YAMLConfig':
        """Load from YAML string."""
        self._data = self._yaml.load(StringIO(content)) or {}
        return self
    
    def save(self, filepath: Optional[str | Path] = None) -> None:
        """Save to YAML file."""
        path = Path(filepath) if filepath else self._filepath
        if not path:
            raise ValueError("No filepath specified")
        
        path.parent.mkdir(parents=True, exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f:
            self._yaml.dump(self._data, f)
    
    def to_string(self) -> str:
        """Convert to YAML string."""
        stream = StringIO()
        self._yaml.dump(self._data, stream)
        return stream.getvalue()
    
    def get(self, *keys, default=None) -> Any:
        """Safely get nested value."""
        data = self._data
        for key in keys:
            if isinstance(data, dict):
                data = data.get(key)
            else:
                return default
            if data is None:
                return default
        return data
    
    def set(self, *keys, value: Any) -> None:
        """Set nested value, creating intermediate dicts as needed."""
        if not keys:
            return
        
        data = self._data
        for key in keys[:-1]:
            if key not in data or not isinstance(data[key], dict):
                data[key] = CommentedMap()
            data = data[key]
        data[keys[-1]] = value
    
    def delete(self, *keys) -> bool:
        """Delete nested key. Returns True if deleted."""
        if not keys:
            return False
        
        data = self._data
        for key in keys[:-1]:
            if isinstance(data, dict) and key in data:
                data = data[key]
            else:
                return False
        
        if isinstance(data, dict) and keys[-1] in data:
            del data[keys[-1]]
            return True
        return False
    
    @property
    def data(self) -> Dict[str, Any]:
        """Get raw data."""
        return self._data

# ENVIRONMENT VARIABLE RESOLUTION
class EnvResolvingYAMLConfig(YAMLConfig):
    """YAML config with ${VAR} environment variable resolution."""
    
    _env_pattern = re.compile(r'\$\{([^}:]+)(?::-([^}]*))?\}')
    
    def _resolve_string(self, value: str) -> str:
        """Replace ${VAR} or ${VAR:-default} with environment values."""
        def replace(match):
            var_name = match.group(1)
            default = match.group(2)
            env_value = os.environ.get(var_name)
            
            if env_value is not None:
                return env_value
            if default is not None:
                return default
            return match.group(0)  # Keep original if not found
        
        return self._env_pattern.sub(replace, value)
    
    def _resolve_recursive(self, data: Any) -> Any:
        """Recursively resolve environment variables."""
        if isinstance(data, dict):
            return {k: self._resolve_recursive(v) for k, v in data.items()}
        elif isinstance(data, list):
            return [self._resolve_recursive(item) for item in data]
        elif isinstance(data, str):
            return self._resolve_string(data)
        return data
    
    def resolve(self) -> 'EnvResolvingYAMLConfig':
        """Resolve all environment variables in config."""
        self._data = self._resolve_recursive(self._data)
        return self

# YAML SCHEMA VALIDATOR
from jsonschema import validate, ValidationError

class ValidatedYAMLConfig(YAMLConfig):
    """YAML config with JSON Schema validation."""
    
    def __init__(self, schema: Optional[Dict] = None):
        super().__init__()
        self._schema = schema
    
    def set_schema(self, schema: Dict) -> 'ValidatedYAMLConfig':
        """Set validation schema."""
        self._schema = schema
        return self
    
    def load_schema(self, filepath: str | Path) -> 'ValidatedYAMLConfig':
        """Load schema from file."""
        import json
        with open(filepath, 'r') as f:
            self._schema = json.load(f)
        return self
    
    def validate(self) -> list[str]:
        """Validate config against schema. Returns list of errors."""
        if not self._schema:
            return []
        
        errors = []
        try:
            validate(instance=dict(self._data), schema=self._schema)
        except ValidationError as e:
            path = ' -> '.join(str(p) for p in e.path)
            errors.append(f"{path}: {e.message}" if path else e.message)
        return errors
    
    def is_valid(self) -> bool:
        """Check if config is valid."""
        return len(self.validate()) == 0

# YAML MERGER
class YAMLMerger:
    """Merge multiple YAML files with deep merge."""
    
    def __init__(self):
        self._yaml = YAML()
        self._yaml.preserve_quotes = True
        self._result: Dict[str, Any] = {}
    
    def _deep_merge(self, base: Dict, overlay: Dict) -> Dict:
        """Deep merge overlay into base."""
        result = dict(base)
        for key, value in overlay.items():
            if (
                key in result
                and isinstance(result[key], dict)
                and isinstance(value, dict)
            ):
                result[key] = self._deep_merge(result[key], value)
            else:
                result[key] = value
        return result
    
    def merge_file(self, filepath: str | Path) -> 'YAMLMerger':
        """Merge a YAML file into result."""
        with open(filepath, 'r') as f:
            data = self._yaml.load(f) or {}
        self._result = self._deep_merge(self._result, dict(data))
        return self
    
    def merge_dict(self, data: Dict) -> 'YAMLMerger':
        """Merge a dictionary into result."""
        self._result = self._deep_merge(self._result, data)
        return self
    
    def result(self) -> Dict[str, Any]:
        """Get merged result."""
        return self._result
    
    def save(self, filepath: str | Path) -> None:
        """Save merged result to file."""
        with open(filepath, 'w') as f:
            self._yaml.dump(self._result, f)

# USAGE EXAMPLE
# config = (
#     EnvResolvingYAMLConfig()
#     .load('config.yml')
#     .resolve()
# )
# 
# print(config.get('database', 'host'))
# config.set('database', 'port', value=5432)
# config.save()
```

---

## JSON and JSON Schema - Three Level Examples

### 🟢 Beginner Level - Basic JSON Operations

```python
import json

# READING JSON FROM FILE
with open('config.json', 'r') as f:
    data = json.load(f)

# data is now a Python dict/list
print(data['name'])

# WRITING JSON TO FILE
data = {
    'name': 'nginx',
    'version': '1.25.0',
    'replicas': 3,
    'enabled': True,
    'ports': [80, 443]
}

# Write with formatting (pretty print)
with open('output.json', 'w') as f:
    json.dump(data, f, indent=2)

# OUTPUT:
# {
#   "name": "nginx",
#   "version": "1.25.0",
#   "replicas": 3,
#   "enabled": true,
#   "ports": [80, 443]
# }

# READING JSON FROM STRING
json_string = '{"name": "nginx", "version": "1.25.0"}'
data = json.loads(json_string)  # Note: loads() not load()
print(data['name'])  # 'nginx'

# WRITING JSON TO STRING
json_string = json.dumps(data)         # Compact
json_string = json.dumps(data, indent=2)  # Pretty

# PYTHON TO JSON MAPPING
# Python    ->  JSON
# dict      ->  object {}
# list      ->  array []
# str       ->  string ""
# int/float ->  number
# True      ->  true
# False     ->  false
# None      ->  null

# COMMON OPTIONS
json.dumps(data, 
    indent=2,           # Pretty print
    sort_keys=True,     # Alphabetical keys
    ensure_ascii=False, # Allow Unicode characters
)
```

### 🟡 Intermediate Level - JSON Handling and Validation

```python
import json
from pathlib import Path
from typing import Any, Dict, Optional
from datetime import datetime, date
from decimal import Decimal

# CUSTOM JSON ENCODER (for non-standard types)
class CustomEncoder(json.JSONEncoder):
    """Handle Python types that aren't JSON serializable."""
    
    def default(self, obj):
        if isinstance(obj, datetime):
            return obj.isoformat()
        if isinstance(obj, date):
            return obj.isoformat()
        if isinstance(obj, Decimal):
            return float(obj)
        if isinstance(obj, set):
            return list(obj)
        if isinstance(obj, bytes):
            return obj.decode('utf-8')
        if hasattr(obj, '__dict__'):
            return obj.__dict__
        return super().default(obj)

# Usage
data = {
    'timestamp': datetime.now(),
    'amount': Decimal('19.99'),
    'tags': {'python', 'json'}
}

json_string = json.dumps(data, cls=CustomEncoder, indent=2)
print(json_string)

# SAFE JSON LOADING
def safe_load_json(filepath: str, default: Any = None) -> Any:
    """Load JSON file with error handling."""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"File not found: {filepath}")
        return default
    except json.JSONDecodeError as e:
        print(f"Invalid JSON: {e.msg} at line {e.lineno}")
        return default

# JSON SCHEMA BASICS
# JSON Schema defines the structure of valid JSON

basic_schema = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "type": "object",
    "required": ["name", "version"],  # Required fields
    "properties": {
        "name": {
            "type": "string",
            "minLength": 1
        },
        "version": {
            "type": "string",
            "pattern": "^\\d+\\.\\d+\\.\\d+$"  # Semantic version
        },
        "replicas": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100,
            "default": 1
        },
        "enabled": {
            "type": "boolean"
        },
        "environment": {
            "type": "string",
            "enum": ["development", "staging", "production"]
        }
    },
    "additionalProperties": False  # No extra properties allowed
}

# VALIDATION WITH jsonschema
from jsonschema import validate, ValidationError, Draft7Validator

# Simple validation (raises exception on error)
config = {
    "name": "nginx",
    "version": "1.25.0",
    "replicas": 3,
    "enabled": True,
    "environment": "production"
}

try:
    validate(instance=config, schema=basic_schema)
    print("✅ Valid!")
except ValidationError as e:
    print(f"❌ Invalid: {e.message}")

# Get all errors (not just first)
validator = Draft7Validator(basic_schema)
errors = list(validator.iter_errors(config))
for error in errors:
    path = ' -> '.join(str(p) for p in error.path)
    print(f"Error at {path}: {error.message}")

# NESTED SCHEMA
nested_schema = {
    "type": "object",
    "required": ["inventory"],
    "properties": {
        "inventory": {
            "type": "object",
            "required": ["envName", "region"],
            "properties": {
                "envName": {"type": "string"},
                "region": {
                    "type": "string",
                    "enum": ["us-east-1", "eu-west-1"]
                },
                "cluster": {
                    "type": "object",
                    "properties": {
                        "size": {
                            "type": "string",
                            "enum": ["small", "medium", "large"]
                        },
                        "nodeCount": {
                            "type": "integer",
                            "minimum": 1,
                            "maximum": 10
                        }
                    }
                }
            }
        }
    }
}
```

### 🔴 Advanced Level - Production JSON Patterns

```python
import json
from pathlib import Path
from typing import Any, Dict, List, Optional, Type, TypeVar
from dataclasses import dataclass, field, asdict
from jsonschema import validate, ValidationError, Draft7Validator
from datetime import datetime

T = TypeVar('T')

# TYPE-SAFE JSON CONFIG
@dataclass
class ClusterConfig:
    size: str = "small"
    node_count: int = 1
    
    def __post_init__(self):
        valid_sizes = {"small", "medium", "large"}
        if self.size not in valid_sizes:
            raise ValueError(f"size must be one of {valid_sizes}")
        if not 1 <= self.node_count <= 10:
            raise ValueError("node_count must be between 1 and 10")

@dataclass
class InventoryConfig:
    env_name: str
    region: str
    cluster: ClusterConfig = field(default_factory=ClusterConfig)
    features: Dict[str, bool] = field(default_factory=dict)
    
    @classmethod
    def from_dict(cls, data: Dict[str, Any]) -> 'InventoryConfig':
        """Create from dictionary with validation."""
        cluster_data = data.get('cluster', {})
        return cls(
            env_name=data['envName'],
            region=data['region'],
            cluster=ClusterConfig(
                size=cluster_data.get('size', 'small'),
                node_count=cluster_data.get('nodeCount', 1)
            ),
            features=data.get('features', {})
        )
    
    def to_dict(self) -> Dict[str, Any]:
        """Convert to JSON-compatible dictionary."""
        return {
            'envName': self.env_name,
            'region': self.region,
            'cluster': {
                'size': self.cluster.size,
                'nodeCount': self.cluster.node_count
            },
            'features': self.features
        }

# SCHEMA BUILDER
class SchemaBuilder:
    """Fluent JSON Schema builder."""
    
    def __init__(self, schema_type: str = "object"):
        self._schema = {
            "$schema": "http://json-schema.org/draft-07/schema#",
            "type": schema_type
        }
        if schema_type == "object":
            self._schema["properties"] = {}
            self._schema["required"] = []
    
    def required(self, *properties: str) -> 'SchemaBuilder':
        """Mark properties as required."""
        self._schema["required"].extend(properties)
        return self
    
    def string_prop(
        self,
        name: str,
        min_length: int = None,
        max_length: int = None,
        pattern: str = None,
        enum: List[str] = None
    ) -> 'SchemaBuilder':
        """Add string property."""
        prop = {"type": "string"}
        if min_length is not None:
            prop["minLength"] = min_length
        if max_length is not None:
            prop["maxLength"] = max_length
        if pattern:
            prop["pattern"] = pattern
        if enum:
            prop["enum"] = enum
        self._schema["properties"][name] = prop
        return self
    
    def integer_prop(
        self,
        name: str,
        minimum: int = None,
        maximum: int = None
    ) -> 'SchemaBuilder':
        """Add integer property."""
        prop = {"type": "integer"}
        if minimum is not None:
            prop["minimum"] = minimum
        if maximum is not None:
            prop["maximum"] = maximum
        self._schema["properties"][name] = prop
        return self
    
    def boolean_prop(self, name: str) -> 'SchemaBuilder':
        """Add boolean property."""
        self._schema["properties"][name] = {"type": "boolean"}
        return self
    
    def object_prop(self, name: str, schema: 'SchemaBuilder') -> 'SchemaBuilder':
        """Add nested object property."""
        self._schema["properties"][name] = schema.build()
        return self
    
    def array_prop(
        self,
        name: str,
        items_schema: Dict = None,
        min_items: int = None,
        max_items: int = None
    ) -> 'SchemaBuilder':
        """Add array property."""
        prop = {"type": "array"}
        if items_schema:
            prop["items"] = items_schema
        if min_items is not None:
            prop["minItems"] = min_items
        if max_items is not None:
            prop["maxItems"] = max_items
        self._schema["properties"][name] = prop
        return self
    
    def no_additional(self) -> 'SchemaBuilder':
        """Disallow additional properties."""
        self._schema["additionalProperties"] = False
        return self
    
    def build(self) -> Dict[str, Any]:
        """Build the schema."""
        return self._schema

# Usage
cluster_schema = (
    SchemaBuilder()
    .string_prop("size", enum=["small", "medium", "large"])
    .integer_prop("nodeCount", minimum=1, maximum=10)
    .build()
)

config_schema = (
    SchemaBuilder()
    .required("envName", "region")
    .string_prop("envName", min_length=1)
    .string_prop("region", enum=["us-east-1", "eu-west-1", "ap-south-1"])
    .object_prop("cluster", SchemaBuilder()
        .string_prop("size", enum=["small", "medium", "large"])
        .integer_prop("nodeCount", minimum=1, maximum=10)
    )
    .no_additional()
    .build()
)

# CONFIG VALIDATOR CLASS
class ConfigValidator:
    """Validate configuration against JSON Schema."""
    
    def __init__(self, schema: Dict[str, Any]):
        self._schema = schema
        self._validator = Draft7Validator(schema)
    
    def validate(self, config: Dict[str, Any]) -> List[str]:
        """Validate config, return list of error messages."""
        errors = []
        for error in self._validator.iter_errors(config):
            path = ' -> '.join(str(p) for p in error.path) or 'root'
            errors.append(f"[{path}] {error.message}")
        return sorted(errors)
    
    def is_valid(self, config: Dict[str, Any]) -> bool:
        """Check if config is valid."""
        return self._validator.is_valid(config)
    
    def validate_or_raise(self, config: Dict[str, Any]) -> None:
        """Validate and raise exception if invalid."""
        errors = self.validate(config)
        if errors:
            raise ValueError(f"Configuration validation failed:\n" + "\n".join(errors))

# JSON STREAMING (for large files)
def stream_json_array(filepath: str):
    """Stream JSON array items one at a time."""
    import ijson  # pip install ijson
    
    with open(filepath, 'rb') as f:
        for item in ijson.items(f, 'item'):
            yield item

# JSON DIFF
def json_diff(a: Dict, b: Dict, path: str = '') -> List[str]:
    """Compare two JSON objects, return list of differences."""
    differences = []
    
    all_keys = set(a.keys()) | set(b.keys())
    
    for key in all_keys:
        current_path = f"{path}.{key}" if path else key
        
        if key not in a:
            differences.append(f"Added: {current_path} = {b[key]}")
        elif key not in b:
            differences.append(f"Removed: {current_path} (was {a[key]})")
        elif type(a[key]) != type(b[key]):
            differences.append(f"Type changed: {current_path}: {type(a[key]).__name__} -> {type(b[key]).__name__}")
        elif isinstance(a[key], dict):
            differences.extend(json_diff(a[key], b[key], current_path))
        elif a[key] != b[key]:
            differences.append(f"Changed: {current_path}: {a[key]} -> {b[key]}")
    
    return differences
```

---

## Jinja2 Templating - Three Level Examples

### 🟢 Beginner Level - Basic Templates

```python
from jinja2 import Template

# SIMPLE VARIABLE SUBSTITUTION
template = Template("Hello, {{ name }}!")
result = template.render(name="World")
print(result)  # Hello, World!

# MULTIPLE VARIABLES
template = Template("""
Server: {{ host }}
Port: {{ port }}
Environment: {{ environment }}
""")

result = template.render(
    host="localhost",
    port=8080,
    environment="development"
)
print(result)

# ACCESSING DICT ATTRIBUTES
template = Template("""
Name: {{ config.name }}
Version: {{ config.version }}
""")

config = {"name": "nginx", "version": "1.25"}
result = template.render(config=config)
print(result)

# USING FILTERS
template = Template("""
Uppercase: {{ name | upper }}
Lowercase: {{ name | lower }}
Default: {{ missing | default('N/A') }}
Length: {{ items | length }}
""")

result = template.render(
    name="nginx",
    items=[1, 2, 3, 4, 5]
)
print(result)

# IF STATEMENTS
template = Template("""
{% if enabled %}
Feature is enabled
{% else %}
Feature is disabled
{% endif %}
""")

print(template.render(enabled=True))   # Feature is enabled
print(template.render(enabled=False))  # Feature is disabled

# FOR LOOPS
template = Template("""
Components:
{% for component in components %}
  - {{ component }}
{% endfor %}
""")

result = template.render(components=["nginx", "istio", "prometheus"])
print(result)
```

### 🟡 Intermediate Level - Template Files and Advanced Features

```python
from jinja2 import Environment, FileSystemLoader, select_autoescape
from pathlib import Path

# SETUP JINJA2 ENVIRONMENT (for file-based templates)
templates_dir = Path('templates')
templates_dir.mkdir(exist_ok=True)

env = Environment(
    loader=FileSystemLoader(str(templates_dir)),
    autoescape=select_autoescape(['html', 'xml']),
    trim_blocks=True,      # Remove first newline after block tag
    lstrip_blocks=True,    # Remove leading whitespace before block tags
)

# TEMPLATE FILE: templates/config.yml.jinja
config_template = """
# Configuration for {{ inventory.envName }}
# Generated: {{ generated_at }}

inventory:
  envName: "{{ inventory.envName }}"
  region: "{{ inventory.region }}"
  
{% if inventory.cluster is defined %}
  cluster:
    size: "{{ inventory.cluster.size }}"
    nodeCount: {{ inventory.cluster.nodeCount }}
{% endif %}

  features:
{% for name, enabled in inventory.features.items() %}
    {{ name }}: {{ enabled | lower }}
{% endfor %}
"""

# Save template
(templates_dir / 'config.yml.jinja').write_text(config_template)

# LOAD AND RENDER TEMPLATE
template = env.get_template('config.yml.jinja')

data = {
    'inventory': {
        'envName': 'production',
        'region': 'us-east-1',
        'cluster': {
            'size': 'large',
            'nodeCount': 5
        },
        'features': {
            'monitoring': True,
            'logging': True,
            'backup': False
        }
    },
    'generated_at': '2024-01-15 10:30:00'
}

result = template.render(data)
print(result)

# LOOP VARIABLES
template = Template("""
{% for item in items %}
{{ loop.index }}: {{ item }}  {# 1-indexed #}
{{ loop.index0 }}: {{ item }} {# 0-indexed #}
First: {{ loop.first }}
Last: {{ loop.last }}
---
{% endfor %}
""")

# CONDITIONALS WITH elif
template = Template("""
{% if size == "large" %}
  replicas: 5
{% elif size == "medium" %}
  replicas: 3
{% else %}
  replicas: 1
{% endif %}
""")

# CHECK IF DEFINED
template = Template("""
{% if security is defined %}
security:
  enabled: true
  encryption: {{ security.encryption }}
{% endif %}
""")

# WHITESPACE CONTROL
# Use {%- and -%} to strip whitespace
template = Template("""
{%- for item in items -%}
{{ item }}
{%- endfor -%}
""")

# CUSTOM FILTERS
def to_yaml_bool(value):
    """Convert Python bool to YAML bool string."""
    return 'true' if value else 'false'

env.filters['yaml_bool'] = to_yaml_bool

template = env.from_string("enabled: {{ value | yaml_bool }}")
print(template.render(value=True))   # enabled: true
print(template.render(value=False))  # enabled: false

# MACROS (reusable template functions)
template = Template("""
{% macro render_resource(name, namespace, replicas=1) %}
- name: {{ name }}
  namespace: {{ namespace }}
  replicas: {{ replicas }}
{% endmacro %}

resources:
{{ render_resource('nginx', 'web', 3) }}
{{ render_resource('redis', 'cache') }}
""")
print(template.render())
```

### 🔴 Advanced Level - Production Template Patterns

```python
from jinja2 import (
    Environment, FileSystemLoader, BaseLoader, 
    select_autoescape, StrictUndefined, DebugUndefined
)
from pathlib import Path
from typing import Dict, Any, List, Optional
from datetime import datetime

# PRODUCTION TEMPLATE ENGINE
class TemplateEngine:
    """Production-ready template engine."""
    
    def __init__(
        self,
        template_dirs: List[str | Path],
        strict: bool = True
    ):
        self._env = Environment(
            loader=FileSystemLoader([str(d) for d in template_dirs]),
            autoescape=select_autoescape(['html', 'xml']),
            trim_blocks=True,
            lstrip_blocks=True,
            undefined=StrictUndefined if strict else DebugUndefined,
        )
        self._setup_filters()
        self._setup_globals()
    
    def _setup_filters(self):
        """Add custom filters."""
        
        def yaml_bool(value: bool) -> str:
            return 'true' if value else 'false'
        
        def quote(value: str) -> str:
            return f'"{value}"'
        
        def to_yaml_list(items: list, indent: int = 0) -> str:
            prefix = ' ' * indent
            return '\n'.join(f'{prefix}- {item}' for item in items)
        
        def env_var(name: str, default: str = '') -> str:
            import os
            return os.environ.get(name, default)
        
        self._env.filters['yaml_bool'] = yaml_bool
        self._env.filters['quote'] = quote
        self._env.filters['to_yaml_list'] = to_yaml_list
        self._env.filters['env_var'] = env_var
    
    def _setup_globals(self):
        """Add global variables/functions."""
        self._env.globals['now'] = datetime.now
        self._env.globals['env'] = lambda k, d='': __import__('os').environ.get(k, d)
    
    def render(
        self,
        template_name: str,
        context: Dict[str, Any],
        output_path: Optional[str | Path] = None
    ) -> str:
        """Render template with context."""
        template = self._env.get_template(template_name)
        result = template.render(**context)
        
        if output_path:
            Path(output_path).parent.mkdir(parents=True, exist_ok=True)
            Path(output_path).write_text(result)
        
        return result
    
    def render_string(self, template_str: str, context: Dict[str, Any]) -> str:
        """Render template from string."""
        template = self._env.from_string(template_str)
        return template.render(**context)

# INVENTORY GENERATOR
class InventoryGenerator:
    """Generate inventory files from templates and config."""
    
    def __init__(self, template_dir: str | Path, output_dir: str | Path):
        self._template_dir = Path(template_dir)
        self._output_dir = Path(output_dir)
        self._engine = TemplateEngine([template_dir])
    
    def generate(
        self,
        template_name: str,
        config: Dict[str, Any],
        output_name: Optional[str] = None
    ) -> Path:
        """Generate inventory file from config."""
        # Add metadata
        context = {
            **config,
            'generated_at': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'generator_version': '1.0.0',
        }
        
        # Determine output filename
        if output_name is None:
            # Render output name from template if it contains variables
            name_template = self._engine._env.from_string(
                template_name.replace('.jinja', '')
            )
            output_name = name_template.render(context)
        
        output_path = self._output_dir / output_name
        
        # Render
        self._engine.render(template_name, context, output_path)
        
        return output_path
    
    def generate_batch(
        self,
        template_name: str,
        configs: List[Dict[str, Any]]
    ) -> List[Path]:
        """Generate multiple inventory files."""
        return [
            self.generate(template_name, config)
            for config in configs
        ]

# TEMPLATE INHERITANCE EXAMPLE
# base.yml.jinja
base_template = """
{# Base template with common structure #}
{% block header %}
# Auto-generated configuration
# Generated: {{ generated_at | default('unknown') }}
{% endblock %}

{% block content %}
{% endblock %}

{% block footer %}
# End of configuration
{% endblock %}
"""

# inventory.yml.jinja (extends base)
inventory_template = """
{% extends "base.yml.jinja" %}

{% block content %}
inventory:
  envName: "{{ inventory.envName }}"
  region: "{{ inventory.region }}"
  
  cluster:
    size: "{{ inventory.cluster.size | default('small') }}"
    nodeCount: {{ inventory.cluster.nodeCount | default(1) }}
  
  {% if inventory.features is defined %}
  features:
    {% for feature, enabled in inventory.features.items() %}
    {{ feature }}: {{ enabled | yaml_bool }}
    {% endfor %}
  {% endif %}
{% endblock %}
"""

# SECURE TEMPLATE RENDERING
class SecureTemplateEngine:
    """Template engine with sandboxed execution."""
    
    from jinja2 import sandbox
    
    def __init__(self, template_dirs: List[str | Path]):
        self._env = sandbox.SandboxedEnvironment(
            loader=FileSystemLoader([str(d) for d in template_dirs]),
        )
    
    def render(self, template_name: str, context: Dict[str, Any]) -> str:
        """Render with sandboxed execution (safe with untrusted input)."""
        template = self._env.get_template(template_name)
        return template.render(**context)

# TEMPLATE TESTING UTILITIES
class TemplateTestCase:
    """Base class for template tests."""
    
    def __init__(self, engine: TemplateEngine):
        self.engine = engine
    
    def assert_renders(
        self,
        template_name: str,
        context: Dict[str, Any],
        contains: List[str] = None,
        not_contains: List[str] = None
    ) -> str:
        """Assert template renders correctly."""
        result = self.engine.render(template_name, context)
        
        if contains:
            for text in contains:
                assert text in result, f"Expected '{text}' in result"
        
        if not_contains:
            for text in not_contains:
                assert text not in result, f"Did not expect '{text}' in result"
        
        return result
    
    def assert_valid_yaml(self, template_name: str, context: Dict[str, Any]) -> Dict:
        """Assert template produces valid YAML."""
        from ruamel.yaml import YAML
        from io import StringIO
        
        result = self.engine.render(template_name, context)
        yaml = YAML()
        return yaml.load(StringIO(result))
```

---

## Regular Expressions - Three Level Examples

### 🟢 Beginner Level - Basic Pattern Matching

```python
import re

# BASIC MATCHING

# Check if pattern exists in string
text = "inventory_production.yml"

# match() - checks at START of string only
match = re.match(r'inventory', text)
if match:
    print("Starts with 'inventory'")  # This prints

# search() - finds ANYWHERE in string
match = re.search(r'production', text)
if match:
    print("Contains 'production'")  # This prints

# findall() - find ALL occurrences
text = "version 1.25.0, previous 1.24.0"
versions = re.findall(r'\d+\.\d+\.\d+', text)
print(versions)  # ['1.25.0', '1.24.0']

# COMMON PATTERNS
# \d  - any digit (0-9)
# \w  - any word character (a-z, A-Z, 0-9, _)
# \s  - any whitespace
# .   - any character (except newline)
# *   - zero or more of previous
# +   - one or more of previous
# ?   - zero or one of previous
# ^   - start of string
# $   - end of string

# Examples
re.search(r'\d+', 'port 8080')      # Matches '8080'
re.search(r'\w+', 'hello_world')    # Matches 'hello_world'
re.search(r'^inventory', text)      # Matches at start only
re.search(r'\.yml$', text)          # Matches at end only

# CAPTURING GROUPS - extract parts of match
text = "inventory_production.yml"
match = re.search(r'inventory_(\w+)\.yml', text)
if match:
    env_name = match.group(1)  # 'production'
    full_match = match.group(0)  # 'inventory_production.yml'

# SUBSTITUTION
text = "port: 8080"
new_text = re.sub(r'\d+', '9090', text)
print(new_text)  # 'port: 9090'

# Replace multiple
text = "version 1.25.0"
new_text = re.sub(r'\d', 'X', text)
print(new_text)  # 'version X.XX.X'
```

### 🟡 Intermediate Level - Advanced Patterns and Groups

```python
import re
from typing import Optional, List, Dict

# COMPILE PATTERNS (for reuse - more efficient)
inventory_pattern = re.compile(r'inventory_(\w+)\.yml')

# Use compiled pattern
files = ['inventory_prod.yml', 'inventory_dev.yml', 'config.yml']
for f in files:
    match = inventory_pattern.search(f)
    if match:
        print(f"Found: {match.group(1)}")

# NAMED GROUPS
pattern = re.compile(r'(?P<name>\w+)-(?P<version>\d+\.\d+\.\d+)')
match = pattern.search('nginx-1.25.0')
if match:
    print(match.group('name'))     # 'nginx'
    print(match.group('version'))  # '1.25.0'
    print(match.groupdict())       # {'name': 'nginx', 'version': '1.25.0'}

# NON-CAPTURING GROUPS (?:...)
# Useful when you need grouping but don't want to capture
pattern = re.compile(r'(?:http|https)://(\w+)')
match = pattern.search('https://example.com')
if match:
    print(match.group(1))  # 'example' (not 'https')

# LOOKAHEAD AND LOOKBEHIND
# Positive lookahead (?=...) - match if followed by
# Negative lookahead (?!...) - match if NOT followed by
# Positive lookbehind (?<=...) - match if preceded by
# Negative lookbehind (?<!...) - match if NOT preceded by

# Find 'version' only if followed by number
text = "version 1.25, latest version"
matches = re.findall(r'version(?=\s+\d)', text)
print(matches)  # ['version'] (only the first one)

# Find numbers preceded by 'v'
text = "v1.25 and version 1.24"
matches = re.findall(r'(?<=v)\d+\.\d+', text)
print(matches)  # ['1.25']

# GREEDY VS NON-GREEDY
text = '<tag>content</tag>'

# Greedy (default) - matches as much as possible
match = re.search(r'<.*>', text)
print(match.group())  # '<tag>content</tag>'

# Non-greedy (?) - matches as little as possible
match = re.search(r'<.*?>', text)
print(match.group())  # '<tag>'

# FLAGS
text = "NGINX nginx Nginx"

# Case insensitive
matches = re.findall(r'nginx', text, re.IGNORECASE)
print(matches)  # ['NGINX', 'nginx', 'Nginx']

# Multiline (^ and $ match line boundaries)
text = "line1\nline2\nline3"
matches = re.findall(r'^line\d', text, re.MULTILINE)
print(matches)  # ['line1', 'line2', 'line3']

# DOTALL (. matches newline too)
text = "start\nmiddle\nend"
match = re.search(r'start.*end', text, re.DOTALL)
print(match.group())  # 'start\nmiddle\nend'

# VERBOSE (allows comments and whitespace)
pattern = re.compile(r'''
    (\d{4})    # Year
    -
    (\d{2})    # Month  
    -
    (\d{2})    # Day
''', re.VERBOSE)

match = pattern.search('2024-01-15')
print(match.groups())  # ('2024', '01', '15')

# SUBSTITUTION WITH FUNCTION
def double_numbers(match):
    return str(int(match.group()) * 2)

text = "port 8080, timeout 30"
result = re.sub(r'\d+', double_numbers, text)
print(result)  # 'port 16160, timeout 60'

# SUBSTITUTION WITH BACKREFERENCE
text = "John Smith"
result = re.sub(r'(\w+) (\w+)', r'\2, \1', text)
print(result)  # 'Smith, John'
```

### 🔴 Advanced Level - Production Regex Patterns

```python
import re
from typing import Optional, List, Dict, Iterator, NamedTuple
from dataclasses import dataclass

# ENVIRONMENT VARIABLE RESOLVER
class EnvVarResolver:
    """Resolve ${VAR} and ${VAR:-default} patterns."""
    
    # Pattern: ${VAR} or ${VAR:-default}
    PATTERN = re.compile(r'\$\{([^}:]+)(?::-([^}]*))?\}')
    
    def __init__(self, variables: Dict[str, str]):
        self._vars = variables
    
    def resolve(self, text: str) -> str:
        """Resolve all environment variables in text."""
        def replace(match):
            var_name = match.group(1)
            default = match.group(2)
            
            value = self._vars.get(var_name)
            if value is not None:
                return value
            if default is not None:
                return default
            return match.group(0)  # Keep original
        
        return self.PATTERN.sub(replace, text)
    
    def find_variables(self, text: str) -> List[str]:
        """Find all variable names in text."""
        return [m.group(1) for m in self.PATTERN.finditer(text)]

# Usage
resolver = EnvVarResolver({'REGION': 'us-east-1', 'ENV': 'prod'})
text = "region: ${REGION}, environment: ${ENV}, timeout: ${TIMEOUT:-30}"
print(resolver.resolve(text))
# region: us-east-1, environment: prod, timeout: 30

# SEMANTIC VERSION PARSER
@dataclass
class SemanticVersion:
    major: int
    minor: int
    patch: int
    prerelease: Optional[str] = None
    build: Optional[str] = None
    
    # https://semver.org/ compliant pattern
    PATTERN = re.compile(r'''
        ^
        (?P<major>0|[1-9]\d*)
        \.
        (?P<minor>0|[1-9]\d*)
        \.
        (?P<patch>0|[1-9]\d*)
        (?:-(?P<prerelease>(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?
        (?:\+(?P<build>[0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?
        $
    ''', re.VERBOSE)
    
    @classmethod
    def parse(cls, version: str) -> Optional['SemanticVersion']:
        """Parse semantic version string."""
        match = cls.PATTERN.match(version)
        if not match:
            return None
        
        return cls(
            major=int(match.group('major')),
            minor=int(match.group('minor')),
            patch=int(match.group('patch')),
            prerelease=match.group('prerelease'),
            build=match.group('build')
        )
    
    def __str__(self) -> str:
        result = f"{self.major}.{self.minor}.{self.patch}"
        if self.prerelease:
            result += f"-{self.prerelease}"
        if self.build:
            result += f"+{self.build}"
        return result

# Usage
v = SemanticVersion.parse("1.25.0-beta.1+build.123")
print(f"Major: {v.major}, Minor: {v.minor}")  # Major: 1, Minor: 25

# LOG PARSER
class LogEntry(NamedTuple):
    timestamp: str
    level: str
    component: str
    message: str

class LogParser:
    """Parse structured log entries."""
    
    # Pattern: 2024-01-15 10:30:45 [INFO] [nginx] Message here
    PATTERN = re.compile(r'''
        ^
        (?P<timestamp>\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2})
        \s+
        \[(?P<level>DEBUG|INFO|WARNING|ERROR|CRITICAL)\]
        \s+
        \[(?P<component>\w+)\]
        \s+
        (?P<message>.+)
        $
    ''', re.VERBOSE)
    
    def parse_line(self, line: str) -> Optional[LogEntry]:
        """Parse a single log line."""
        match = self.PATTERN.match(line.strip())
        if not match:
            return None
        return LogEntry(**match.groupdict())
    
    def parse_file(self, filepath: str) -> Iterator[LogEntry]:
        """Parse all entries from log file."""
        with open(filepath, 'r') as f:
            for line in f:
                entry = self.parse_line(line)
                if entry:
                    yield entry
    
    def filter_errors(self, filepath: str) -> List[LogEntry]:
        """Get all error entries."""
        return [
            entry for entry in self.parse_file(filepath)
            if entry.level in ('ERROR', 'CRITICAL')
        ]

# INVENTORY FILENAME PARSER
class InventoryParser:
    """Parse inventory filenames and extract metadata."""
    
    # Pattern: inventory_<env>_<region>.yml or inventory_<env>.yml
    PATTERN = re.compile(r'''
        ^inventory_
        (?P<environment>[a-z0-9]+)
        (?:_(?P<region>[a-z]+-[a-z]+-\d+))?
        \.ya?ml$
    ''', re.VERBOSE | re.IGNORECASE)
    
    @classmethod
    def parse(cls, filename: str) -> Optional[Dict[str, str]]:
        """Parse inventory filename."""
        match = cls.PATTERN.match(filename)
        if not match:
            return None
        
        result = {'environment': match.group('environment')}
        if match.group('region'):
            result['region'] = match.group('region')
        return result
    
    @classmethod
    def find_inventories(cls, directory: str) -> List[Dict[str, str]]:
        """Find all inventory files in directory."""
        from pathlib import Path
        
        results = []
        for path in Path(directory).glob('inventory_*.y*ml'):
            parsed = cls.parse(path.name)
            if parsed:
                parsed['filepath'] = str(path)
                results.append(parsed)
        return results

# CONFIGURATION SANITIZER
class ConfigSanitizer:
    """Sanitize sensitive data in configuration."""
    
    SENSITIVE_PATTERNS = [
        (re.compile(r'(password\s*[:=]\s*)(\S+)', re.IGNORECASE), r'\1****'),
        (re.compile(r'(api_key\s*[:=]\s*)(\S+)', re.IGNORECASE), r'\1****'),
        (re.compile(r'(secret\s*[:=]\s*)(\S+)', re.IGNORECASE), r'\1****'),
        (re.compile(r'(token\s*[:=]\s*)(\S+)', re.IGNORECASE), r'\1****'),
        (re.compile(r'(Bearer\s+)(\S+)', re.IGNORECASE), r'\1****'),
    ]
    
    @classmethod
    def sanitize(cls, text: str) -> str:
        """Replace sensitive values with ****."""
        result = text
        for pattern, replacement in cls.SENSITIVE_PATTERNS:
            result = pattern.sub(replacement, result)
        return result

# Usage
config = """
database:
  password: super_secret_123
  api_key: abcd1234
  token: xyz789
"""
print(ConfigSanitizer.sanitize(config))
# password: ****
# api_key: ****
# token: ****
```

---

# 🏁 Phase 2 Complete Examples Summary

You now have three levels of examples for every Phase 2 topic:

| Topic | Beginner | Intermediate | Advanced |
|-------|----------|--------------|----------|
| File I/O | read/write basics | encoding, error handling | streaming, locking |
| pathlib | Path basics, glob | properties, operations | production patterns |
| YAML | load/dump basics | preservation, nested access | validators, mergers |
| JSON | load/dump basics | custom encoders, schema | type-safe config |
| Jinja2 | variables, loops, ifs | template files, macros | inheritance, security |
| Regex | match, search, findall | groups, lookahead | parsers, sanitizers |

**Next:** Continue to [Phase 3 - OOP & Patterns](./phase-3-oop-patterns.md) for classes, inheritance, and design patterns!
