# Phase 2 Exercises: Data Handling & File I/O

[⬅️ Back to Phase 2](../../phase-2-data-handling.md) | [📚 Main Roadmap](../../README.md)

Complete these exercises after studying each week's topics. Each exercise has a collapsible solution - try to solve it yourself first!

---

## Week 1 Exercises: File I/O and Path Operations

### Exercise 2.1: pathlib Basics {#exercise-21-pathlib-basics}

**Objective**: Master pathlib for file path operations.

```python
from pathlib import Path

# TODO: Complete these tasks using pathlib

# 1. Get the current working directory
# 2. Create a Path object for "config/environments/production.yaml"
# 3. Get just the filename (production.yaml)
# 4. Get the file extension (.yaml)
# 5. Get the stem (production)
# 6. Get the parent directory (config/environments)
# 7. Check if the path exists
# 8. Create a new path by joining: base / "helm" / "values.yaml"
```

<details>
<summary>✅ Click to see solution</summary>

```python
from pathlib import Path

# 1. Get the current working directory
cwd = Path.cwd()
print(f"Current directory: {cwd}")

# 2. Create a Path object for "config/environments/production.yaml"
config_path = Path("config/environments/production.yaml")
print(f"Config path: {config_path}")

# 3. Get just the filename (production.yaml)
filename = config_path.name
print(f"Filename: {filename}")  # production.yaml

# 4. Get the file extension (.yaml)
extension = config_path.suffix
print(f"Extension: {extension}")  # .yaml

# 5. Get the stem (production)
stem = config_path.stem
print(f"Stem: {stem}")  # production

# 6. Get the parent directory (config/environments)
parent = config_path.parent
print(f"Parent: {parent}")  # config/environments

# 7. Check if the path exists
exists = config_path.exists()
print(f"Exists: {exists}")  # True or False

# 8. Create a new path by joining: base / "helm" / "values.yaml"
base = Path("/home/user/project")
new_path = base / "helm" / "values.yaml"
print(f"New path: {new_path}")  # /home/user/project/helm/values.yaml

# Alternative using joinpath
new_path_alt = base.joinpath("helm", "values.yaml")
print(f"Alt path: {new_path_alt}")  # /home/user/project/helm/values.yaml
```

**Key Points**:
- `Path.cwd()` returns current working directory
- Use `/` operator to join paths (more readable than `os.path.join`)
- `.name`, `.stem`, `.suffix`, `.parent` are path properties, not methods
- `.exists()` is a method that returns bool

</details>

---

### Exercise 2.2: Directory Operations {#exercise-22-directory-operations}

**Objective**: Create and manage directory structures programmatically.

```python
from pathlib import Path
import shutil

# TODO: Create a function that sets up a project structure

def create_project_structure(base_path: str) -> dict:
    """
    Create this directory structure:
    
    {base_path}/
    ├── src/
    │   ├── components/
    │   └── utils/
    ├── tests/
    ├── config/
    │   ├── dev/
    │   ├── staging/
    │   └── prod/
    └── docs/
    
    Return a dict with all created paths.
    """
    pass


def cleanup_project(base_path: str):
    """Remove the entire project structure."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from pathlib import Path
import shutil

def create_project_structure(base_path: str) -> dict:
    """
    Create a project directory structure.
    
    Args:
        base_path: Root directory for the project
    
    Returns:
        dict: Dictionary containing all created paths
    """
    base = Path(base_path)
    
    # Define all directories to create
    directories = [
        "src/components",
        "src/utils",
        "tests",
        "config/dev",
        "config/staging",
        "config/prod",
        "docs",
    ]
    
    created_paths = {"base": base}
    
    for dir_path in directories:
        full_path = base / dir_path
        full_path.mkdir(parents=True, exist_ok=True)
        # Store path with key like "src/components" -> src_components
        key = dir_path.replace("/", "_")
        created_paths[key] = full_path
        print(f"Created: {full_path}")
    
    return created_paths


def cleanup_project(base_path: str):
    """
    Remove the entire project structure.
    
    Args:
        base_path: Root directory to remove
    """
    base = Path(base_path)
    
    if base.exists():
        shutil.rmtree(base)
        print(f"Removed: {base}")
    else:
        print(f"Path does not exist: {base}")


# Test it
if __name__ == "__main__":
    # Create
    paths = create_project_structure("./my_project")
    print(f"\nCreated {len(paths)} directories")
    
    # List created structure
    print("\nStructure:")
    for key, path in paths.items():
        print(f"  {key}: {path}")
    
    # Cleanup (uncomment to test)
    # cleanup_project("./my_project")
```

**Key Points**:
- `mkdir(parents=True)` creates parent directories like `mkdir -p`
- `exist_ok=True` prevents error if directory already exists
- `shutil.rmtree()` removes directory and all contents (be careful!)
- Always check `.exists()` before removing

</details>

---

### Exercise 2.3: File Reading Patterns {#exercise-23-file-reading-patterns}

**Objective**: Implement efficient file reading strategies for different scenarios.

```python
from pathlib import Path

# TODO: Implement different file reading strategies

def read_entire_file(path: str) -> str:
    """Read entire file content."""
    pass


def read_lines(path: str) -> list:
    """Read file as list of lines (without newlines)."""
    pass


def read_large_file(path: str, chunk_size: int = 1024):
    """Generator that yields chunks of a large file."""
    pass


def count_lines(path: str) -> int:
    """Count lines in file without loading entire file into memory."""
    pass


def find_in_file(path: str, search_term: str) -> list:
    """Return list of (line_number, line_content) for lines containing search_term."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from pathlib import Path
from typing import Generator, List, Tuple


def read_entire_file(path: str) -> str:
    """
    Read entire file content.
    
    Good for: Small files, config files, templates
    Bad for: Large files (loads all into memory)
    """
    file_path = Path(path)
    return file_path.read_text(encoding='utf-8')


def read_lines(path: str) -> List[str]:
    """
    Read file as list of lines (without trailing newlines).
    
    Good for: Line-by-line processing of small-medium files
    """
    file_path = Path(path)
    with open(file_path, 'r', encoding='utf-8') as f:
        return [line.rstrip('\n') for line in f]


def read_large_file(path: str, chunk_size: int = 1024) -> Generator[str, None, None]:
    """
    Generator that yields chunks of a large file.
    
    Good for: Processing huge files without loading into memory
    
    Args:
        path: Path to file
        chunk_size: Bytes to read at a time (default: 1KB)
    
    Yields:
        str: Chunks of the file content
    """
    file_path = Path(path)
    with open(file_path, 'r', encoding='utf-8') as f:
        while True:
            chunk = f.read(chunk_size)
            if not chunk:
                break
            yield chunk


def count_lines(path: str) -> int:
    """
    Count lines in file without loading entire file into memory.
    
    Memory efficient - processes one line at a time.
    """
    file_path = Path(path)
    count = 0
    with open(file_path, 'r', encoding='utf-8') as f:
        for _ in f:
            count += 1
    return count


def find_in_file(path: str, search_term: str) -> List[Tuple[int, str]]:
    """
    Return list of (line_number, line_content) for lines containing search_term.
    
    Args:
        path: Path to file
        search_term: String to search for (case-sensitive)
    
    Returns:
        List of tuples: (line_number, line_content)
        Line numbers are 1-indexed.
    """
    file_path = Path(path)
    results = []
    
    with open(file_path, 'r', encoding='utf-8') as f:
        for line_num, line in enumerate(f, start=1):
            if search_term in line:
                results.append((line_num, line.rstrip('\n')))
    
    return results


# Alternative find_in_file with case-insensitive option
def find_in_file_advanced(
    path: str, 
    search_term: str, 
    case_sensitive: bool = True,
    context_lines: int = 0
) -> List[dict]:
    """
    Advanced search with options.
    
    Args:
        path: Path to file
        search_term: String to search for
        case_sensitive: Whether search is case-sensitive
        context_lines: Number of lines before/after to include
    
    Returns:
        List of dicts with 'line_num', 'content', 'before', 'after'
    """
    file_path = Path(path)
    
    # Read all lines for context support
    with open(file_path, 'r', encoding='utf-8') as f:
        lines = [line.rstrip('\n') for line in f]
    
    results = []
    search = search_term if case_sensitive else search_term.lower()
    
    for idx, line in enumerate(lines):
        compare_line = line if case_sensitive else line.lower()
        
        if search in compare_line:
            result = {
                'line_num': idx + 1,
                'content': line,
            }
            
            if context_lines > 0:
                start = max(0, idx - context_lines)
                end = min(len(lines), idx + context_lines + 1)
                result['before'] = lines[start:idx]
                result['after'] = lines[idx + 1:end]
            
            results.append(result)
    
    return results


# Test it
if __name__ == "__main__":
    # Create test file
    test_file = Path("test_file.txt")
    test_content = """Line 1: Hello World
Line 2: Python is great
Line 3: hello again
Line 4: Goodbye World
Line 5: The end"""
    test_file.write_text(test_content)
    
    # Test functions
    print("Full content:")
    print(read_entire_file("test_file.txt"))
    
    print("\nAs lines:")
    print(read_lines("test_file.txt"))
    
    print(f"\nLine count: {count_lines('test_file.txt')}")
    
    print("\nSearch for 'Hello':")
    for line_num, content in find_in_file("test_file.txt", "Hello"):
        print(f"  Line {line_num}: {content}")
    
    # Cleanup
    test_file.unlink()
```

**Key Points**:
- Use `Path.read_text()` for simple small file reads
- Use context manager (`with open(...)`) for more control
- Iterate over file object directly for memory-efficient line processing
- Use generators for processing huge files
- Always specify `encoding='utf-8'` for consistency

</details>

---

### Exercise 2.4: Glob Patterns {#exercise-24-glob-patterns}

**Objective**: Use glob patterns to find files matching criteria.

