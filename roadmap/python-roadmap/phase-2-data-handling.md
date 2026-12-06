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