```python
from pathlib import Path

# TODO: Use glob to find files

def find_yaml_files(directory: str) -> list:
    """Find all .yaml and .yml files in directory (not recursive)."""
    pass


def find_all_yaml_recursive(directory: str) -> list:
    """Find all .yaml and .yml files recursively."""
    pass


def find_python_tests(directory: str) -> list:
    """Find all files matching test_*.py recursively."""
    pass


def find_helm_charts(directory: str) -> list:
    """Find all Chart.yaml files (indicates Helm chart root)."""
    pass


def find_large_files(directory: str, min_size_mb: float = 1.0) -> list:
    """Find all files larger than min_size_mb."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from pathlib import Path
from typing import List


def find_yaml_files(directory: str) -> List[Path]:
    """
    Find all .yaml and .yml files in directory (not recursive).
    
    Args:
        directory: Directory to search in
    
    Returns:
        List of Path objects
    """
    dir_path = Path(directory)
    
    # Find both .yaml and .yml extensions
    yaml_files = list(dir_path.glob("*.yaml"))
    yml_files = list(dir_path.glob("*.yml"))
    
    return sorted(yaml_files + yml_files)


def find_all_yaml_recursive(directory: str) -> List[Path]:
    """
    Find all .yaml and .yml files recursively.
    
    Uses ** for recursive matching.
    """
    dir_path = Path(directory)
    
    # ** matches any number of directories
    yaml_files = list(dir_path.glob("**/*.yaml"))
    yml_files = list(dir_path.glob("**/*.yml"))
    
    return sorted(yaml_files + yml_files)


def find_python_tests(directory: str) -> List[Path]:
    """
    Find all files matching test_*.py recursively.
    
    Convention: pytest discovers files named test_*.py or *_test.py
    """
    dir_path = Path(directory)
    
    # Find test files
    test_files = list(dir_path.glob("**/test_*.py"))
    
    # Also find *_test.py pattern
    test_files.extend(dir_path.glob("**/*_test.py"))
    
    # Remove duplicates and sort
    return sorted(set(test_files))


def find_helm_charts(directory: str) -> List[Path]:
    """
    Find all Chart.yaml files (indicates Helm chart root).
    
    Each Chart.yaml represents a Helm chart's root directory.
    """
    dir_path = Path(directory)
    
    return sorted(dir_path.glob("**/Chart.yaml"))


def find_large_files(directory: str, min_size_mb: float = 1.0) -> List[tuple]:
    """
    Find all files larger than min_size_mb.
    
    Args:
        directory: Directory to search
        min_size_mb: Minimum file size in megabytes
    
    Returns:
        List of tuples: (path, size_mb)
    """
    dir_path = Path(directory)
    min_size_bytes = min_size_mb * 1024 * 1024
    
    large_files = []
    
    # ** matches all files recursively
    for file_path in dir_path.glob("**/*"):
        if file_path.is_file():
            size = file_path.stat().st_size
            if size >= min_size_bytes:
                size_mb = size / (1024 * 1024)
                large_files.append((file_path, round(size_mb, 2)))
    
    # Sort by size, largest first
    return sorted(large_files, key=lambda x: x[1], reverse=True)


# Additional utility function
def find_files_by_pattern(directory: str, pattern: str, recursive: bool = True) -> List[Path]:
    """
    Generic file finder with custom pattern.
    
    Args:
        directory: Directory to search
        pattern: Glob pattern (e.g., "*.py", "config_*.yaml")
        recursive: Whether to search subdirectories
    
    Returns:
        List of matching Path objects
    """
    dir_path = Path(directory)
    
    if recursive:
        full_pattern = f"**/{pattern}"
    else:
        full_pattern = pattern
    
    return sorted(dir_path.glob(full_pattern))


# Test it
if __name__ == "__main__":
    # Create test structure
    test_dir = Path("test_glob")
    test_dir.mkdir(exist_ok=True)
    
    (test_dir / "config.yaml").write_text("test: 1")
    (test_dir / "values.yml").write_text("test: 2")
    (test_dir / "subdir").mkdir(exist_ok=True)
    (test_dir / "subdir" / "nested.yaml").write_text("test: 3")
    (test_dir / "subdir" / "test_example.py").write_text("# test")
    (test_dir / "Chart.yaml").write_text("name: mychart")
    
    print("YAML files (non-recursive):")
    for f in find_yaml_files("test_glob"):
        print(f"  {f}")
    
    print("\nYAML files (recursive):")
    for f in find_all_yaml_recursive("test_glob"):
        print(f"  {f}")
    
    print("\nPython tests:")
    for f in find_python_tests("test_glob"):
        print(f"  {f}")
    
    print("\nHelm charts:")
    for f in find_helm_charts("test_glob"):
        print(f"  {f}")
    
    # Cleanup
    import shutil
    shutil.rmtree(test_dir)
```

**Glob Pattern Reference**:
- `*` - matches any characters except `/`
- `**` - matches any characters including `/` (recursive)
- `?` - matches single character
- `[abc]` - matches a, b, or c
- `[!abc]` - matches anything except a, b, c

</details>

---

### Exercise 2.5: Environment Variables {#exercise-25-environment-variables}

**Objective**: Read and use environment variables for configuration.

```python
import os
from typing import Any

# TODO: Create a function that reads config from environment

def get_config_from_env() -> dict:
    """
    Get configuration from environment variables.
    
    Expected variables:
    - ENVIRONMENT (default: "development")
    - AWS_REGION (default: "us-east-1")
    - DEBUG (default: "false", convert to bool)
    - LOG_LEVEL (default: "INFO")
    - MAX_RETRIES (default: "3", convert to int)
    
    Returns:
        dict with configuration values
    """
    pass


def get_env_bool(name: str, default: bool = False) -> bool:
    """Get environment variable as boolean."""
    pass


def get_env_int(name: str, default: int = 0) -> int:
    """Get environment variable as integer."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import os
from typing import Any, Optional


def get_env_bool(name: str, default: bool = False) -> bool:
    """
    Get environment variable as boolean.
    
    Truthy values: "true", "1", "yes", "on" (case-insensitive)
    Falsy values: "false", "0", "no", "off", "" or not set
    
    Args:
        name: Environment variable name
        default: Default value if not set
    
    Returns:
        Boolean value
    """
    value = os.getenv(name, "").lower().strip()
    
    if not value:
        return default
    
    return value in ("true", "1", "yes", "on")


def get_env_int(name: str, default: int = 0) -> int:
    """
    Get environment variable as integer.
    
    Args:
        name: Environment variable name
        default: Default value if not set or invalid
    
    Returns:
        Integer value
    """
    value = os.getenv(name, "")
    
    if not value:
        return default
    
    try:
        return int(value)
    except ValueError:
        return default


def get_env_list(name: str, separator: str = ",", default: list = None) -> list:
    """
    Get environment variable as list.
    
    Example: ALLOWED_HOSTS=host1,host2,host3 -> ["host1", "host2", "host3"]
    
    Args:
        name: Environment variable name
        separator: Character to split on (default: comma)
        default: Default list if not set
    
    Returns:
        List of strings
    """
    if default is None:
        default = []
    
    value = os.getenv(name, "")
    
    if not value:
        return default
    
    return [item.strip() for item in value.split(separator) if item.strip()]


def get_config_from_env() -> dict:
    """
    Get configuration from environment variables.
    
    Returns:
        dict with configuration values
    """
    return {
        "environment": os.getenv("ENVIRONMENT", "development"),
        "aws_region": os.getenv("AWS_REGION", "us-east-1"),
        "debug": get_env_bool("DEBUG", False),
        "log_level": os.getenv("LOG_LEVEL", "INFO"),
        "max_retries": get_env_int("MAX_RETRIES", 3),
    }


# More advanced: Configuration class
class EnvConfig:
    """
    Configuration manager that reads from environment.
    
    Usage:
        config = EnvConfig()
        print(config.environment)
        print(config.debug)
    """
    
    def __init__(self, prefix: str = ""):
        """
        Initialize configuration.
        
        Args:
            prefix: Optional prefix for all env vars (e.g., "APP_")
        """
        self.prefix = prefix
    
    def _get(self, name: str, default: str = "") -> str:
        """Get env var with optional prefix."""
        full_name = f"{self.prefix}{name}" if self.prefix else name
        return os.getenv(full_name, default)
    
    @property
    def environment(self) -> str:
        return self._get("ENVIRONMENT", "development")
    
    @property
    def aws_region(self) -> str:
        return self._get("AWS_REGION", "us-east-1")
    
    @property
    def debug(self) -> bool:
        return get_env_bool(f"{self.prefix}DEBUG", False)
    
    @property
    def log_level(self) -> str:
        return self._get("LOG_LEVEL", "INFO")
    
    @property
    def max_retries(self) -> int:
        return get_env_int(f"{self.prefix}MAX_RETRIES", 3)
    
    def to_dict(self) -> dict:
        """Export all config as dict."""
        return {
            "environment": self.environment,
            "aws_region": self.aws_region,
            "debug": self.debug,
            "log_level": self.log_level,
            "max_retries": self.max_retries,
        }


# Test it
if __name__ == "__main__":
    # Set some test environment variables
    os.environ["ENVIRONMENT"] = "production"
    os.environ["DEBUG"] = "true"
    os.environ["MAX_RETRIES"] = "5"
    
    # Test simple function
    config = get_config_from_env()
    print("Simple config:")
    for key, value in config.items():
        print(f"  {key}: {value} ({type(value).__name__})")
    
    # Test class-based config
    print("\nClass-based config:")
    env_config = EnvConfig()
    print(f"  Environment: {env_config.environment}")
    print(f"  Debug: {env_config.debug}")
    print(f"  Max retries: {env_config.max_retries}")
    
    # Test with prefix
    os.environ["APP_DEBUG"] = "false"
    app_config = EnvConfig(prefix="APP_")
    print(f"\nWith prefix 'APP_':")
    print(f"  Debug: {app_config.debug}")
    
    # Cleanup
    del os.environ["ENVIRONMENT"]
    del os.environ["DEBUG"]
    del os.environ["MAX_RETRIES"]
    del os.environ["APP_DEBUG"]
```

**Key Points**:
- Always provide sensible defaults
- Convert types explicitly (env vars are always strings)
- Use `os.getenv()` over `os.environ.get()` for cleaner code
- Consider using a prefix for all app-related env vars
- Document expected environment variables

</details>

---

## Week 2 Exercises: YAML with ruamel.yaml

### Exercise 2.6: Basic YAML Operations {#exercise-26-basic-yaml-operations}

**Objective**: Read and write YAML files using ruamel.yaml.

```python
from ruamel.yaml import YAML

# TODO: Implement YAML reading and writing

def read_yaml(path: str) -> dict:
    """Read YAML file preserving order and comments."""
    pass


def write_yaml(data: dict, path: str):
    """Write dict to YAML file with proper formatting."""
    pass


def yaml_to_string(data: dict) -> str:
    """Convert dict to YAML string."""
    pass


def string_to_yaml(yaml_string: str) -> dict:
    """Parse YAML string to dict."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from ruamel.yaml import YAML
from pathlib import Path
from io import StringIO
from typing import Dict, Any


def get_yaml_instance() -> YAML:
    """
    Create a configured YAML instance.
    
    This follows the workspace pattern - reuse this everywhere!
    """
    yaml = YAML()
    yaml.preserve_quotes = True  # Preserve quote style
    yaml.default_flow_style = False  # Use block style
    yaml.width = 4096  # Prevent line wrapping
    return yaml


def read_yaml(path: str) -> Dict[str, Any]:
    """
    Read YAML file preserving order and comments.
    
    Args:
        path: Path to YAML file
    
    Returns:
        dict: Parsed YAML content
    """
    yaml = get_yaml_instance()
    file_path = Path(path)
    
    with open(file_path, 'r', encoding='utf-8') as f:
        data = yaml.load(f)
    
    # Handle empty YAML files (returns None)
    if data is None:
        return {}
    
    return dict(data)


def write_yaml(data: dict, path: str) -> None:
    """
    Write dict to YAML file with proper formatting.
    
    Args:
        data: Dictionary to write
        path: Output file path
    """
    yaml = get_yaml_instance()
    file_path = Path(path)
    
    # Ensure parent directory exists
    file_path.parent.mkdir(parents=True, exist_ok=True)
    
    with open(file_path, 'w', encoding='utf-8') as f:
        yaml.dump(data, f)


def yaml_to_string(data: dict) -> str:
    """
    Convert dict to YAML string.
    
    Useful for printing configs or logging.
    
    Args:
        data: Dictionary to convert
    
    Returns:
        str: YAML formatted string
    """
    yaml = get_yaml_instance()
    stream = StringIO()
    yaml.dump(data, stream)
    return stream.getvalue()


def string_to_yaml(yaml_string: str) -> Dict[str, Any]:
    """
    Parse YAML string to dict.
    
    Args:
        yaml_string: YAML formatted string
    
    Returns:
        dict: Parsed content
    """
    yaml = get_yaml_instance()
    data = yaml.load(StringIO(yaml_string))
    
    if data is None:
        return {}
    
    return dict(data)


# Test it
if __name__ == "__main__":
    # Test data
    config = {
        "name": "my-service",
        "version": "1.0.0",
        "settings": {
            "debug": True,
            "port": 8080,
            "hosts": ["localhost", "127.0.0.1"],
        },
    }
    
    # Write to file
    write_yaml(config, "test_config.yaml")
    print("Written to test_config.yaml")
    
    # Read back
    loaded = read_yaml("test_config.yaml")
    print(f"\nLoaded: {loaded}")
    
    # Convert to string
    yaml_str = yaml_to_string(config)
    print(f"\nAs YAML string:\n{yaml_str}")
    
    # Parse from string
    parsed = string_to_yaml(yaml_str)
    print(f"Parsed back: {parsed}")
    
    # Cleanup
    Path("test_config.yaml").unlink()
```

**Key Points**:
- Always use `ruamel.yaml` instead of `PyYAML` (workspace rule!)
- Create a helper function for consistent YAML instance configuration
- Handle `None` return for empty YAML files
- Use `StringIO` for string ↔ YAML conversions
- Specify `encoding='utf-8'` for file operations

</details>

---

### Exercise 2.7: YAML Manipulation {#exercise-27-yaml-manipulation}

**Objective**: Modify YAML content while preserving structure.

```python
# TODO: Work with this Kubernetes deployment YAML

deployment_yaml = """
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx
  namespace: default
  labels:
    app: nginx
spec:
  replicas: 1
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:1.25.0
        ports:
        - containerPort: 80
        resources:
          limits:
            cpu: "100m"
            memory: "128Mi"
"""

# Tasks:
# 1. Parse this YAML
# 2. Change replicas to 3
# 3. Update the image tag to 1.26.0
# 4. Add a new label: environment: production
# 5. Add resource requests (same as limits)
# 6. Add a new environment variable: LOG_LEVEL: info
# 7. Write back to YAML string
```

<details>
<summary>✅ Click to see solution</summary>

```python
from ruamel.yaml import YAML
from io import StringIO

deployment_yaml = """
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nginx
  namespace: default
  labels:
    app: nginx
spec:
  replicas: 1
  selector:
    matchLabels:
      app: nginx
  template:
    metadata:
      labels:
        app: nginx
    spec:
      containers:
      - name: nginx
        image: nginx:1.25.0
        ports:
        - containerPort: 80
        resources:
          limits:
            cpu: "100m"
            memory: "128Mi"
"""

def modify_deployment(yaml_content: str) -> str:
    """
    Modify Kubernetes deployment YAML.
    
    Changes:
    - replicas: 1 -> 3
    - image tag: 1.25.0 -> 1.26.0
    - Add label: environment: production
    - Add resource requests
    - Add env var: LOG_LEVEL: info
    """
    yaml = YAML()
    yaml.preserve_quotes = True
    
    # 1. Parse YAML
    data = yaml.load(StringIO(yaml_content))
    
    # 2. Change replicas to 3
    data['spec']['replicas'] = 3
    
    # 3. Update image tag to 1.26.0
    # Find the nginx container
    containers = data['spec']['template']['spec']['containers']
    for container in containers:
        if container['name'] == 'nginx':
            # Replace just the tag
            current_image = container['image']
            image_name = current_image.rsplit(':', 1)[0]  # nginx
            container['image'] = f"{image_name}:1.26.0"
    
    # 4. Add label: environment: production
    # Add to both metadata and pod template
    data['metadata']['labels']['environment'] = 'production'
    data['spec']['template']['metadata']['labels']['environment'] = 'production'
    
    # 5. Add resource requests (same as limits)
    for container in containers:
        if 'resources' in container:
            limits = container['resources'].get('limits', {})
            container['resources']['requests'] = dict(limits)
    
    # 6. Add environment variable: LOG_LEVEL: info
    for container in containers:
        if 'env' not in container:
            container['env'] = []
        container['env'].append({
            'name': 'LOG_LEVEL',
            'value': 'info'
        })
    
    # 7. Write back to YAML string
    stream = StringIO()
    yaml.dump(data, stream)
    return stream.getvalue()


# Run it
modified = modify_deployment(deployment_yaml)
print("Modified Deployment:")
print(modified)

# Verify changes
yaml = YAML()
result = yaml.load(StringIO(modified))
print("\nVerification:")
print(f"  Replicas: {result['spec']['replicas']}")
print(f"  Image: {result['spec']['template']['spec']['containers'][0]['image']}")
print(f"  Labels: {dict(result['metadata']['labels'])}")
print(f"  Resources: {dict(result['spec']['template']['spec']['containers'][0]['resources'])}")
print(f"  Env: {result['spec']['template']['spec']['containers'][0]['env']}")
```

**Key Points**:
- Access nested YAML like nested dicts
- Use `rsplit()` to safely update image tags
- Check if keys exist before accessing (`if 'env' not in container`)
- Always preserve data types (use `dict()` when needed)
- When adding to lists, use `.append()` or extend

</details>

---

### Exercise 2.8: Safe Nested Access {#exercise-28-safe-nested-access}

**Objective**: Safely access deeply nested YAML values without KeyErrors.

```python
# TODO: Implement safe nested dictionary access

def get_nested(data: dict, keys: list, default=None):
    """
    Safely get a nested dictionary value.
    
    Args:
        data: Dictionary to traverse
        keys: List of keys to follow
        default: Value to return if path doesn't exist
    
    Example:
        data = {"a": {"b": {"c": 1}}}
        get_nested(data, ["a", "b", "c"]) -> 1
        get_nested(data, ["a", "x", "y"], "missing") -> "missing"
    """
    pass


def set_nested(data: dict, keys: list, value) -> dict:
    """
    Set a nested dictionary value, creating intermediate dicts as needed.
    
    Example:
        data = {}
        set_nested(data, ["a", "b", "c"], 1)
        # data = {"a": {"b": {"c": 1}}}
    """
    pass


def delete_nested(data: dict, keys: list) -> bool:
    """
    Delete a nested key if it exists.
    
    Returns True if deleted, False if key didn't exist.
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from typing import Any, List, Optional
from copy import deepcopy


def get_nested(data: dict, keys: List[str], default: Any = None) -> Any:
    """
    Safely get a nested dictionary value.
    
    Args:
        data: Dictionary to traverse
        keys: List of keys to follow  
        default: Value to return if path doesn't exist
    
    Returns:
        The value at the nested path, or default
    
    Example:
        data = {"a": {"b": {"c": 1}}}
        get_nested(data, ["a", "b", "c"]) -> 1
        get_nested(data, ["a", "x", "y"], "missing") -> "missing"
    """
    current = data
    
    for key in keys:
        if isinstance(current, dict) and key in current:
            current = current[key]
        else:
            return default
    
    return current


def set_nested(data: dict, keys: List[str], value: Any) -> dict:
    """
    Set a nested dictionary value, creating intermediate dicts as needed.
    
    Args:
        data: Dictionary to modify (modified in place)
        keys: List of keys defining the path
        value: Value to set at the path
    
    Returns:
        The modified dictionary (same object as input)
    
    Example:
        data = {}
        set_nested(data, ["a", "b", "c"], 1)
        # data = {"a": {"b": {"c": 1}}}
    """
    if not keys:
        return data
    
    current = data
    
    # Navigate to parent of target, creating dicts as needed
    for key in keys[:-1]:
        if key not in current or not isinstance(current[key], dict):
            current[key] = {}
        current = current[key]
    
    # Set the final value
    current[keys[-1]] = value
    
    return data


def delete_nested(data: dict, keys: List[str]) -> bool:
    """
    Delete a nested key if it exists.
    
    Args:
        data: Dictionary to modify
        keys: List of keys defining the path to delete
    
    Returns:
        True if deleted, False if key didn't exist
    
    Example:
        data = {"a": {"b": {"c": 1}}}
        delete_nested(data, ["a", "b", "c"]) -> True
        # data = {"a": {"b": {}}}
    """
    if not keys:
        return False
    
    # Navigate to parent
    current = data
    for key in keys[:-1]:
        if isinstance(current, dict) and key in current:
            current = current[key]
        else:
            return False  # Path doesn't exist
    
    # Delete the final key
    final_key = keys[-1]
    if isinstance(current, dict) and final_key in current:
        del current[final_key]
        return True
    
    return False


# Alternative using dot notation string
def get_by_path(data: dict, path: str, default: Any = None, separator: str = ".") -> Any:
    """
    Get nested value using dot notation.
    
    Example:
        get_by_path(data, "inventory.cluster.size")
    """
    keys = path.split(separator)
    return get_nested(data, keys, default)


def set_by_path(data: dict, path: str, value: Any, separator: str = ".") -> dict:
    """
    Set nested value using dot notation.
    
    Example:
        set_by_path(data, "inventory.cluster.size", "large")
    """
    keys = path.split(separator)
    return set_nested(data, keys, value)


# Test it
if __name__ == "__main__":
    # Test get_nested
    data = {
        "inventory": {
            "cluster": {
                "size": "large",
                "nodeCount": 5
            },
            "features": {
                "monitoring": True
            }
        }
    }
    
    print("get_nested tests:")
    print(f"  cluster.size: {get_nested(data, ['inventory', 'cluster', 'size'])}")
    print(f"  nodeCount: {get_nested(data, ['inventory', 'cluster', 'nodeCount'])}")
    print(f"  missing key: {get_nested(data, ['inventory', 'missing'], 'default')}")
    print(f"  deep missing: {get_nested(data, ['x', 'y', 'z'], 'not found')}")
    
    # Test set_nested
    print("\nset_nested tests:")
    new_data = {}
    set_nested(new_data, ['a', 'b', 'c'], 100)
    print(f"  Created: {new_data}")
    
    set_nested(data, ['inventory', 'cluster', 'newKey'], 'newValue')
    print(f"  Added key: {data['inventory']['cluster']}")
    
    # Test delete_nested
    print("\ndelete_nested tests:")
    deleted = delete_nested(data, ['inventory', 'cluster', 'newKey'])
    print(f"  Deleted newKey: {deleted}")
    print(f"  After delete: {data['inventory']['cluster']}")
    
    # Test dot notation
    print("\nDot notation:")
    print(f"  get_by_path: {get_by_path(data, 'inventory.cluster.size')}")
    
    set_by_path(data, 'inventory.network.vpc', '10.0.0.0/16')
    print(f"  set_by_path created: {data['inventory'].get('network')}")
```

**Key Points**:
- Always check `isinstance(current, dict)` before accessing keys
- Create intermediate dicts with `current[key] = {}`
- Use `keys[:-1]` for parent path, `keys[-1]` for final key
- Dot notation is convenient but splits on `.` so avoid keys containing dots
- These are VERY useful for config manipulation

</details>

---

### Exercise 2.9: Environment Variable Resolution {#exercise-29-env-var-resolution}

**Objective**: Replace `${VAR}` patterns in YAML values with environment variable values.

```python
import os
import re

# TODO: Implement environment variable resolution in YAML

yaml_content = """
database:
  host: ${DB_HOST}
  port: ${DB_PORT}
  user: ${DB_USER}
  password: ${DB_PASSWORD}
  
server:
  url: https://${DOMAIN}/api
  timeout: ${TIMEOUT_SECONDS}
"""

def resolve_env_vars(data: dict) -> dict:
    """
    Recursively resolve ${VAR} patterns in dictionary values.
    
    Rules:
    - Replace ${VAR} with os.getenv("VAR", "")
    - Support multiple vars in one string: ${HOST}:${PORT}
    - Handle nested dicts recursively
    - Leave lists and non-string values unchanged
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import os
import re
from typing import Any, Dict
from ruamel.yaml import YAML
from io import StringIO


def replace_env_var(match: re.Match) -> str:
    """
    Replacement function for re.sub.
    
    Extracts variable name from ${VAR} and returns env value.
    """
    # match.group() returns the full match like "${VAR}"
    # We want just "VAR" - remove ${ and }
    var_name = match.group()[2:-1]
    return os.getenv(var_name, "")


def resolve_string(value: str) -> str:
    """
    Resolve ${VAR} patterns in a string.
    
    Args:
        value: String potentially containing ${VAR} patterns
    
    Returns:
        String with patterns replaced by env var values
    """
    # Pattern: ${ followed by any chars except }, then }
    pattern = r'\$\{[^}]+\}'
    return re.sub(pattern, replace_env_var, value)


def resolve_env_vars(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Recursively resolve ${VAR} patterns in dictionary values.
    
    Args:
        data: Dictionary to process
    
    Returns:
        New dictionary with resolved values (original unchanged)
    """
    result = {}
    
    for key, value in data.items():
        if isinstance(value, dict):
            # Recurse into nested dicts
            result[key] = resolve_env_vars(value)
        elif isinstance(value, list):
            # Process list items
            result[key] = [
                resolve_env_vars(item) if isinstance(item, dict)
                else resolve_string(item) if isinstance(item, str)
                else item
                for item in value
            ]
        elif isinstance(value, str):
            # Resolve string values
            result[key] = resolve_string(value)
        else:
            # Keep other types as-is (int, bool, None, etc.)
            result[key] = value
    
    return result


def resolve_env_vars_inplace(data: dict) -> None:
    """
    Resolve ${VAR} patterns in-place (modifies original dict).
    
    This matches the workspace pattern more closely.
    """
    for key, value in data.items():
        if isinstance(value, dict):
            resolve_env_vars_inplace(value)
        elif isinstance(value, str):
            data[key] = resolve_string(value)
        elif isinstance(value, list):
            for i, item in enumerate(value):
                if isinstance(item, dict):
                    resolve_env_vars_inplace(item)
                elif isinstance(item, str):
                    value[i] = resolve_string(item)


# Test it
yaml_content = """
database:
  host: ${DB_HOST}
  port: ${DB_PORT}
  user: ${DB_USER}
  password: ${DB_PASSWORD}
  
server:
  url: https://${DOMAIN}/api
  timeout: ${TIMEOUT_SECONDS}
  
static:
  unchanged: "no variables here"
  number: 42
  boolean: true
  
lists:
  hosts:
    - ${HOST_1}
    - ${HOST_2}
"""

if __name__ == "__main__":
    # Set test environment variables
    os.environ["DB_HOST"] = "localhost"
    os.environ["DB_PORT"] = "5432"
    os.environ["DB_USER"] = "admin"
    os.environ["DB_PASSWORD"] = "secret123"
    os.environ["DOMAIN"] = "api.example.com"
    os.environ["TIMEOUT_SECONDS"] = "30"
    os.environ["HOST_1"] = "server1.local"
    os.environ["HOST_2"] = "server2.local"
    
    # Parse YAML
    yaml = YAML()
    data = yaml.load(StringIO(yaml_content))
    
    print("Before resolution:")
    output = StringIO()
    yaml.dump(dict(data), output)
    print(output.getvalue())
    
    # Resolve
    resolved = resolve_env_vars(dict(data))
    
    print("\nAfter resolution:")
    output = StringIO()
    yaml.dump(resolved, output)
    print(output.getvalue())
    
    # Verify
    print("\nVerification:")
    print(f"  DB Host: {resolved['database']['host']}")
    print(f"  Server URL: {resolved['server']['url']}")
    print(f"  List hosts: {resolved['lists']['hosts']}")
    
    # Cleanup
    for var in ["DB_HOST", "DB_PORT", "DB_USER", "DB_PASSWORD", 
                "DOMAIN", "TIMEOUT_SECONDS", "HOST_1", "HOST_2"]:
        del os.environ[var]
```

**Key Points**:
- Pattern `\$\{[^}]+\}` matches `${...}` - escape `$` and `{}`
- `[^}]+` means "one or more chars that are not `}`"
- Use `re.sub(pattern, function, string)` for dynamic replacement
- Handle nested dicts, lists, and preserve non-string types
- Decide between in-place modification vs returning new dict

</details>

---

## Week 3 Exercises: JSON and Schema Validation

### Exercise 2.10: JSON Operations {#exercise-210-json-operations}

**Objective**: Read, write, and manipulate JSON files.

```python
import json
from pathlib import Path

# TODO: Implement JSON handling functions

def read_json(path: str) -> dict:
    """Read JSON file."""
    pass


def write_json(data: dict, path: str, pretty: bool = True):
    """Write dict to JSON file (pretty print by default)."""
    pass


def merge_json_files(paths: list) -> dict:
    """Read and merge multiple JSON files (later files override earlier)."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import json
from pathlib import Path
from typing import Dict, Any, List


def read_json(path: str) -> Dict[str, Any]:
    """
    Read JSON file.
    
    Args:
        path: Path to JSON file
    
    Returns:
        Parsed JSON as dict
    """
    file_path = Path(path)
    
    with open(file_path, 'r', encoding='utf-8') as f:
        return json.load(f)


def write_json(data: dict, path: str, pretty: bool = True) -> None:
    """
    Write dict to JSON file.
    
    Args:
        data: Dictionary to write
        path: Output file path
        pretty: Whether to format with indentation (default: True)
    """
    file_path = Path(path)
    
    # Ensure parent directory exists
    file_path.parent.mkdir(parents=True, exist_ok=True)
    
    with open(file_path, 'w', encoding='utf-8') as f:
        if pretty:
            json.dump(data, f, indent=2, ensure_ascii=False)
        else:
            json.dump(data, f, ensure_ascii=False)


def deep_merge(base: dict, overlay: dict) -> dict:
    """Deep merge two dicts (overlay wins)."""
    result = base.copy()
    
    for key, value in overlay.items():
        if key in result and isinstance(result[key], dict) and isinstance(value, dict):
            result[key] = deep_merge(result[key], value)
        else:
            result[key] = value
    
    return result


def merge_json_files(paths: List[str]) -> Dict[str, Any]:
    """
    Read and merge multiple JSON files.
    
    Files are merged in order - later files override earlier ones.
    Uses deep merge for nested dicts.
    
    Args:
        paths: List of JSON file paths
    
    Returns:
        Merged dictionary
    """
    result = {}
    
    for path in paths:
        file_path = Path(path)
        
        if not file_path.exists():
            print(f"Warning: {path} does not exist, skipping")
            continue
        
        data = read_json(path)
        result = deep_merge(result, data)
    
    return result


# Test it
if __name__ == "__main__":
    # Create test files
    test_dir = Path("test_json")
    test_dir.mkdir(exist_ok=True)
    
    # Base config
    base = {
        "name": "my-app",
        "version": "1.0.0",
        "settings": {
            "debug": False,
            "port": 8080
        }
    }
    write_json(base, "test_json/base.json")
    
    # Override config
    override = {
        "settings": {
            "debug": True,
            "log_level": "DEBUG"
        }
    }
    write_json(override, "test_json/override.json")
    
    # Read single file
    loaded = read_json("test_json/base.json")
    print(f"Loaded: {loaded}")
    
    # Merge files
    merged = merge_json_files([
        "test_json/base.json",
        "test_json/override.json"
    ])
    print(f"\nMerged:")
    print(json.dumps(merged, indent=2))
    
    # Expected: debug=True, port=8080, log_level=DEBUG
    
    # Cleanup
    import shutil
    shutil.rmtree(test_dir)
```

**Key Points**:
- Use `encoding='utf-8'` for consistency
- `ensure_ascii=False` allows non-ASCII characters
- `indent=2` for readable output
- Handle missing files gracefully in merge operations

</details>

---

### Exercise 2.11: JSON Schema Creation {#exercise-211-json-schema-creation}

**Objective**: Create JSON Schemas to validate configuration structures.

```python
# TODO: Create JSON schemas for these structures

# 1. Create a schema for a component configuration:
#    - name: required string, min 1 char
#    - version: required string, pattern "X.Y.Z"
#    - namespace: optional string, default "default"
#    - replicas: optional integer, min 1, max 100
#    - enabled: optional boolean, default true
#    - labels: optional object (string keys and values)

component_schema = {
    # TODO: Fill in the schema
}


# 2. Create a schema for an inventory:
#    - environment: required, one of ["dev", "staging", "prod"]
#    - region: required string
#    - clusters: required array of cluster objects
#      - cluster object: name (required string), nodes (required int >= 1)

inventory_schema = {
    # TODO: Fill in the schema
}
```

<details>
<summary>✅ Click to see solution</summary>

```python
from jsonschema import validate, ValidationError
import json

# 1. Component Configuration Schema
component_schema = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "type": "object",
    "required": ["name", "version"],
    "properties": {
        "name": {
            "type": "string",
            "minLength": 1,
            "description": "Component name"
        },
        "version": {
            "type": "string",
            "pattern": "^\\d+\\.\\d+\\.\\d+$",
            "description": "Semantic version (X.Y.Z)"
        },
        "namespace": {
            "type": "string",
            "default": "default",
            "description": "Kubernetes namespace"
        },
        "replicas": {
            "type": "integer",
            "minimum": 1,
            "maximum": 100,
            "default": 1,
            "description": "Number of replicas"
        },
        "enabled": {
            "type": "boolean",
            "default": True,
            "description": "Whether component is enabled"
        },
        "labels": {
            "type": "object",
            "additionalProperties": {
                "type": "string"
            },
            "description": "Key-value labels (all strings)"
        }
    },
    "additionalProperties": False
}


# 2. Inventory Schema
inventory_schema = {
    "$schema": "http://json-schema.org/draft-07/schema#",
    "type": "object",
    "required": ["environment", "region", "clusters"],
    "properties": {
        "environment": {
            "type": "string",
            "enum": ["dev", "staging", "prod"],
            "description": "Deployment environment"
        },
        "region": {
            "type": "string",
            "minLength": 1,
            "description": "AWS region"
        },
        "clusters": {
            "type": "array",
            "minItems": 1,
            "items": {
                "type": "object",
                "required": ["name", "nodes"],
                "properties": {
                    "name": {
                        "type": "string",
                        "minLength": 1,
                        "pattern": "^[a-z][a-z0-9-]*$",
                        "description": "Cluster name (lowercase, alphanumeric, hyphens)"
                    },
                    "nodes": {
                        "type": "integer",
                        "minimum": 1,
                        "description": "Number of worker nodes"
                    }
                },
                "additionalProperties": False
            },
            "description": "List of clusters"
        }
    },
    "additionalProperties": False
}


def test_schema(schema: dict, test_cases: list, schema_name: str):
    """Helper to test a schema against multiple test cases."""
    print(f"\n{'='*50}")
    print(f"Testing {schema_name}")
    print('='*50)
    
    for name, data, should_pass in test_cases:
        try:
            validate(instance=data, schema=schema)
            status = "✅ PASS" if should_pass else "❌ UNEXPECTED PASS"
        except ValidationError as e:
            if should_pass:
                status = f"❌ FAIL: {e.message}"
            else:
                status = f"✅ EXPECTED FAIL: {e.message}"
        
        print(f"  {name}: {status}")


# Test Component Schema
component_tests = [
    ("Valid minimal", {"name": "nginx", "version": "1.0.0"}, True),
    ("Valid full", {
        "name": "nginx",
        "version": "1.0.0",
        "namespace": "web",
        "replicas": 3,
        "enabled": True,
        "labels": {"app": "nginx", "env": "prod"}
    }, True),
    ("Missing name", {"version": "1.0.0"}, False),
    ("Invalid version format", {"name": "nginx", "version": "1.0"}, False),
    ("Replicas too high", {"name": "nginx", "version": "1.0.0", "replicas": 200}, False),
    ("Invalid label value", {"name": "nginx", "version": "1.0.0", "labels": {"count": 5}}, False),
]

# Test Inventory Schema
inventory_tests = [
    ("Valid", {
        "environment": "prod",
        "region": "us-east-1",
        "clusters": [{"name": "main-cluster", "nodes": 5}]
    }, True),
    ("Multiple clusters", {
        "environment": "dev",
        "region": "eu-west-1",
        "clusters": [
            {"name": "cluster-a", "nodes": 3},
            {"name": "cluster-b", "nodes": 2}
        ]
    }, True),
    ("Invalid environment", {
        "environment": "production",  # Must be "prod"
        "region": "us-east-1",
        "clusters": [{"name": "test", "nodes": 1}]
    }, False),
    ("Empty clusters", {
        "environment": "dev",
        "region": "us-east-1",
        "clusters": []
    }, False),
    ("Invalid cluster name", {
        "environment": "dev",
        "region": "us-east-1",
        "clusters": [{"name": "My-Cluster", "nodes": 1}]  # Uppercase not allowed
    }, False),
]

if __name__ == "__main__":
    test_schema(component_schema, component_tests, "Component Schema")
    test_schema(inventory_schema, inventory_tests, "Inventory Schema")
    
    # Print schemas
    print("\n" + "="*50)
    print("Component Schema:")
    print(json.dumps(component_schema, indent=2))
    
    print("\nInventory Schema:")
    print(json.dumps(inventory_schema, indent=2))
```

**Schema Building Blocks**:
- `type`: "string", "number", "integer", "boolean", "array", "object", "null"
- `required`: Array of required property names
- `properties`: Object defining each property's schema
- `enum`: Array of allowed values
- `pattern`: Regex pattern for strings
- `minimum`/`maximum`: Numeric bounds
- `minLength`/`maxLength`: String length bounds
- `minItems`/`maxItems`: Array size bounds
- `items`: Schema for array elements
- `additionalProperties`: Schema for extra props (or `false` to disallow)

</details>

---

### Exercise 2.12: Schema Validation Wrapper {#exercise-212-schema-validation-wrapper}

**Objective**: Create a reusable validation class with helpful error messages.

```python
from jsonschema import validate, ValidationError, Draft7Validator

# TODO: Implement a validation wrapper class

class ConfigValidator:
    """Validate configurations against JSON schemas."""
    
    def __init__(self, schema: dict):
        """Initialize with schema."""
        pass
    
    def validate(self, config: dict) -> bool:
        """Return True if valid, False otherwise."""
        pass
    
    def get_errors(self, config: dict) -> list:
        """Return list of validation error messages."""
        pass
    
    def validate_with_details(self, config: dict) -> dict:
        """Return dict with 'valid' bool and 'errors' list."""
        pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from jsonschema import validate, ValidationError, Draft7Validator
from typing import Dict, Any, List, Tuple
import json


class ConfigValidator:
    """
    Validate configurations against JSON schemas.
    
    Provides friendly error messages and multiple validation methods.
    """
    
    def __init__(self, schema: dict):
        """
        Initialize validator with schema.
        
        Args:
            schema: JSON Schema dict
        """
        self.schema = schema
        self.validator = Draft7Validator(schema)
    
    def validate(self, config: dict) -> bool:
        """
        Simple validation - returns True/False.
        
        Args:
            config: Configuration to validate
        
        Returns:
            True if valid, False otherwise
        """
        return self.validator.is_valid(config)
    
    def get_errors(self, config: dict) -> List[str]:
        """
        Get list of validation error messages.
        
        Args:
            config: Configuration to validate
        
        Returns:
            List of human-readable error messages
        """
        errors = []
        
        for error in self.validator.iter_errors(config):
            # Build path string
            path = " -> ".join(str(p) for p in error.path) or "root"
            
            # Format error message
            message = f"[{path}] {error.message}"
            errors.append(message)
        
        return errors
    
    def get_errors_detailed(self, config: dict) -> List[dict]:
        """
        Get detailed error information.
        
        Returns list of dicts with 'path', 'message', 'value', 'schema_path'
        """
        errors = []
        
        for error in self.validator.iter_errors(config):
            errors.append({
                "path": list(error.path),
                "path_str": " -> ".join(str(p) for p in error.path) or "root",
                "message": error.message,
                "value": error.instance,
                "schema_path": list(error.schema_path),
                "validator": error.validator,
            })
        
        return errors
    
    def validate_with_details(self, config: dict) -> dict:
        """
        Full validation with details.
        
        Returns:
            dict with 'valid' bool, 'errors' list, 'error_count' int
        """
        errors = self.get_errors(config)
        
        return {
            "valid": len(errors) == 0,
            "errors": errors,
            "error_count": len(errors),
        }
    
    def validate_or_raise(self, config: dict) -> None:
        """
        Validate and raise ValueError if invalid.
        
        Useful for fail-fast scenarios.
        """
        result = self.validate_with_details(config)
        
        if not result["valid"]:
            error_msg = "\n".join(f"  - {e}" for e in result["errors"])
            raise ValueError(f"Configuration validation failed:\n{error_msg}")
    
    def validate_file(self, path: str) -> dict:
        """
        Validate a JSON or YAML file.
        
        Args:
            path: Path to config file
        
        Returns:
            Validation result dict
        """
        from pathlib import Path
        file_path = Path(path)
        
        # Determine format and load
        if file_path.suffix in ['.yaml', '.yml']:
            from ruamel.yaml import YAML
            yaml = YAML()
            with open(file_path, 'r') as f:
                config = dict(yaml.load(f))
        else:
            with open(file_path, 'r') as f:
                config = json.load(f)
        
        result = self.validate_with_details(config)
        result["file"] = str(file_path)
        
        return result


# Test it
if __name__ == "__main__":
    # Define a test schema
    schema = {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "type": "object",
        "required": ["name", "version", "settings"],
        "properties": {
            "name": {"type": "string", "minLength": 1},
            "version": {"type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+$"},
            "settings": {
                "type": "object",
                "required": ["port"],
                "properties": {
                    "port": {"type": "integer", "minimum": 1, "maximum": 65535},
                    "debug": {"type": "boolean"}
                }
            }
        }
    }
    
    validator = ConfigValidator(schema)
    
    # Valid config
    valid_config = {
        "name": "my-app",
        "version": "1.0.0",
        "settings": {"port": 8080, "debug": True}
    }
    
    print("Valid config:")
    result = validator.validate_with_details(valid_config)
    print(f"  Valid: {result['valid']}")
    print(f"  Errors: {result['errors']}")
    
    # Invalid config
    invalid_config = {
        "name": "",  # Too short
        "version": "1.0",  # Wrong pattern
        "settings": {"port": 99999}  # Too high
    }
    
    print("\nInvalid config:")
    result = validator.validate_with_details(invalid_config)
    print(f"  Valid: {result['valid']}")
    print(f"  Error count: {result['error_count']}")
    for error in result['errors']:
        print(f"    - {error}")
    
    # Test validate_or_raise
    print("\nTesting validate_or_raise:")
    try:
        validator.validate_or_raise(invalid_config)
    except ValueError as e:
        print(f"  Caught error:\n{e}")
```

**Key Points**:
- `Draft7Validator.is_valid()` for simple bool check
- `Draft7Validator.iter_errors()` to get all errors (not just first)
- Build user-friendly error messages with path context
- Support both JSON and YAML files
- Provide multiple validation methods for different use cases

</details>

---

## Week 4 Exercises: Jinja2, Regex, and Deep Merge

### Exercise 2.13: Jinja2 Templates {#exercise-213-jinja2-templates}

**Objective**: Create and render Jinja2 templates for Kubernetes manifests.

```python
from jinja2 import Template, Environment, FileSystemLoader

# TODO: Create and render Jinja2 templates

# Template for Kubernetes Deployment
deployment_template = """
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ name }}
  namespace: {{ namespace | default('default') }}
  labels:
    app: {{ name }}
    {% for key, value in labels.items() %}
    {{ key }}: {{ value }}
    {% endfor %}
spec:
  replicas: {{ replicas | default(1) }}
  selector:
    matchLabels:
      app: {{ name }}
  template:
    metadata:
      labels:
        app: {{ name }}
    spec:
      containers:
      - name: {{ name }}
        image: {{ image }}
        {% if ports %}
        ports:
        {% for port in ports %}
        - containerPort: {{ port }}
        {% endfor %}
        {% endif %}
        {% if resources %}
        resources:
          limits:
            cpu: "{{ resources.cpu }}"
            memory: "{{ resources.memory }}"
        {% endif %}
"""

# 1. Render the template with this config:
config = {
    "name": "web-server",
    "namespace": "production",
    "labels": {"environment": "prod", "team": "platform"},
    "replicas": 3,
    "image": "nginx:1.25",
    "ports": [80, 443],
    "resources": {"cpu": "500m", "memory": "512Mi"}
}

# 2. Create a custom filter to convert to DNS-safe name
# 3. Create a custom filter to convert to environment variable format
```

<details>
<summary>✅ Click to see solution</summary>

```python
from jinja2 import Template, Environment, BaseLoader
import re


deployment_template = """
apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ name | to_dns }}
  namespace: {{ namespace | default('default') }}
  labels:
    app: {{ name | to_dns }}
{%- for key, value in labels.items() %}
    {{ key }}: "{{ value }}"
{%- endfor %}
spec:
  replicas: {{ replicas | default(1) }}
  selector:
    matchLabels:
      app: {{ name | to_dns }}
  template:
    metadata:
      labels:
        app: {{ name | to_dns }}
    spec:
      containers:
      - name: {{ name | to_dns }}
        image: {{ image }}
{%- if ports %}
        ports:
{%- for port in ports %}
        - containerPort: {{ port }}
{%- endfor %}
{%- endif %}
{%- if env_vars %}
        env:
{%- for key, value in env_vars.items() %}
        - name: {{ key | to_env_var }}
          value: "{{ value }}"
{%- endfor %}
{%- endif %}
{%- if resources %}
        resources:
          limits:
            cpu: "{{ resources.cpu }}"
            memory: "{{ resources.memory }}"
          requests:
            cpu: "{{ resources.cpu }}"
            memory: "{{ resources.memory }}"
{%- endif %}
"""


def to_dns(value: str) -> str:
    """
    Convert string to DNS-safe name.
    
    Rules:
    - Lowercase
    - Replace underscores and spaces with hyphens
    - Remove invalid characters
    - Max 63 characters
    - Must start and end with alphanumeric
    """
    # Lowercase
    result = value.lower()
    
    # Replace underscores and spaces with hyphens
    result = result.replace('_', '-').replace(' ', '-')
    
    # Remove invalid characters (keep only alphanumeric and hyphens)
    result = re.sub(r'[^a-z0-9-]', '', result)
    
    # Remove consecutive hyphens
    result = re.sub(r'-+', '-', result)
    
    # Remove leading/trailing hyphens
    result = result.strip('-')
    
    # Truncate to 63 characters
    result = result[:63]
    
    return result


def to_env_var(value: str) -> str:
    """
    Convert string to environment variable format.
    
    Rules:
    - Uppercase
    - Replace hyphens and spaces with underscores
    - Remove invalid characters
    - Must start with letter or underscore
    """
    # Uppercase
    result = value.upper()
    
    # Replace hyphens and spaces with underscores
    result = result.replace('-', '_').replace(' ', '_')
    
    # Remove invalid characters (keep only alphanumeric and underscores)
    result = re.sub(r'[^A-Z0-9_]', '', result)
    
    # Remove consecutive underscores
    result = re.sub(r'_+', '_', result)
    
    # Ensure starts with letter or underscore
    if result and result[0].isdigit():
        result = '_' + result
    
    return result


def quote_if_needed(value) -> str:
    """
    Quote strings, leave numbers/bools as-is for YAML.
    """
    if isinstance(value, bool):
        return str(value).lower()
    elif isinstance(value, (int, float)):
        return str(value)
    else:
        return f'"{value}"'


def create_jinja_env() -> Environment:
    """
    Create Jinja2 environment with custom filters.
    """
    env = Environment(
        loader=BaseLoader(),
        trim_blocks=True,
        lstrip_blocks=True,
    )
    
    # Register custom filters
    env.filters['to_dns'] = to_dns
    env.filters['to_env_var'] = to_env_var
    env.filters['quote'] = quote_if_needed
    
    return env


def render_deployment(config: dict) -> str:
    """
    Render Kubernetes deployment from config.
    """
    env = create_jinja_env()
    template = env.from_string(deployment_template)
    return template.render(**config)


# Test it
if __name__ == "__main__":
    # Test config
    config = {
        "name": "Web_Server_App",
        "namespace": "production",
        "labels": {"environment": "prod", "team": "platform"},
        "replicas": 3,
        "image": "nginx:1.25",
        "ports": [80, 443],
        "env_vars": {
            "log-level": "debug",
            "api-endpoint": "https://api.example.com"
        },
        "resources": {"cpu": "500m", "memory": "512Mi"}
    }
    
    # Render
    result = render_deployment(config)
    print("Rendered Deployment:")
    print(result)
    
    # Test filters
    print("\n" + "="*50)
    print("Filter Tests:")
    print(f"  to_dns('My_Web_App'): {to_dns('My_Web_App')}")
    print(f"  to_dns('  --test--  '): {to_dns('  --test--  ')}")
    print(f"  to_env_var('my-app-name'): {to_env_var('my-app-name')}")
    print(f"  to_env_var('123-invalid'): {to_env_var('123-invalid')}")
```

**Jinja2 Key Concepts**:
- `{{ variable }}` - output variable
- `{% for %}` / `{% endfor %}` - loop
- `{% if %}` / `{% endif %}` - conditional
- `| filter` - apply filter to value
- `| default('value')` - default if undefined
- `{%-` - strip whitespace before tag
- `-%}` - strip whitespace after tag
- Custom filters extend template capabilities

</details>

---

### Exercise 2.14: Regular Expressions {#exercise-214-regular-expressions}

**Objective**: Use regex for parsing and validation.

```python
import re

# TODO: Implement these regex-based functions

def extract_version(text: str) -> str:
    """Extract version number (X.Y.Z) from text."""
    # "nginx:1.25.3-alpine" -> "1.25.3"
    pass


def validate_k8s_name(name: str) -> bool:
    """
    Validate Kubernetes resource name:
    - Lowercase letters, numbers, hyphens
    - Must start with letter
    - Must end with alphanumeric
    - Max 63 characters
    """
    pass


def parse_image_reference(image: str) -> dict:
    """
    Parse container image reference.
    "registry.io/namespace/image:tag" -> 
    {"registry": "registry.io", "namespace": "namespace", "image": "image", "tag": "tag"}
    """
    pass


def find_env_vars(text: str) -> list:
    """Find all ${VAR_NAME} patterns in text."""
    pass


def redact_secrets(text: str) -> str:
    """Replace values after 'password:', 'secret:', 'token:' with '***'."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import re
from typing import List, Dict, Optional


def extract_version(text: str) -> Optional[str]:
    """
    Extract semantic version number (X.Y.Z) from text.
    
    Examples:
        "nginx:1.25.3-alpine" -> "1.25.3"
        "version 2.0.0" -> "2.0.0"
        "v1.2.3" -> "1.2.3"
    """
    # Pattern: digits.digits.digits (optional v prefix)
    pattern = r'v?(\d+\.\d+\.\d+)'
    match = re.search(pattern, text)
    
    if match:
        return match.group(1)
    return None


def validate_k8s_name(name: str) -> bool:
    """
    Validate Kubernetes resource name.
    
    Rules:
    - Only lowercase letters, numbers, hyphens
    - Must start with letter
    - Must end with letter or number
    - Max 63 characters
    - Min 1 character
    """
    if not name or len(name) > 63:
        return False
    
    # Pattern explanation:
    # ^[a-z]       - must start with lowercase letter
    # [a-z0-9-]*   - middle can be letters, numbers, hyphens
    # [a-z0-9]$    - must end with letter or number
    # OR just ^[a-z]$ for single character
    pattern = r'^[a-z]([a-z0-9-]*[a-z0-9])?$'
    
    return bool(re.match(pattern, name))


def parse_image_reference(image: str) -> Dict[str, Optional[str]]:
    """
    Parse container image reference.
    
    Formats supported:
    - image
    - image:tag
    - namespace/image
    - namespace/image:tag
    - registry.io/namespace/image:tag
    - registry.io/image:tag
    """
    result = {
        "registry": None,
        "namespace": None,
        "image": None,
        "tag": "latest"  # Default tag
    }
    
    # Separate tag if present
    if ':' in image:
        image_part, tag = image.rsplit(':', 1)
        result["tag"] = tag
    else:
        image_part = image
    
    # Split by /
    parts = image_part.split('/')
    
    if len(parts) == 1:
        # Just image name: nginx
        result["image"] = parts[0]
    elif len(parts) == 2:
        # Could be namespace/image or registry/image
        # Heuristic: if first part has a dot, it's a registry
        if '.' in parts[0] or ':' in parts[0]:
            result["registry"] = parts[0]
            result["image"] = parts[1]
        else:
            result["namespace"] = parts[0]
            result["image"] = parts[1]
    elif len(parts) >= 3:
        # registry/namespace/image (or more nested)
        result["registry"] = parts[0]
        result["image"] = parts[-1]
        result["namespace"] = '/'.join(parts[1:-1])
    
    return result


def find_env_vars(text: str) -> List[str]:
    """
    Find all ${VAR_NAME} patterns in text.
    
    Returns list of variable names (without ${ and }).
    """
    pattern = r'\$\{([^}]+)\}'
    matches = re.findall(pattern, text)
    return matches


def redact_secrets(text: str) -> str:
    """
    Replace values after secret-like keys with '***'.
    
    Keys: password, secret, token, api_key, apikey, credential
    Works with : or = as separator
    """
    # Pattern: key followed by : or = and the value (until newline or end)
    secret_keys = r'(password|secret|token|api_key|apikey|credential|private_key)'
    pattern = rf'({secret_keys})\s*[:=]\s*["\']?([^"\'\n\r]+)["\']?'
    
    def replace_secret(match):
        full_match = match.group(0)
        key = match.group(1)
        # Find where the value starts and replace it
        return re.sub(r'([:=]\s*["\']?)[^"\'\n\r]+(["\']?)', r'\1***\2', full_match)
    
    return re.sub(pattern, replace_secret, text, flags=re.IGNORECASE)


# Alternative simpler redact
def redact_secrets_simple(text: str) -> str:
    """Simpler version - line by line."""
    secret_pattern = re.compile(
        r'^(\s*)(password|secret|token|api_key|apikey)(\s*[:=]\s*)(.+)$',
        re.IGNORECASE | re.MULTILINE
    )
    return secret_pattern.sub(r'\1\2\3***', text)


# Test it
if __name__ == "__main__":
    print("extract_version:")
    print(f"  'nginx:1.25.3-alpine' -> {extract_version('nginx:1.25.3-alpine')}")
    print(f"  'version 2.0.0' -> {extract_version('version 2.0.0')}")
    print(f"  'v1.2.3' -> {extract_version('v1.2.3')}")
    print(f"  'no version' -> {extract_version('no version')}")
    
    print("\nvalidate_k8s_name:")
    names = ['nginx', 'my-app', 'app123', '123app', 'MY-APP', 'a', 'a-', '-a']
    for name in names:
        print(f"  '{name}' -> {validate_k8s_name(name)}")
    
    print("\nparse_image_reference:")
    images = [
        'nginx',
        'nginx:1.25',
        'library/nginx:latest',
        'gcr.io/myproject/myapp:v1.0.0',
        'docker.io/library/python:3.11-slim',
    ]
    for img in images:
        print(f"  '{img}':")
        result = parse_image_reference(img)
        for k, v in result.items():
            print(f"    {k}: {v}")
    
    print("\nfind_env_vars:")
    text = "Database: ${DB_HOST}:${DB_PORT}, User: ${DB_USER}"
    print(f"  Found: {find_env_vars(text)}")
    
    print("\nredact_secrets:")
    config = """
database:
  host: localhost
  password: super_secret_123
  user: admin

api:
  token: abc123xyz
  url: https://api.example.com
"""
    print(redact_secrets_simple(config))
```

**Regex Reference**:
- `\d` - digit
- `\w` - word character (letter, digit, underscore)
- `\s` - whitespace
- `[abc]` - character class
- `[^abc]` - negated character class
- `^` - start of string/line
- `$` - end of string/line
- `*` - 0 or more
- `+` - 1 or more
- `?` - 0 or 1
- `()` - capture group
- `(?:)` - non-capturing group
- `re.IGNORECASE` - case-insensitive
- `re.MULTILINE` - ^ and $ match line boundaries

</details>

---

### Exercise 2.15: Deep Merge Implementation {#exercise-215-deep-merge}

**Objective**: Implement deep dictionary merge for config layering.

```python
from typing import Dict, Any

# TODO: Implement deep merge functionality

def deep_merge(base: dict, overlay: dict) -> dict:
    """
    Deep merge two dictionaries.
    
    Rules:
    - overlay values replace base values for same keys
    - Nested dicts are merged recursively
    - Lists are REPLACED (not concatenated)
    - None in overlay removes the key
    
    Example:
        base = {"a": 1, "b": {"c": 2, "d": 3}}
        overlay = {"b": {"c": 10, "e": 5}, "f": 6}
        result = {"a": 1, "b": {"c": 10, "d": 3, "e": 5}, "f": 6}
    """
    pass


def merge_configs(*configs: dict) -> dict:
    """
    Merge multiple configs in order.
    
    Later configs override earlier ones.
    """
    pass


# Advanced: Support different merge strategies for lists
def deep_merge_with_strategy(base: dict, overlay: dict, list_strategy: str = "replace") -> dict:
    """
    Deep merge with configurable list handling.
    
    list_strategy:
    - "replace": overlay list replaces base list (default)
    - "append": append overlay list to base list
    - "prepend": prepend overlay list to base list
    - "unique": combine and deduplicate
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from typing import Dict, Any, List
from copy import deepcopy


def deep_merge(base: Dict[str, Any], overlay: Dict[str, Any]) -> Dict[str, Any]:
    """
    Deep merge two dictionaries.
    
    Rules:
    - overlay values replace base values for same keys
    - Nested dicts are merged recursively
    - Lists are REPLACED (not concatenated)
    - None in overlay removes the key
    
    Args:
        base: Base dictionary
        overlay: Overlay dictionary (takes precedence)
    
    Returns:
        New merged dictionary (originals unchanged)
    """
    # Start with copy of base
    result = deepcopy(base)
    
    for key, value in overlay.items():
        if value is None:
            # None means remove key
            result.pop(key, None)
        elif key in result and isinstance(result[key], dict) and isinstance(value, dict):
            # Both are dicts - merge recursively
            result[key] = deep_merge(result[key], value)
        else:
            # Overlay wins (new key, non-dict, or list)
            result[key] = deepcopy(value)
    
    return result


def merge_configs(*configs: Dict[str, Any]) -> Dict[str, Any]:
    """
    Merge multiple configs in order.
    
    Later configs override earlier ones.
    
    Args:
        *configs: Variable number of config dicts
    
    Returns:
        Merged dictionary
    """
    result = {}
    
    for config in configs:
        if config:  # Skip None or empty
            result = deep_merge(result, config)
    
    return result


def deep_merge_with_strategy(
    base: Dict[str, Any], 
    overlay: Dict[str, Any], 
    list_strategy: str = "replace"
) -> Dict[str, Any]:
    """
    Deep merge with configurable list handling.
    
    Args:
        base: Base dictionary
        overlay: Overlay dictionary
        list_strategy:
            - "replace": overlay list replaces base list (default)
            - "append": append overlay items to base list
            - "prepend": prepend overlay items before base list
            - "unique": combine and deduplicate (preserves order)
    
    Returns:
        Merged dictionary
    """
    result = deepcopy(base)
    
    for key, value in overlay.items():
        if value is None:
            result.pop(key, None)
        elif key in result and isinstance(result[key], dict) and isinstance(value, dict):
            # Recursively merge dicts
            result[key] = deep_merge_with_strategy(result[key], value, list_strategy)
        elif key in result and isinstance(result[key], list) and isinstance(value, list):
            # Apply list strategy
            if list_strategy == "append":
                result[key] = result[key] + value
            elif list_strategy == "prepend":
                result[key] = value + result[key]
            elif list_strategy == "unique":
                # Combine and deduplicate, preserving order
                seen = set()
                combined = []
                for item in result[key] + value:
                    # Handle unhashable items (like dicts)
                    item_key = str(item) if isinstance(item, dict) else item
                    if item_key not in seen:
                        seen.add(item_key)
                        combined.append(item)
                result[key] = combined
            else:  # "replace" or unknown
                result[key] = deepcopy(value)
        else:
            result[key] = deepcopy(value)
    
    return result


# Test it
if __name__ == "__main__":
    # Test basic deep merge
    print("Basic Deep Merge:")
    base = {
        "a": 1,
        "b": {"c": 2, "d": 3},
        "e": [1, 2, 3]
    }
    overlay = {
        "b": {"c": 10, "f": 5},
        "g": 7
    }
    result = deep_merge(base, overlay)
    print(f"  Base: {base}")
    print(f"  Overlay: {overlay}")
    print(f"  Result: {result}")
    
    # Test None removal
    print("\nNone Removal:")
    overlay_with_none = {"b": {"c": None}}
    result = deep_merge(base, overlay_with_none)
    print(f"  Result: {result}")  # b.c should be gone
    
    # Test merge_configs
    print("\nMultiple Config Merge:")
    defaults = {"replicas": 1, "resources": {"cpu": "100m", "memory": "128Mi"}}
    env_config = {"replicas": 3, "resources": {"cpu": "500m"}}
    override = {"debug": True}
    
    result = merge_configs(defaults, env_config, override)
    print(f"  Defaults: {defaults}")
    print(f"  Env: {env_config}")
    print(f"  Override: {override}")
    print(f"  Final: {result}")
    
    # Test list strategies
    print("\nList Strategies:")
    base_lists = {"items": [1, 2, 3], "nested": {"tags": ["a", "b"]}}
    overlay_lists = {"items": [4, 5], "nested": {"tags": ["b", "c"]}}
    
    for strategy in ["replace", "append", "prepend", "unique"]:
        result = deep_merge_with_strategy(base_lists, overlay_lists, strategy)
        print(f"  {strategy}:")
        print(f"    items: {result['items']}")
        print(f"    tags: {result['nested']['tags']}")
```

**Key Points**:
- Use `deepcopy` to avoid mutating originals
- Handle `None` as "remove key" signal
- Check `isinstance` for both values when deciding to recurse
- List handling is a design decision - document your choice
- Order matters: later configs win

</details>

---

## Mini-Project: Configuration Manager

Combine everything from Phase 2 into a complete configuration management system.

```python
"""
Build a ConfigManager class that:

1. Loads YAML configuration files using ruamel.yaml
2. Supports layered configuration (defaults → environment → local)
3. Resolves ${ENV_VAR} patterns
4. Validates against JSON Schema
5. Renders Jinja2 templates with the final config
6. Provides helpful error messages

Directory structure to support:
config/
├── defaults.yaml         # Base defaults
├── schema.json           # Validation schema
├── environments/
│   ├── dev.yaml
│   ├── staging.yaml  
│   └── prod.yaml
├── local.yaml            # Local overrides (gitignored)
└── templates/
    ├── deployment.yaml.j2
    └── configmap.yaml.j2
"""

class ConfigManager:
    def __init__(self, config_dir: str):
        pass
    
    def load(self, environment: str) -> dict:
        """Load and merge config for environment."""
        pass
    
    def validate(self) -> bool:
        """Validate current config against schema."""
        pass
    
    def render(self, template_name: str, output_path: str) -> str:
        """Render template with current config."""
        pass
    
    def generate_all(self, environment: str, output_dir: str):
        """Generate all templates for environment."""
        pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
"""
Complete Configuration Manager Implementation

This combines all Phase 2 concepts:
- File I/O with pathlib
- YAML handling with ruamel.yaml
- JSON Schema validation
- Jinja2 templating
- Deep merge
- Environment variable resolution
"""

from pathlib import Path
from typing import Dict, Any, List, Optional
from datetime import datetime
import os
import re
import json
from io import StringIO

from ruamel.yaml import YAML
from jsonschema import validate, ValidationError, Draft7Validator
from jinja2 import Environment, FileSystemLoader


class ConfigManager:
    """
    Manage hierarchical configuration with validation and templating.
    
    Features:
    - Layered configuration (defaults → environment → local)
    - Environment variable resolution (${VAR})
    - JSON Schema validation
    - Jinja2 template rendering
    """
    
    def __init__(self, config_dir: str):
        """
        Initialize ConfigManager.
        
        Args:
            config_dir: Path to configuration directory
        """
        self.config_dir = Path(config_dir)
        self.yaml = YAML()
        self.yaml.preserve_quotes = True
        
        self.config: Dict[str, Any] = {}
        self.environment: Optional[str] = None
        self._schema: Optional[dict] = None
        
        # Jinja2 environment (lazy loaded)
        self._jinja_env: Optional[Environment] = None
    
    # ==================== YAML Loading ====================
    
    def _load_yaml(self, path: Path) -> Dict[str, Any]:
        """Load YAML file, return empty dict if doesn't exist."""
        if not path.exists():
            return {}
        
        with open(path, 'r', encoding='utf-8') as f:
            data = self.yaml.load(f)
        
        return dict(data) if data else {}
    
    # ==================== Deep Merge ====================
    
    def _deep_merge(self, base: dict, overlay: dict) -> dict:
        """Deep merge two dicts, overlay wins."""
        from copy import deepcopy
        result = deepcopy(base)
        
        for key, value in overlay.items():
            if value is None:
                result.pop(key, None)
            elif key in result and isinstance(result[key], dict) and isinstance(value, dict):
                result[key] = self._deep_merge(result[key], value)
            else:
                result[key] = deepcopy(value)
        
        return result
    
    # ==================== Env Var Resolution ====================
    
    def _resolve_env_vars(self, data: dict) -> dict:
        """Recursively resolve ${VAR} patterns."""
        result = {}
        
        for key, value in data.items():
            if isinstance(value, dict):
                result[key] = self._resolve_env_vars(value)
            elif isinstance(value, list):
                result[key] = [
                    self._resolve_env_vars(item) if isinstance(item, dict)
                    else self._resolve_string(item) if isinstance(item, str)
                    else item
                    for item in value
                ]
            elif isinstance(value, str):
                result[key] = self._resolve_string(value)
            else:
                result[key] = value
        
        return result
    
    def _resolve_string(self, value: str) -> str:
        """Resolve ${VAR} in a string."""
        def replace(match):
            var_name = match.group()[2:-1]
            return os.getenv(var_name, "")
        
        return re.sub(r'\$\{[^}]+\}', replace, value)
    
    # ==================== Main Load Method ====================
    
    def load(self, environment: str) -> Dict[str, Any]:
        """
        Load and merge configuration for environment.
        
        Merge order (later wins):
        1. defaults.yaml
        2. environments/{environment}.yaml
        3. local.yaml (if exists)
        4. Resolve ${ENV_VAR} patterns
        
        Args:
            environment: Environment name (dev, staging, prod)
        
        Returns:
            Merged configuration dict
        """
        self.environment = environment
        
        # Load layers
        defaults = self._load_yaml(self.config_dir / "defaults.yaml")
        env_config = self._load_yaml(self.config_dir / "environments" / f"{environment}.yaml")
        local_config = self._load_yaml(self.config_dir / "local.yaml")
        
        # Merge in order
        self.config = self._deep_merge(defaults, env_config)
        self.config = self._deep_merge(self.config, local_config)
        
        # Resolve environment variables
        self.config = self._resolve_env_vars(self.config)
        
        return self.config
    
    # ==================== Validation ====================
    
    @property
    def schema(self) -> Optional[dict]:
        """Load schema lazily."""
        if self._schema is None:
            schema_path = self.config_dir / "schema.json"
            if schema_path.exists():
                with open(schema_path, 'r') as f:
                    self._schema = json.load(f)
        return self._schema
    
    def validate(self) -> Dict[str, Any]:
        """
        Validate current config against schema.
        
        Returns:
            Dict with 'valid' (bool) and 'errors' (list)
        """
        if not self.config:
            return {"valid": False, "errors": ["No configuration loaded"]}
        
        if not self.schema:
            return {"valid": True, "errors": [], "warning": "No schema found"}
        
        validator = Draft7Validator(self.schema)
        errors = []
        
        for error in validator.iter_errors(self.config):
            path = " → ".join(str(p) for p in error.path) or "root"
            errors.append(f"[{path}] {error.message}")
        
        return {
            "valid": len(errors) == 0,
            "errors": errors
        }
    
    # ==================== Templating ====================
    
    @property
    def jinja_env(self) -> Environment:
        """Get or create Jinja2 environment."""
        if self._jinja_env is None:
            template_dir = self.config_dir / "templates"
            
            self._jinja_env = Environment(
                loader=FileSystemLoader(str(template_dir)),
                trim_blocks=True,
                lstrip_blocks=True,
            )
            
            # Add custom filters
            self._jinja_env.filters['to_dns'] = self._to_dns
            self._jinja_env.filters['to_env'] = self._to_env_var
        
        return self._jinja_env
    
    @staticmethod
    def _to_dns(value: str) -> str:
        """Convert to DNS-safe name."""
        result = value.lower().replace('_', '-').replace(' ', '-')
        result = re.sub(r'[^a-z0-9-]', '', result)
        result = re.sub(r'-+', '-', result).strip('-')
        return result[:63]
    
    @staticmethod
    def _to_env_var(value: str) -> str:
        """Convert to environment variable format."""
        result = value.upper().replace('-', '_').replace(' ', '_')
        result = re.sub(r'[^A-Z0-9_]', '', result)
        return result
    
    def render(self, template_name: str, output_path: Optional[str] = None) -> str:
        """
        Render template with current config.
        
        Args:
            template_name: Name of template file (e.g., "deployment.yaml.j2")
            output_path: Optional path to write output
        
        Returns:
            Rendered template string
        """
        if not self.config:
            raise ValueError("No configuration loaded. Call load() first.")
        
        # Prepare render context
        context = {
            **self.config,
            "generated_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
            "environment": self.environment,
        }
        
        # Render
        template = self.jinja_env.get_template(template_name)
        rendered = template.render(**context)
        
        # Optionally write to file
        if output_path:
            output = Path(output_path)
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(rendered)
        
        return rendered
    
    def generate_all(self, environment: str, output_dir: str) -> List[str]:
        """
        Generate all templates for environment.
        
        Args:
            environment: Environment name
            output_dir: Directory to write output files
        
        Returns:
            List of generated file paths
        """
        # Load config
        self.load(environment)
        
        # Validate
        validation = self.validate()
        if not validation["valid"]:
            raise ValueError(f"Configuration invalid:\n" + "\n".join(validation["errors"]))
        
        # Find all templates
        template_dir = self.config_dir / "templates"
        templates = list(template_dir.glob("*.j2"))
        
        output_path = Path(output_dir)
        output_path.mkdir(parents=True, exist_ok=True)
        
        generated = []
        
        for template_file in templates:
            # Output filename: remove .j2 extension
            output_name = template_file.stem
            output_file = output_path / output_name
            
            self.render(template_file.name, str(output_file))
            generated.append(str(output_file))
            print(f"  Generated: {output_file}")
        
        return generated
    
    # ==================== Utility Methods ====================
    
    def get(self, path: str, default: Any = None) -> Any:
        """
        Get nested config value using dot notation.
        
        Example: config.get("database.host", "localhost")
        """
        keys = path.split(".")
        value = self.config
        
        for key in keys:
            if isinstance(value, dict) and key in value:
                value = value[key]
            else:
                return default
        
        return value
    
    def to_yaml(self) -> str:
        """Export current config as YAML string."""
        stream = StringIO()
        self.yaml.dump(self.config, stream)
        return stream.getvalue()
    
    def __repr__(self) -> str:
        return f"ConfigManager(dir='{self.config_dir}', env='{self.environment}')"


# ==================== Usage Example ====================

if __name__ == "__main__":
    # Setup test directory structure
    test_dir = Path("test_config_manager")
    test_dir.mkdir(exist_ok=True)
    
    # Create defaults.yaml
    (test_dir / "defaults.yaml").write_text("""
app:
  name: my-service
  version: "1.0.0"
  replicas: 1
  
database:
  host: localhost
  port: 5432
  
logging:
  level: INFO
""")
    
    # Create environments
    (test_dir / "environments").mkdir(exist_ok=True)
    (test_dir / "environments" / "prod.yaml").write_text("""
app:
  replicas: 5
  
database:
  host: prod-db.example.com
  
logging:
  level: WARNING
""")
    
    # Create schema
    schema = {
        "$schema": "http://json-schema.org/draft-07/schema#",
        "type": "object",
        "required": ["app", "database"],
        "properties": {
            "app": {
                "type": "object",
                "required": ["name", "version"],
                "properties": {
                    "name": {"type": "string"},
                    "version": {"type": "string"},
                    "replicas": {"type": "integer", "minimum": 1}
                }
            },
            "database": {
                "type": "object",
                "properties": {
                    "host": {"type": "string"},
                    "port": {"type": "integer"}
                }
            }
        }
    }
    (test_dir / "schema.json").write_text(json.dumps(schema, indent=2))
    
    # Create template
    (test_dir / "templates").mkdir(exist_ok=True)
    (test_dir / "templates" / "deployment.yaml.j2").write_text("""
# Generated: {{ generated_at }}
# Environment: {{ environment }}

apiVersion: apps/v1
kind: Deployment
metadata:
  name: {{ app.name | to_dns }}
spec:
  replicas: {{ app.replicas }}
  template:
    spec:
      containers:
      - name: {{ app.name | to_dns }}
        image: {{ app.name }}:{{ app.version }}
        env:
        - name: DB_HOST
          value: "{{ database.host }}"
        - name: LOG_LEVEL
          value: "{{ logging.level }}"
""")
    
    # Test ConfigManager
    print("="*60)
    print("ConfigManager Demo")
    print("="*60)
    
    manager = ConfigManager(str(test_dir))
    
    # Load prod config
    config = manager.load("prod")
    print(f"\nLoaded config for 'prod':")
    print(manager.to_yaml())
    
    # Validate
    validation = manager.validate()
    print(f"\nValidation: {'✅ PASSED' if validation['valid'] else '❌ FAILED'}")
    if validation.get("errors"):
        for error in validation["errors"]:
            print(f"  - {error}")
    
    # Test get()
    print(f"\nGet nested value:")
    print(f"  database.host = {manager.get('database.host')}")
    print(f"  app.replicas = {manager.get('app.replicas')}")
    
    # Render template
    print(f"\nRendered template:")
    rendered = manager.render("deployment.yaml.j2")
    print(rendered)
    
    # Cleanup
    import shutil
    shutil.rmtree(test_dir)
    print("\n✅ Demo complete!")
```

This mini-project combines all Phase 2 skills into a production-ready configuration management system!

</details>

---

## Navigation

| Previous | Home | Next |
|----------|------|------|
| [Phase 1 Exercises](../phase-1/README.md) | [Main Roadmap](../../README.md) | [Phase 3 Exercises](../phase-3/README.md) |

---

[⬆️ Back to Top](#phase-2-exercises-data-handling--file-io)
