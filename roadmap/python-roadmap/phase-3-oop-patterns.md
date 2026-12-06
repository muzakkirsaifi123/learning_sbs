# Phase 3: Object-Oriented Programming & Design Patterns

**Duration:** 5 weeks  
**Prerequisites:** Phase 1 & 2 completed  
**Goal:** Master OOP principles used throughout the workspace — classes, inheritance, abstract base classes, enums, properties, and design patterns.

[⬅️ Back to Roadmap](./README.md) | [📝 Phase 3 Exercises](./exercises/phase-3/README.md)

---

# 📚 TOPICS TO SEARCH & STUDY (Notebook Reference)

Before diving into the detailed content below, here are **all the topics** covered in this phase. Use this as a checklist to search online and write notes in your notebook. Each topic links to its exercise for practice!

## Week 1 Topics Checklist

### Classes Fundamentals → [Exercise 3.1](./exercises/phase-3/README.md#exercise-31-basic-class-creation)
- [ ] What is Object-Oriented Programming (OOP)?
- [ ] Four pillars of OOP (Encapsulation, Abstraction, Inheritance, Polymorphism)
- [ ] Classes vs Objects (instances)
- [ ] Defining a class with `class` keyword
- [ ] Class naming conventions (PascalCase)
- [ ] Class docstrings
- [ ] Creating objects/instances
- [ ] The `self` parameter
- [ ] Instance vs class attributes
- [ ] Class attributes as shared state

### The __init__ Method → [Exercise 3.1](./exercises/phase-3/README.md#exercise-31-basic-class-creation)
- [ ] What is __init__? (constructor)
- [ ] __init__ vs __new__
- [ ] Required vs optional parameters
- [ ] Default parameter values in __init__
- [ ] Initializing instance attributes
- [ ] Calling parent __init__ with super()
- [ ] Type hints in __init__
- [ ] Validation in __init__
- [ ] Raising exceptions in __init__

### Instance Methods → [Exercise 3.1](./exercises/phase-3/README.md#exercise-31-basic-class-creation)
- [ ] Defining instance methods
- [ ] The `self` parameter in methods
- [ ] Calling methods on objects
- [ ] Method chaining (returning self)
- [ ] Method docstrings
- [ ] Type hints for methods

### Class Methods → [Exercise 3.2](./exercises/phase-3/README.md#exercise-32-class-and-static-methods)
- [ ] @classmethod decorator
- [ ] The `cls` parameter
- [ ] Alternative constructors with classmethod
- [ ] Factory methods
- [ ] When to use classmethod vs instance method
- [ ] Modifying class state

### Static Methods → [Exercise 3.2](./exercises/phase-3/README.md#exercise-32-class-and-static-methods)
- [ ] @staticmethod decorator
- [ ] No self or cls parameter
- [ ] Utility functions within class namespace
- [ ] When to use staticmethod
- [ ] staticmethod vs module-level function

### Special/Magic/Dunder Methods → [Exercise 3.3](./exercises/phase-3/README.md#exercise-33-dunder-methods)
- [ ] What are dunder methods? (__name__)
- [ ] __str__ - human-readable string
- [ ] __repr__ - developer string representation
- [ ] __str__ vs __repr__ differences
- [ ] __eq__ - equality comparison
- [ ] __hash__ - hashability
- [ ] __len__ - length
- [ ] __bool__ - truthiness
- [ ] __call__ - making object callable
- [ ] __getitem__, __setitem__ - indexing
- [ ] __iter__, __next__ - iteration
- [ ] __enter__, __exit__ - context managers
- [ ] __add__, __sub__ - operator overloading
- [ ] Complete list of dunder methods

## Week 2 Topics Checklist

### Properties → [Exercise 3.4](./exercises/phase-3/README.md#exercise-34-properties)
- [ ] What are properties?
- [ ] @property decorator
- [ ] Getter methods
- [ ] @property_name.setter decorator
- [ ] @property_name.deleter decorator
- [ ] Read-only properties (no setter)
- [ ] Computed/calculated properties
- [ ] Property vs attribute access
- [ ] When to use properties
- [ ] Properties for validation
- [ ] Properties for lazy evaluation

### Encapsulation → [Exercise 3.4](./exercises/phase-3/README.md#exercise-34-properties)
- [ ] What is encapsulation?
- [ ] Public attributes (no underscore)
- [ ] Protected attributes (single underscore _name)
- [ ] Private attributes (double underscore __name)
- [ ] Name mangling in Python
- [ ] Python's "we're all consenting adults" philosophy
- [ ] Getters and setters vs direct access
- [ ] Information hiding
- [ ] Interface vs implementation

### Lazy Initialization Pattern → [Exercise 3.5](./exercises/phase-3/README.md#exercise-35-lazy-loading)
- [ ] What is lazy initialization?
- [ ] Deferred computation
- [ ] Caching expensive operations
- [ ] None check pattern
- [ ] Property-based lazy loading
- [ ] @cached_property (functools)
- [ ] Memory vs computation tradeoffs
- [ ] Thread safety considerations

## Week 3 Topics Checklist

### Inheritance → [Exercise 3.6](./exercises/phase-3/README.md#exercise-36-inheritance-hierarchy)
- [ ] What is inheritance?
- [ ] Parent/base/super class
- [ ] Child/derived/sub class
- [ ] Syntax: class Child(Parent)
- [ ] Inheriting attributes and methods
- [ ] Method overriding
- [ ] Calling parent methods with super()
- [ ] super().__init__() pattern
- [ ] Single inheritance
- [ ] Is-a relationship
- [ ] When to use inheritance
- [ ] Inheritance vs composition

### Multiple Inheritance → [Exercise 3.7](./exercises/phase-3/README.md#exercise-37-mixins)
- [ ] What is multiple inheritance?
- [ ] Syntax: class Child(Parent1, Parent2)
- [ ] Method Resolution Order (MRO)
- [ ] __mro__ attribute
- [ ] mro() method
- [ ] Diamond problem
- [ ] super() with multiple inheritance
- [ ] Cooperative multiple inheritance
- [ ] **kwargs passing pattern
- [ ] Mixin classes
- [ ] When to use multiple inheritance
- [ ] Pitfalls and best practices

### Polymorphism → [Exercise 3.6](./exercises/phase-3/README.md#exercise-36-inheritance-hierarchy)
- [ ] What is polymorphism?
- [ ] Duck typing in Python
- [ ] "If it walks like a duck..."
- [ ] Method polymorphism
- [ ] Operator polymorphism
- [ ] Parametric polymorphism (generics)
- [ ] Ad-hoc polymorphism
- [ ] Polymorphism vs inheritance
- [ ] isinstance() checks (when to avoid)
- [ ] EAFP vs LBYL

## Week 4 Topics Checklist

### Abstract Base Classes (ABC) → [Exercise 3.8](./exercises/phase-3/README.md#exercise-38-abstract-base-classes)
- [ ] What are abstract classes?
- [ ] abc module
- [ ] ABC class
- [ ] @abstractmethod decorator
- [ ] Cannot instantiate abstract classes
- [ ] Forcing subclasses to implement methods
- [ ] @abstractproperty (deprecated, use @property + @abstractmethod)
- [ ] Concrete methods in abstract classes
- [ ] Multiple abstract methods
- [ ] Abstract base classes vs interfaces
- [ ] When to use ABCs
- [ ] ABCs in the standard library (collections.abc)

### Protocols (Structural Subtyping) → [Exercise 3.8](./exercises/phase-3/README.md#exercise-38-abstract-base-classes)
- [ ] What are Protocols?
- [ ] typing.Protocol
- [ ] @runtime_checkable decorator
- [ ] Duck typing with type hints
- [ ] Protocol vs ABC
- [ ] Implicit protocol implementation
- [ ] isinstance() with Protocols
- [ ] When to use Protocols

### Enums → [Exercise 3.9](./exercises/phase-3/README.md#exercise-39-enums)
- [ ] What are enums?
- [ ] enum module
- [ ] Creating Enum classes
- [ ] Enum members and values
- [ ] Accessing enum members
- [ ] Enum member name and value attributes
- [ ] Iterating over enums
- [ ] Comparing enum members
- [ ] @unique decorator
- [ ] auto() for automatic values
- [ ] IntEnum - integer enums
- [ ] Flag - combinable flags
- [ ] IntFlag - combinable integer flags
- [ ] Enum methods (adding methods to enums)
- [ ] Enum aliases
- [ ] When to use enums vs constants

## Week 5 Topics Checklist

### Factory Pattern → [Exercise 3.10](./exercises/phase-3/README.md#exercise-310-factory-pattern)
- [ ] What is the Factory pattern?
- [ ] Simple Factory
- [ ] Factory Method pattern
- [ ] Abstract Factory pattern
- [ ] Registry-based factories
- [ ] @classmethod as factory
- [ ] When to use Factory pattern
- [ ] Factory vs constructor

### Builder Pattern → [Exercise 3.11](./exercises/phase-3/README.md#exercise-311-builder-pattern)
- [ ] What is the Builder pattern?
- [ ] Step-by-step object construction
- [ ] Fluent interface (method chaining)
- [ ] Builder with Director
- [ ] When to use Builder pattern
- [ ] Builder vs Factory

### Singleton Pattern → [Exercise 3.10](./exercises/phase-3/README.md#exercise-310-factory-pattern)
- [ ] What is the Singleton pattern?
- [ ] Ensuring single instance
- [ ] __new__ based singleton
- [ ] Module-level singleton
- [ ] Metaclass-based singleton
- [ ] Singleton anti-pattern debate
- [ ] Dependency injection alternative
- [ ] When to use Singleton

### Strategy Pattern → [Exercise 3.12](./exercises/phase-3/README.md#exercise-312-strategy-pattern)
- [ ] What is the Strategy pattern?
- [ ] Encapsulating algorithms
- [ ] Runtime algorithm switching
- [ ] Strategy vs if-else chains
- [ ] Implementing with classes
- [ ] Implementing with functions
- [ ] When to use Strategy pattern

### Other Design Patterns (Overview)
- [ ] Observer pattern
- [ ] Decorator pattern (not @decorator)
- [ ] Adapter pattern
- [ ] Repository pattern
- [ ] Template Method pattern
- [ ] Dependency Injection
- [ ] SOLID principles overview
- [ ] Design patterns in Python standard library

---

# 📖 DETAILED CONTENT

The following sections provide in-depth explanations, code examples, and workspace-specific patterns for each topic listed above.

---

## Week 1: Classes and Objects Fundamentals

### 1.1 Class Definition Basics

Classes are blueprints for creating objects. The workspace uses classes extensively for encapsulation.

```python
# Basic class structure
class Component:
    """A platform component that can be installed."""
    
    # Class attribute - shared by all instances
    default_namespace = "default"
    
    def __init__(self, name: str, version: str):
        """Initialize the component.
        
        Args:
            name: Component name
            version: Component version
        """
        # Instance attributes - unique to each instance
        self.name = name
        self.version = version
        self._installed = False  # Convention: underscore = "private"
    
    def install(self) -> bool:
        """Install the component."""
        print(f"Installing {self.name} v{self.version}")
        self._installed = True
        return True
    
    def __str__(self) -> str:
        """Human-readable string representation."""
        return f"Component({self.name}, {self.version})"
    
    def __repr__(self) -> str:
        """Developer-friendly representation."""
        return f"Component(name={self.name!r}, version={self.version!r})"
```

**Workspace Example** from `sbcp-platform-utils/sbcp_platform_utils/component.py`:

```python
class Component:
    """Base class for platform components."""
    
    def __init__(self, config: Config, logger: logging.Logger = None):
        self.config = config
        self.logger = logger or logging.getLogger(__name__)
        self._kubernetes = None
        self._helm = None
    
    @property
    def kubernetes(self) -> SbcpKubernetes:
        """Lazy initialization of Kubernetes client."""
        if self._kubernetes is None:
            self._kubernetes = SbcpKubernetes(self.config)
        return self._kubernetes
```

### 1.2 The `__init__` Method

The constructor initializes object state. Common patterns in the workspace:

```python
class InventoryManager:
    """Pattern 1: Simple initialization with validation."""
    
    def __init__(self, inventory_path: str):
        if not inventory_path:
            raise ValueError("inventory_path is required")
        self.inventory_path = Path(inventory_path)
        if not self.inventory_path.exists():
            raise FileNotFoundError(f"Inventory not found: {inventory_path}")


class AWSClient:
    """Pattern 2: Optional parameters with defaults."""
    
    def __init__(
        self,
        region: str = None,
        profile: str = None,
        session: boto3.Session = None
    ):
        self.region = region or os.environ.get('AWS_REGION', 'eu-central-1')
        self.profile = profile
        self._session = session  # Allow dependency injection


class ComponentInstaller:
    """Pattern 3: Configuration object pattern."""
    
    def __init__(self, config: dict):
        # Extract and validate required fields
        self.name = config['name']
        self.version = config.get('version', 'latest')
        self.namespace = config.get('namespace', 'default')
        self.values = config.get('values', {})
        
        # Derived attributes
        self.release_name = f"{self.name}-{self.namespace}"
```

### 1.3 Instance vs Class Attributes

Understanding the difference is crucial:

```python
class HelmChart:
    # Class attributes - shared by ALL instances
    chart_registry = "oci://registry.example.com"
    default_timeout = 300
    _instances = []  # Track all created instances
    
    def __init__(self, name: str, version: str):
        # Instance attributes - unique to EACH instance
        self.name = name
        self.version = version
        self.installed = False
        
        # Modify class attribute from instance
        HelmChart._instances.append(self)
    
    @classmethod
    def get_all_instances(cls) -> list:
        """Access class attribute via classmethod."""
        return cls._instances
    
    @classmethod
    def set_registry(cls, registry: str):
        """Modify class attribute for all instances."""
        cls.chart_registry = registry


# Usage
chart1 = HelmChart("istio", "1.20.0")
chart2 = HelmChart("cert-manager", "1.14.0")

print(HelmChart.get_all_instances())  # [chart1, chart2]
print(chart1.chart_registry)  # Same as chart2.chart_registry
```

### 1.4 Methods: Instance, Class, and Static

The workspace uses all three types:

```python
class KubernetesResource:
    """Demonstrates all method types."""
    
    api_version = "v1"
    
    def __init__(self, name: str, namespace: str):
        self.name = name
        self.namespace = namespace
    
    # Instance method - has access to self
    def get_full_name(self) -> str:
        """Instance method: operates on instance data."""
        return f"{self.namespace}/{self.name}"
    
    # Class method - has access to cls, not self
    @classmethod
    def from_dict(cls, data: dict) -> 'KubernetesResource':
        """Class method: alternative constructor."""
        return cls(
            name=data['metadata']['name'],
            namespace=data['metadata'].get('namespace', 'default')
        )
    
    @classmethod
    def set_api_version(cls, version: str):
        """Class method: modify class state."""
        cls.api_version = version
    
    # Static method - no access to self or cls
    @staticmethod
    def validate_name(name: str) -> bool:
        """Static method: utility function in class namespace."""
        import re
        pattern = r'^[a-z0-9]([-a-z0-9]*[a-z0-9])?$'
        return bool(re.match(pattern, name))
    
    @staticmethod
    def generate_uid() -> str:
        """Static method: doesn't need instance or class data."""
        import uuid
        return str(uuid.uuid4())
```

**When to use each:**
- **Instance method**: Needs access to instance data (`self.name`)
- **Class method**: Alternative constructors, factory methods, modify class state
- **Static method**: Utility functions logically grouped with the class

---

## Week 2: Properties and Encapsulation

### 2.1 The `@property` Decorator

Properties provide controlled access to attributes. This is heavily used in the workspace:

```python
class Config:
    """Configuration with property-based access."""
    
    def __init__(self, data: dict):
        self._data = data
        self._validated = False
    
    @property
    def environment(self) -> str:
        """Read-only property."""
        return self._data.get('environment', 'development')
    
    @property
    def debug(self) -> bool:
        """Property with transformation."""
        value = self._data.get('debug', False)
        # Handle string "true"/"false" from environment
        if isinstance(value, str):
            return value.lower() in ('true', '1', 'yes')
        return bool(value)
    
    @property
    def log_level(self) -> str:
        """Property with default."""
        return self._data.get('log_level', 'INFO').upper()
    
    @log_level.setter
    def log_level(self, value: str):
        """Setter with validation."""
        valid_levels = {'DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'}
        value = value.upper()
        if value not in valid_levels:
            raise ValueError(f"Invalid log level: {value}")
        self._data['log_level'] = value


# Usage
config = Config({'environment': 'production', 'debug': 'true'})
print(config.environment)  # 'production'
print(config.debug)        # True (converted from string)
config.log_level = 'debug' # Setter validates and normalizes
print(config.log_level)    # 'DEBUG'
```

### 2.2 Lazy Initialization Pattern

The workspace uses properties for lazy loading expensive resources:

```python
class PlatformClient:
    """Lazy initialization of API clients."""
    
    def __init__(self, config: dict):
        self.config = config
        # Private attributes for cached clients
        self._kubernetes = None
        self._helm = None
        self._aws = None
    
    @property
    def kubernetes(self):
        """Kubernetes client - created on first access."""
        if self._kubernetes is None:
            from kubernetes import client, config as k8s_config
            k8s_config.load_kube_config()
            self._kubernetes = client.CoreV1Api()
            print("Kubernetes client initialized")
        return self._kubernetes
    
    @property
    def helm(self):
        """Helm client - created on first access."""
        if self._helm is None:
            from .helm import HelmApi
            self._helm = HelmApi(namespace=self.config.get('namespace'))
            print("Helm client initialized")
        return self._helm
    
    @property
    def aws(self):
        """AWS session - created on first access."""
        if self._aws is None:
            import boto3
            self._aws = boto3.Session(
                region_name=self.config.get('region', 'eu-central-1')
            )
            print("AWS session initialized")
        return self._aws


# Usage - clients created only when accessed
client = PlatformClient({'region': 'us-west-2'})
# No clients created yet

pods = client.kubernetes.list_namespaced_pod('default')
# Now Kubernetes client is created

# If we never use helm, it's never created (saves resources)
```

### 2.3 Computed Properties

Properties can compute values dynamically:

```python
class Tenant:
    """Tenant with computed properties."""
    
    def __init__(self, name: str, environment: str, region: str):
        self.name = name
        self.environment = environment
        self.region = region
        self._namespaces = []
    
    @property
    def tenant_id(self) -> str:
        """Computed from other attributes."""
        return f"{self.name}-{self.environment}"
    
    @property
    def dns_zone(self) -> str:
        """Computed based on environment."""
        base = "example.com"
        if self.environment == "production":
            return f"{self.name}.{base}"
        return f"{self.name}.{self.environment}.{base}"
    
    @property
    def namespaces(self) -> list:
        """Read-only access to internal list."""
        return self._namespaces.copy()  # Return copy to prevent modification
    
    @property
    def namespace_count(self) -> int:
        """Computed from internal state."""
        return len(self._namespaces)
    
    def add_namespace(self, ns: str):
        """Controlled modification."""
        if ns not in self._namespaces:
            self._namespaces.append(ns)
```

### 2.4 Property with Deleter

Complete property control:

```python
class CachedResource:
    """Resource with cache that can be cleared."""
    
    def __init__(self, resource_id: str):
        self.resource_id = resource_id
        self._data = None
        self._last_fetched = None
    
    @property
    def data(self):
        """Cached data with lazy fetch."""
        if self._data is None:
            self._fetch_data()
        return self._data
    
    @data.setter
    def data(self, value):
        """Allow manual data setting."""
        self._data = value
        self._last_fetched = datetime.now()
    
    @data.deleter
    def data(self):
        """Clear cache."""
        self._data = None
        self._last_fetched = None
        print(f"Cache cleared for {self.resource_id}")
    
    def _fetch_data(self):
        """Internal fetch method."""
        print(f"Fetching data for {self.resource_id}...")
        # Simulate API call
        self._data = {"id": self.resource_id, "status": "active"}
        self._last_fetched = datetime.now()


# Usage
resource = CachedResource("pod-123")
print(resource.data)  # Fetches data
print(resource.data)  # Uses cache

del resource.data     # Clears cache
print(resource.data)  # Fetches again
```

---

## Week 3: Inheritance and Polymorphism

### 3.1 Basic Inheritance

Inheritance enables code reuse and specialization:

```python
class BaseComponent:
    """Base class for all platform components."""
    
    def __init__(self, name: str, namespace: str = "default"):
        self.name = name
        self.namespace = namespace
        self.logger = logging.getLogger(f"component.{name}")
    
    def pre_install(self) -> bool:
        """Hook called before installation."""
        self.logger.info(f"Pre-install checks for {self.name}")
        return True
    
    def install(self) -> bool:
        """Install the component. Override in subclasses."""
        raise NotImplementedError("Subclasses must implement install()")
    
    def post_install(self) -> bool:
        """Hook called after installation."""
        self.logger.info(f"Post-install tasks for {self.name}")
        return True
    
    def deploy(self) -> bool:
        """Template method: defines the deployment workflow."""
        if not self.pre_install():
            return False
        if not self.install():
            return False
        if not self.post_install():
            return False
        return True


class HelmComponent(BaseComponent):
    """Component installed via Helm."""
    
    def __init__(self, name: str, chart: str, namespace: str = "default"):
        super().__init__(name, namespace)  # Call parent __init__
        self.chart = chart
        self.values = {}
    
    def install(self) -> bool:
        """Helm-specific installation."""
        self.logger.info(f"Installing Helm chart {self.chart}")
        # helm install logic
        return True
    
    def set_values(self, values: dict):
        """Additional method specific to Helm."""
        self.values.update(values)


class ManifestComponent(BaseComponent):
    """Component installed via kubectl apply."""
    
    def __init__(self, name: str, manifests: list, namespace: str = "default"):
        super().__init__(name, namespace)
        self.manifests = manifests
    
    def install(self) -> bool:
        """Kubectl-specific installation."""
        self.logger.info(f"Applying {len(self.manifests)} manifests")
        # kubectl apply logic
        return True
```

### 3.2 Method Resolution Order (MRO)

Understanding MRO is crucial for multiple inheritance:

```python
class Loggable:
    """Mixin for logging capability."""
    
    def __init__(self):
        self.logger = logging.getLogger(self.__class__.__name__)
    
    def log_info(self, message: str):
        self.logger.info(message)


class Configurable:
    """Mixin for configuration capability."""
    
    def __init__(self, config: dict = None):
        self.config = config or {}
    
    def get_config(self, key: str, default=None):
        return self.config.get(key, default)


class Validatable:
    """Mixin for validation capability."""
    
    def validate(self) -> bool:
        raise NotImplementedError


class Component(Loggable, Configurable, Validatable):
    """Component with multiple inheritance."""
    
    def __init__(self, name: str, config: dict = None):
        # Must call all parent __init__ methods
        Loggable.__init__(self)
        Configurable.__init__(self, config)
        self.name = name
    
    def validate(self) -> bool:
        """Implement abstract method from Validatable."""
        required = ['version', 'namespace']
        for key in required:
            if key not in self.config:
                self.log_info(f"Missing required config: {key}")
                return False
        return True


# Check MRO
print(Component.__mro__)
# (<class 'Component'>, <class 'Loggable'>, <class 'Configurable'>, 
#  <class 'Validatable'>, <class 'object'>)
```

### 3.3 Using `super()` Correctly

The `super()` function enables cooperative multiple inheritance:

```python
class Base:
    def __init__(self, **kwargs):
        # Accept and ignore unknown kwargs for cooperative inheritance
        pass


class Named(Base):
    def __init__(self, name: str, **kwargs):
        super().__init__(**kwargs)  # Pass remaining kwargs up
        self.name = name


class Versioned(Base):
    def __init__(self, version: str, **kwargs):
        super().__init__(**kwargs)
        self.version = version


class Namespaced(Base):
    def __init__(self, namespace: str = "default", **kwargs):
        super().__init__(**kwargs)
        self.namespace = namespace


class Component(Named, Versioned, Namespaced):
    """Combines all mixins using cooperative inheritance."""
    
    def __init__(self, name: str, version: str, namespace: str = "default", **kwargs):
        # super() will call Named.__init__, which calls Versioned.__init__, etc.
        super().__init__(name=name, version=version, namespace=namespace, **kwargs)
    
    def __str__(self):
        return f"{self.name}:{self.version} in {self.namespace}"


# Usage
comp = Component(name="istio", version="1.20.0", namespace="istio-system")
print(comp)  # istio:1.20.0 in istio-system
```

### 3.4 Polymorphism in Practice

Polymorphism allows different classes to be used interchangeably:

```python
from typing import Protocol, runtime_checkable


@runtime_checkable
class Installable(Protocol):
    """Protocol defining what an installable component must have."""
    
    name: str
    
    def install(self) -> bool:
        ...
    
    def uninstall(self) -> bool:
        ...


class HelmRelease:
    """Helm-based installation."""
    
    def __init__(self, name: str, chart: str):
        self.name = name
        self.chart = chart
    
    def install(self) -> bool:
        print(f"helm install {self.name} {self.chart}")
        return True
    
    def uninstall(self) -> bool:
        print(f"helm uninstall {self.name}")
        return True


class KubernetesManifest:
    """Manifest-based installation."""
    
    def __init__(self, name: str, path: str):
        self.name = name
        self.path = path
    
    def install(self) -> bool:
        print(f"kubectl apply -f {self.path}")
        return True
    
    def uninstall(self) -> bool:
        print(f"kubectl delete -f {self.path}")
        return True


class TerraformModule:
    """Terraform-based installation."""
    
    def __init__(self, name: str, module_path: str):
        self.name = name
        self.module_path = module_path
    
    def install(self) -> bool:
        print(f"terraform apply {self.module_path}")
        return True
    
    def uninstall(self) -> bool:
        print(f"terraform destroy {self.module_path}")
        return True


def deploy_components(components: list[Installable]) -> dict:
    """Works with any Installable component - polymorphism in action."""
    results = {}
    for component in components:
        # We don't care about the concrete type
        # Just that it has name and install()
        print(f"Deploying {component.name}...")
        results[component.name] = component.install()
    return results


# Usage - different types, same interface
components = [
    HelmRelease("nginx", "bitnami/nginx"),
    KubernetesManifest("config", "manifests/config.yaml"),
    TerraformModule("vpc", "modules/vpc"),
]

results = deploy_components(components)
```

---

## Week 4: Abstract Base Classes and Enums

### 4.1 Abstract Base Classes (ABC)

ABCs define interfaces that subclasses must implement. This is used in the workspace for component structure:

```python
from abc import ABC, abstractmethod
from typing import Optional


class AbstractComponent(ABC):
    """Abstract base class for platform components.
    
    All components MUST implement the abstract methods.
    """
    
    def __init__(self, config: dict):
        self.config = config
        self._logger = None
    
    @property
    @abstractmethod
    def name(self) -> str:
        """Component name - must be implemented."""
        ...
    
    @property
    @abstractmethod
    def version(self) -> str:
        """Component version - must be implemented."""
        ...
    
    @abstractmethod
    def install(self) -> bool:
        """Install the component - must be implemented."""
        ...
    
    @abstractmethod
    def uninstall(self) -> bool:
        """Uninstall the component - must be implemented."""
        ...
    
    # Concrete methods that subclasses inherit
    def get_namespace(self) -> str:
        """Get namespace from config (concrete method)."""
        return self.config.get('namespace', 'default')
    
    @property
    def logger(self):
        """Lazy logger initialization (concrete property)."""
        if self._logger is None:
            import logging
            self._logger = logging.getLogger(self.name)
        return self._logger


class IstioComponent(AbstractComponent):
    """Concrete implementation for Istio."""
    
    @property
    def name(self) -> str:
        return "istio"
    
    @property
    def version(self) -> str:
        return self.config.get('istio_version', '1.20.0')
    
    def install(self) -> bool:
        self.logger.info(f"Installing Istio {self.version}")
        # Installation logic
        return True
    
    def uninstall(self) -> bool:
        self.logger.info("Uninstalling Istio")
        return True


# This will raise TypeError - can't instantiate abstract class
# component = AbstractComponent({})  # TypeError!

# This works
istio = IstioComponent({'istio_version': '1.21.0'})
print(istio.name)     # 'istio'
print(istio.version)  # '1.21.0'
```

### 4.2 Abstract Properties

Combining `@property` with `@abstractmethod`:

```python
from abc import ABC, abstractmethod


class AbstractResource(ABC):
    """Resource with abstract properties."""
    
    @property
    @abstractmethod
    def resource_type(self) -> str:
        """Type of resource (e.g., 'pod', 'service')."""
        ...
    
    @property
    @abstractmethod
    def api_version(self) -> str:
        """Kubernetes API version."""
        ...
    
    @abstractmethod
    def to_dict(self) -> dict:
        """Convert to Kubernetes manifest dict."""
        ...
    
    # Concrete method using abstract properties
    def get_kind(self) -> str:
        """Get Kubernetes kind from resource type."""
        return self.resource_type.title()


class PodResource(AbstractResource):
    """Pod resource implementation."""
    
    def __init__(self, name: str, image: str):
        self.name = name
        self.image = image
    
    @property
    def resource_type(self) -> str:
        return "pod"
    
    @property
    def api_version(self) -> str:
        return "v1"
    
    def to_dict(self) -> dict:
        return {
            "apiVersion": self.api_version,
            "kind": self.get_kind(),
            "metadata": {"name": self.name},
            "spec": {
                "containers": [{"name": self.name, "image": self.image}]
            }
        }


class DeploymentResource(AbstractResource):
    """Deployment resource implementation."""
    
    def __init__(self, name: str, image: str, replicas: int = 1):
        self.name = name
        self.image = image
        self.replicas = replicas
    
    @property
    def resource_type(self) -> str:
        return "deployment"
    
    @property
    def api_version(self) -> str:
        return "apps/v1"
    
    def to_dict(self) -> dict:
        return {
            "apiVersion": self.api_version,
            "kind": self.get_kind(),
            "metadata": {"name": self.name},
            "spec": {
                "replicas": self.replicas,
                "template": {
                    "spec": {
                        "containers": [{"name": self.name, "image": self.image}]
                    }
                }
            }
        }
```

### 4.3 Enums for Type Safety

Enums provide type-safe constants. The workspace uses them for status codes and options:

```python
from enum import Enum, auto, IntEnum, Flag


class ComponentStatus(Enum):
    """Component installation status."""
    
    PENDING = "pending"
    INSTALLING = "installing"
    INSTALLED = "installed"
    FAILED = "failed"
    UNINSTALLING = "uninstalling"
    UNINSTALLED = "uninstalled"
    
    def is_terminal(self) -> bool:
        """Check if this is a terminal state."""
        return self in (ComponentStatus.INSTALLED, 
                       ComponentStatus.FAILED, 
                       ComponentStatus.UNINSTALLED)


class LogLevel(IntEnum):
    """Log levels with numeric comparison."""
    
    DEBUG = 10
    INFO = 20
    WARNING = 30
    ERROR = 40
    CRITICAL = 50


class Permission(Flag):
    """Permissions using flags for combination."""
    
    NONE = 0
    READ = auto()      # 1
    WRITE = auto()     # 2
    EXECUTE = auto()   # 4
    DELETE = auto()    # 8
    
    # Combinations
    READ_WRITE = READ | WRITE
    ALL = READ | WRITE | EXECUTE | DELETE


# Usage examples
status = ComponentStatus.PENDING
print(status.value)        # 'pending'
print(status.is_terminal()) # False

# IntEnum allows comparison
if LogLevel.WARNING >= LogLevel.INFO:
    print("Warning is higher than info")

# Flag allows combination
perms = Permission.READ | Permission.WRITE
print(Permission.READ in perms)   # True
print(Permission.DELETE in perms) # False
```

### 4.4 Enum Patterns from Workspace

```python
from enum import Enum
from typing import Optional


class EnvironmentType(Enum):
    """Environment types in the platform."""
    
    DEVELOPMENT = "dev"
    STAGING = "staging"
    PRODUCTION = "prod"
    SANDBOX = "sandbox"
    
    @classmethod
    def from_string(cls, value: str) -> Optional['EnvironmentType']:
        """Parse environment from string."""
        value_lower = value.lower()
        for env_type in cls:
            if env_type.value == value_lower or env_type.name.lower() == value_lower:
                return env_type
        return None
    
    @property
    def is_production(self) -> bool:
        """Check if this is a production environment."""
        return self == EnvironmentType.PRODUCTION
    
    @property
    def requires_approval(self) -> bool:
        """Check if deployments need approval."""
        return self in (EnvironmentType.STAGING, EnvironmentType.PRODUCTION)


class CloudProvider(Enum):
    """Supported cloud providers."""
    
    AWS = "aws"
    AZURE = "azure"
    GCP = "gcp"
    
    def get_region_prefix(self) -> str:
        """Get region prefix for this provider."""
        prefixes = {
            CloudProvider.AWS: "eu-",
            CloudProvider.AZURE: "westeurope",
            CloudProvider.GCP: "europe-",
        }
        return prefixes[self]


# Usage in configuration
class ClusterConfig:
    def __init__(self, name: str, env: str, provider: str):
        self.name = name
        self.environment = EnvironmentType.from_string(env)
        self.provider = CloudProvider(provider)
        
        if self.environment is None:
            raise ValueError(f"Unknown environment: {env}")
    
    def can_auto_deploy(self) -> bool:
        """Check if auto-deployment is allowed."""
        return not self.environment.requires_approval


config = ClusterConfig("main", "dev", "aws")
print(config.can_auto_deploy())  # True

config2 = ClusterConfig("prod", "production", "aws")
print(config2.can_auto_deploy())  # False
```

---

## Week 5: Design Patterns in Practice

### 5.1 Factory Pattern

Create objects without specifying exact classes:

```python
from abc import ABC, abstractmethod
from typing import Type


class Component(ABC):
    """Abstract component."""
    
    @abstractmethod
    def install(self) -> bool:
        ...


class HelmComponent(Component):
    def __init__(self, chart: str, values: dict):
        self.chart = chart
        self.values = values
    
    def install(self) -> bool:
        print(f"Installing Helm chart: {self.chart}")
        return True


class ManifestComponent(Component):
    def __init__(self, path: str):
        self.path = path
    
    def install(self) -> bool:
        print(f"Applying manifest: {self.path}")
        return True


class TerraformComponent(Component):
    def __init__(self, module: str, variables: dict):
        self.module = module
        self.variables = variables
    
    def install(self) -> bool:
        print(f"Applying Terraform: {self.module}")
        return True


class ComponentFactory:
    """Factory for creating components based on type."""
    
    _registry: dict[str, Type[Component]] = {}
    
    @classmethod
    def register(cls, component_type: str, component_class: Type[Component]):
        """Register a component type."""
        cls._registry[component_type] = component_class
    
    @classmethod
    def create(cls, component_type: str, **kwargs) -> Component:
        """Create a component of the specified type."""
        if component_type not in cls._registry:
            raise ValueError(f"Unknown component type: {component_type}")
        return cls._registry[component_type](**kwargs)


# Register component types
ComponentFactory.register("helm", HelmComponent)
ComponentFactory.register("manifest", ManifestComponent)
ComponentFactory.register("terraform", TerraformComponent)


# Usage from configuration
config = {
    "components": [
        {"type": "helm", "chart": "nginx", "values": {"replicas": 3}},
        {"type": "manifest", "path": "config.yaml"},
        {"type": "terraform", "module": "vpc", "variables": {"cidr": "10.0.0.0/16"}},
    ]
}

for comp_config in config["components"]:
    comp_type = comp_config.pop("type")
    component = ComponentFactory.create(comp_type, **comp_config)
    component.install()
```

### 5.2 Builder Pattern

Construct complex objects step by step:

```python
class DeploymentManifest:
    """Kubernetes Deployment manifest."""
    
    def __init__(self):
        self.name = None
        self.namespace = "default"
        self.image = None
        self.replicas = 1
        self.env_vars = {}
        self.resources = {}
        self.labels = {}
        self.annotations = {}


class DeploymentBuilder:
    """Builder for constructing Deployment manifests."""
    
    def __init__(self, name: str):
        self._manifest = DeploymentManifest()
        self._manifest.name = name
    
    def in_namespace(self, namespace: str) -> 'DeploymentBuilder':
        """Set namespace."""
        self._manifest.namespace = namespace
        return self
    
    def with_image(self, image: str) -> 'DeploymentBuilder':
        """Set container image."""
        self._manifest.image = image
        return self
    
    def with_replicas(self, count: int) -> 'DeploymentBuilder':
        """Set replica count."""
        self._manifest.replicas = count
        return self
    
    def with_env(self, name: str, value: str) -> 'DeploymentBuilder':
        """Add environment variable."""
        self._manifest.env_vars[name] = value
        return self
    
    def with_resources(self, cpu: str, memory: str) -> 'DeploymentBuilder':
        """Set resource limits."""
        self._manifest.resources = {
            "limits": {"cpu": cpu, "memory": memory},
            "requests": {"cpu": cpu, "memory": memory}
        }
        return self
    
    def with_label(self, key: str, value: str) -> 'DeploymentBuilder':
        """Add label."""
        self._manifest.labels[key] = value
        return self
    
    def build(self) -> dict:
        """Build the final manifest dict."""
        if not self._manifest.image:
            raise ValueError("Image is required")
        
        return {
            "apiVersion": "apps/v1",
            "kind": "Deployment",
            "metadata": {
                "name": self._manifest.name,
                "namespace": self._manifest.namespace,
                "labels": self._manifest.labels,
                "annotations": self._manifest.annotations,
            },
            "spec": {
                "replicas": self._manifest.replicas,
                "selector": {"matchLabels": {"app": self._manifest.name}},
                "template": {
                    "metadata": {"labels": {"app": self._manifest.name}},
                    "spec": {
                        "containers": [{
                            "name": self._manifest.name,
                            "image": self._manifest.image,
                            "env": [
                                {"name": k, "value": v}
                                for k, v in self._manifest.env_vars.items()
                            ],
                            "resources": self._manifest.resources,
                        }]
                    }
                }
            }
        }


# Usage - fluent interface
deployment = (
    DeploymentBuilder("nginx")
    .in_namespace("web")
    .with_image("nginx:1.25")
    .with_replicas(3)
    .with_env("LOG_LEVEL", "info")
    .with_resources(cpu="100m", memory="128Mi")
    .with_label("team", "platform")
    .build()
)
```

### 5.3 Singleton Pattern

Ensure only one instance exists:

```python
class KubernetesClient:
    """Singleton Kubernetes client."""
    
    _instance = None
    _initialized = False
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance
    
    def __init__(self):
        # Prevent re-initialization
        if KubernetesClient._initialized:
            return
        
        from kubernetes import client, config
        try:
            config.load_incluster_config()
        except config.ConfigException:
            config.load_kube_config()
        
        self._core_v1 = client.CoreV1Api()
        self._apps_v1 = client.AppsV1Api()
        KubernetesClient._initialized = True
    
    @property
    def core_v1(self):
        return self._core_v1
    
    @property
    def apps_v1(self):
        return self._apps_v1


# Alternative: Module-level singleton using __new__ override
# Both calls return the same instance
client1 = KubernetesClient()
client2 = KubernetesClient()
assert client1 is client2  # True
```

### 5.4 Strategy Pattern

Define a family of algorithms and make them interchangeable:

```python
from abc import ABC, abstractmethod
from typing import Callable


class RetryStrategy(ABC):
    """Abstract retry strategy."""
    
    @abstractmethod
    def should_retry(self, attempt: int, exception: Exception) -> bool:
        """Determine if we should retry."""
        ...
    
    @abstractmethod
    def get_delay(self, attempt: int) -> float:
        """Get delay before next retry in seconds."""
        ...


class FixedRetryStrategy(RetryStrategy):
    """Fixed delay between retries."""
    
    def __init__(self, max_attempts: int = 3, delay: float = 1.0):
        self.max_attempts = max_attempts
        self.delay = delay
    
    def should_retry(self, attempt: int, exception: Exception) -> bool:
        return attempt < self.max_attempts
    
    def get_delay(self, attempt: int) -> float:
        return self.delay


class ExponentialBackoffStrategy(RetryStrategy):
    """Exponential backoff between retries."""
    
    def __init__(self, max_attempts: int = 5, base_delay: float = 1.0, max_delay: float = 60.0):
        self.max_attempts = max_attempts
        self.base_delay = base_delay
        self.max_delay = max_delay
    
    def should_retry(self, attempt: int, exception: Exception) -> bool:
        return attempt < self.max_attempts
    
    def get_delay(self, attempt: int) -> float:
        delay = self.base_delay * (2 ** attempt)
        return min(delay, self.max_delay)


class ApiClient:
    """API client with configurable retry strategy."""
    
    def __init__(self, base_url: str, retry_strategy: RetryStrategy = None):
        self.base_url = base_url
        self.retry_strategy = retry_strategy or FixedRetryStrategy()
    
    def request(self, endpoint: str) -> dict:
        """Make request with retry logic."""
        import time
        
        attempt = 0
        last_exception = None
        
        while True:
            try:
                # Simulate API call
                return self._do_request(endpoint)
            except Exception as e:
                last_exception = e
                if not self.retry_strategy.should_retry(attempt, e):
                    raise
                
                delay = self.retry_strategy.get_delay(attempt)
                print(f"Retry {attempt + 1} after {delay}s: {e}")
                time.sleep(delay)
                attempt += 1
    
    def _do_request(self, endpoint: str) -> dict:
        # Actual request implementation
        pass


# Usage - swap strategies easily
client_fast = ApiClient("https://api.example.com", FixedRetryStrategy(max_attempts=2, delay=0.5))
client_resilient = ApiClient("https://api.example.com", ExponentialBackoffStrategy(max_attempts=5))
```

---

## Practice Exercises

### Exercise 1: Abstract Component System
Create an abstract `CloudResource` class with:
- Abstract properties: `resource_type`, `arn`
- Abstract methods: `create()`, `delete()`, `describe()`
- Concrete method: `get_tags()` that returns a dict

Implement concrete classes: `EC2Instance`, `S3Bucket`, `RDSInstance`

### Exercise 2: Enum-Based State Machine
Create an `OrderStatus` enum with states: CREATED, PROCESSING, SHIPPED, DELIVERED, CANCELLED
- Add method `can_transition_to(new_status)` that validates allowed transitions
- Add property `is_final` for terminal states
- Create an `Order` class that uses this enum for state management

### Exercise 3: Builder for Helm Values
Create a `HelmValuesBuilder` that constructs complex Helm values:
```python
values = (
    HelmValuesBuilder()
    .set_image("nginx", "1.25")
    .set_replicas(3)
    .add_env("LOG_LEVEL", "info")
    .add_volume_mount("/data", "data-pvc")
    .enable_ingress("example.com")
    .build()
)
```

### Exercise 4: Factory with Registration
Extend the ComponentFactory to:
- Support registering components via decorator: `@ComponentFactory.register("helm")`
- Add a `list_types()` method
- Add validation that required kwargs are provided

---

## Key Takeaways

1. **Classes encapsulate data and behavior** - Group related attributes and methods
2. **Properties provide controlled access** - Use for computed values, validation, lazy loading
3. **Inheritance enables specialization** - Use `super()` correctly for cooperative inheritance
4. **ABCs define contracts** - Force subclasses to implement required methods
5. **Enums provide type safety** - Use instead of magic strings or numbers
6. **Design patterns solve common problems** - Factory, Builder, Singleton, Strategy

---

**Next:** [Phase 4: Cloud & DevOps Integration](./phase-4-cloud-devops.md) - AWS with Boto3, Kubernetes API, Helm automation, GitLab integration


---

# 🎓 BEGINNER / INTERMEDIATE / ADVANCED EXAMPLES

The following sections provide three levels of examples for each topic covered in Phase 3. This allows you to progressively deepen your understanding without searching the internet.

---

## Classes and Objects - Three Level Examples

### 🟢 Beginner Level - Basic Class Creation

```python
# WHAT IS A CLASS?
# A class is a blueprint for creating objects
# Objects are instances of a class

# BASIC CLASS DEFINITION
class Dog:
    """A simple Dog class."""
    
    # __init__ is the constructor - runs when object is created
    def __init__(self, name, breed):
        # self refers to the object being created
        self.name = name      # Instance attribute
        self.breed = breed    # Instance attribute
    
    # Method - function inside a class
    def bark(self):
        print(f"{self.name} says Woof!")
    
    def describe(self):
        return f"{self.name} is a {self.breed}"

# CREATING OBJECTS (instances)
my_dog = Dog("Buddy", "Golden Retriever")
your_dog = Dog("Max", "German Shepherd")

# USING OBJECTS
print(my_dog.name)       # Buddy
print(my_dog.breed)      # Golden Retriever
my_dog.bark()            # Buddy says Woof!
print(my_dog.describe()) # Buddy is a Golden Retriever

# Each object is independent
print(your_dog.name)     # Max

# PRACTICAL EXAMPLE: Component class
class Component:
    """A platform component."""
    
    def __init__(self, name, version):
        self.name = name
        self.version = version
        self.installed = False
    
    def install(self):
        """Install the component."""
        print(f"Installing {self.name} v{self.version}...")
        self.installed = True
        print("Done!")
    
    def status(self):
        """Get component status."""
        if self.installed:
            return f"{self.name} is installed"
        return f"{self.name} is not installed"

# Using it
nginx = Component("nginx", "1.25.0")
print(nginx.status())    # nginx is not installed
nginx.install()          # Installing nginx v1.25.0... Done!
print(nginx.status())    # nginx is installed
```

### 🟡 Intermediate Level - Class Features and Methods

```python
# CLASS VS INSTANCE ATTRIBUTES

class Component:
    """Component with class and instance attributes."""
    
    # Class attributes - shared by ALL instances
    default_namespace = "default"
    total_components = 0
    
    def __init__(self, name: str, version: str):
        # Instance attributes - unique to each instance
        self.name = name
        self.version = version
        self.namespace = Component.default_namespace  # Copy class attr
        
        # Update class attribute
        Component.total_components += 1
    
    # Instance method - has self
    def get_full_name(self) -> str:
        """Instance method: operates on instance data."""
        return f"{self.namespace}/{self.name}:{self.version}"
    
    # Class method - has cls instead of self
    @classmethod
    def set_default_namespace(cls, namespace: str):
        """Class method: operates on class data."""
        cls.default_namespace = namespace
    
    @classmethod
    def from_string(cls, spec: str) -> 'Component':
        """Factory method: alternative constructor."""
        # Parse "name:version" format
        name, version = spec.split(':')
        return cls(name, version)
    
    # Static method - no self or cls
    @staticmethod
    def validate_version(version: str) -> bool:
        """Static method: utility function in class namespace."""
        import re
        return bool(re.match(r'^\d+\.\d+\.\d+$', version))

# Using class attributes
print(Component.default_namespace)  # "default"
Component.set_default_namespace("production")
print(Component.default_namespace)  # "production"

# Using factory method
nginx = Component.from_string("nginx:1.25.0")
print(nginx.get_full_name())  # "production/nginx:1.25.0"

# Using static method
print(Component.validate_version("1.25.0"))  # True
print(Component.validate_version("invalid")) # False

# SPECIAL METHODS (DUNDER METHODS)

class Version:
    """Version class with special methods."""
    
    def __init__(self, major: int, minor: int, patch: int):
        self.major = major
        self.minor = minor
        self.patch = patch
    
    # String representation for users
    def __str__(self) -> str:
        return f"{self.major}.{self.minor}.{self.patch}"
    
    # String representation for developers
    def __repr__(self) -> str:
        return f"Version({self.major}, {self.minor}, {self.patch})"
    
    # Equality comparison
    def __eq__(self, other) -> bool:
        if not isinstance(other, Version):
            return False
        return (self.major, self.minor, self.patch) == \
               (other.major, other.minor, other.patch)
    
    # Less than comparison (enables sorting)
    def __lt__(self, other) -> bool:
        return (self.major, self.minor, self.patch) < \
               (other.major, other.minor, other.patch)
    
    # Hash (required if __eq__ defined and want to use in sets/dicts)
    def __hash__(self) -> int:
        return hash((self.major, self.minor, self.patch))

# Using special methods
v1 = Version(1, 25, 0)
v2 = Version(1, 25, 0)
v3 = Version(2, 0, 0)

print(str(v1))      # "1.25.0" (uses __str__)
print(repr(v1))     # "Version(1, 25, 0)" (uses __repr__)
print(v1 == v2)     # True (uses __eq__)
print(v1 < v3)      # True (uses __lt__)

# Sorting works because of __lt__
versions = [v3, v1, Version(1, 20, 0)]
print(sorted(versions))  # [Version(1, 20, 0), Version(1, 25, 0), Version(2, 0, 0)]
```

### 🔴 Advanced Level - Production Class Patterns

```python
from typing import Optional, Dict, Any, List, TypeVar, Generic
from dataclasses import dataclass, field
from abc import ABC, abstractmethod
import logging

T = TypeVar('T')

# PROPERTY DECORATORS FOR CONTROLLED ACCESS

class Config:
    """Configuration with property-based access control."""
    
    def __init__(self, data: Dict[str, Any]):
        self._data = data
        self._validated = False
        self._logger = logging.getLogger(__name__)
    
    @property
    def environment(self) -> str:
        """Read-only property."""
        return self._data.get('environment', 'development')
    
    @property
    def debug(self) -> bool:
        """Property with transformation."""
        value = self._data.get('debug', False)
        if isinstance(value, str):
            return value.lower() in ('true', '1', 'yes')
        return bool(value)
    
    @property
    def log_level(self) -> str:
        """Property with getter and setter."""
        return self._data.get('log_level', 'INFO').upper()
    
    @log_level.setter
    def log_level(self, value: str):
        """Setter with validation."""
        valid_levels = {'DEBUG', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'}
        value = value.upper()
        if value not in valid_levels:
            raise ValueError(f"Invalid log level: {value}")
        self._data['log_level'] = value
        self._logger.debug(f"Log level set to {value}")

# LAZY INITIALIZATION

class PlatformClient:
    """Client with lazy-loaded expensive resources."""
    
    def __init__(self, config: Dict[str, Any]):
        self.config = config
        # Private attributes for cached clients
        self._kubernetes = None
        self._helm = None
        self._aws = None
    
    @property
    def kubernetes(self):
        """Kubernetes client - created on first access."""
        if self._kubernetes is None:
            # Expensive import and initialization
            from kubernetes import client, config as k8s_config
            k8s_config.load_kube_config()
            self._kubernetes = client.CoreV1Api()
        return self._kubernetes
    
    @property
    def helm(self):
        """Helm client - created on first access."""
        if self._helm is None:
            from helm import HelmClient
            self._helm = HelmClient()
        return self._helm
    
    def close(self):
        """Clean up resources."""
        self._kubernetes = None
        self._helm = None
        self._aws = None

# CONTEXT MANAGER PROTOCOL

class DatabaseConnection:
    """Database connection with context manager support."""
    
    def __init__(self, connection_string: str):
        self.connection_string = connection_string
        self._connection = None
    
    def __enter__(self):
        """Enter context - establish connection."""
        print(f"Connecting to {self.connection_string}")
        self._connection = self._connect()
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        """Exit context - close connection."""
        print("Closing connection")
        if self._connection:
            self._connection.close()
        return False  # Don't suppress exceptions
    
    def _connect(self):
        # Actual connection logic
        pass
    
    def execute(self, query: str):
        if not self._connection:
            raise RuntimeError("Not connected")
        # Execute query
        pass

# Usage
with DatabaseConnection("postgresql://localhost/db") as conn:
    conn.execute("SELECT * FROM users")
# Connection automatically closed

# CALLABLE OBJECTS

class Validator:
    """Validator that can be called like a function."""
    
    def __init__(self, min_length: int = 0, max_length: int = 100):
        self.min_length = min_length
        self.max_length = max_length
    
    def __call__(self, value: str) -> bool:
        """Make the object callable."""
        if not isinstance(value, str):
            return False
        length = len(value)
        return self.min_length <= length <= self.max_length

# Usage
validate_name = Validator(min_length=1, max_length=50)
print(validate_name("nginx"))    # True (like calling a function!)
print(validate_name(""))         # False

# GENERIC CLASSES

class Repository(Generic[T]):
    """Generic repository pattern."""
    
    def __init__(self):
        self._items: Dict[str, T] = {}
    
    def add(self, key: str, item: T) -> None:
        self._items[key] = item
    
    def get(self, key: str) -> Optional[T]:
        return self._items.get(key)
    
    def all(self) -> List[T]:
        return list(self._items.values())
    
    def delete(self, key: str) -> bool:
        if key in self._items:
            del self._items[key]
            return True
        return False

# Usage with type hints
@dataclass
class Component:
    name: str
    version: str

repo: Repository[Component] = Repository()
repo.add("nginx", Component("nginx", "1.25.0"))
component = repo.get("nginx")  # Type checker knows this is Optional[Component]

# DATACLASSES FOR SIMPLE CLASSES

from dataclasses import dataclass, field

@dataclass
class DeploymentConfig:
    """Deployment configuration using dataclass."""
    
    name: str
    namespace: str
    replicas: int = 1
    image: str = "latest"
    labels: Dict[str, str] = field(default_factory=dict)
    
    def __post_init__(self):
        """Validation after initialization."""
        if self.replicas < 1:
            raise ValueError("replicas must be >= 1")
        if not self.name:
            raise ValueError("name is required")

# Automatically gets __init__, __repr__, __eq__
config = DeploymentConfig(
    name="nginx",
    namespace="web",
    replicas=3,
    labels={"app": "nginx"}
)
print(config)  # DeploymentConfig(name='nginx', namespace='web', ...)
```

---

## Inheritance and Polymorphism - Three Level Examples

### 🟢 Beginner Level - Basic Inheritance

```python
# WHAT IS INHERITANCE?
# A class can inherit attributes and methods from another class
# Parent class = base class = superclass
# Child class = derived class = subclass

# PARENT CLASS
class Animal:
    """Base class for all animals."""
    
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        """All animals can speak."""
        return "Some sound"
    
    def describe(self):
        return f"I am {self.name}"

# CHILD CLASSES (inherit from Animal)
class Dog(Animal):  # Dog inherits from Animal
    """Dog is a type of Animal."""
    
    def speak(self):
        """Override parent method."""
        return f"{self.name} says Woof!"

class Cat(Animal):
    """Cat is a type of Animal."""
    
    def speak(self):
        """Override parent method."""
        return f"{self.name} says Meow!"

# USING INHERITANCE
dog = Dog("Buddy")
cat = Cat("Whiskers")

print(dog.name)        # Buddy (inherited attribute)
print(dog.describe())  # I am Buddy (inherited method)
print(dog.speak())     # Buddy says Woof! (overridden method)

print(cat.speak())     # Whiskers says Meow!

# isinstance() checks inheritance
print(isinstance(dog, Dog))     # True
print(isinstance(dog, Animal))  # True (Dog IS an Animal)
print(isinstance(dog, Cat))     # False

# PRACTICAL EXAMPLE: Component hierarchy
class BaseComponent:
    """Base class for all components."""
    
    def __init__(self, name, version):
        self.name = name
        self.version = version
    
    def install(self):
        print(f"Installing {self.name}...")
    
    def get_info(self):
        return f"{self.name} v{self.version}"

class HelmComponent(BaseComponent):
    """Component installed via Helm."""
    
    def __init__(self, name, version, chart):
        super().__init__(name, version)  # Call parent __init__
        self.chart = chart
    
    def install(self):
        print(f"Running: helm install {self.name} {self.chart}")

class DockerComponent(BaseComponent):
    """Component run as Docker container."""
    
    def __init__(self, name, version, image):
        super().__init__(name, version)
        self.image = image
    
    def install(self):
        print(f"Running: docker pull {self.image}:{self.version}")

# Using the hierarchy
nginx = HelmComponent("nginx", "1.25.0", "bitnami/nginx")
redis = DockerComponent("redis", "7.0", "redis")

nginx.install()  # Running: helm install nginx bitnami/nginx
redis.install()  # Running: docker pull redis:7.0
```

### 🟡 Intermediate Level - Method Resolution and super()

```python
# UNDERSTANDING super()
# super() gives access to parent class methods

class Component:
    def __init__(self, name: str):
        print(f"Component.__init__({name})")
        self.name = name
    
    def deploy(self):
        print(f"Base deploy for {self.name}")
        return True

class HelmComponent(Component):
    def __init__(self, name: str, chart: str):
        # Call parent constructor FIRST
        super().__init__(name)
        print(f"HelmComponent.__init__({chart})")
        self.chart = chart
    
    def deploy(self):
        # Call parent method, then add more
        result = super().deploy()
        print(f"Running: helm install {self.name} {self.chart}")
        return result

# See the order
nginx = HelmComponent("nginx", "bitnami/nginx")
# Output:
# Component.__init__(nginx)
# HelmComponent.__init__(bitnami/nginx)

nginx.deploy()
# Output:
# Base deploy for nginx
# Running: helm install nginx bitnami/nginx

# MULTIPLE INHERITANCE
class Loggable:
    """Mixin: Adds logging capability."""
    
    def log(self, message):
        print(f"[LOG] {message}")

class Configurable:
    """Mixin: Adds configuration capability."""
    
    def __init__(self, config=None):
        self.config = config or {}
    
    def get_config(self, key, default=None):
        return self.config.get(key, default)

class ManagedComponent(Component, Loggable, Configurable):
    """Component with logging and configuration."""
    
    def __init__(self, name: str, config: dict = None):
        Component.__init__(self, name)
        Configurable.__init__(self, config)
        # Loggable doesn't need init
    
    def deploy(self):
        self.log(f"Starting deployment of {self.name}")
        
        timeout = self.get_config('timeout', 300)
        self.log(f"Timeout: {timeout}")
        
        result = super().deploy()
        
        self.log("Deployment complete")
        return result

# Using multiple inheritance
comp = ManagedComponent("nginx", {"timeout": 60})
comp.deploy()
# [LOG] Starting deployment of nginx
# [LOG] Timeout: 60
# Base deploy for nginx
# [LOG] Deployment complete

# METHOD RESOLUTION ORDER (MRO)
print(ManagedComponent.__mro__)
# Shows the order Python searches for methods:
# (ManagedComponent, Component, Loggable, Configurable, object)

# POLYMORPHISM - Same interface, different behavior
def deploy_all(components: list):
    """Works with any component that has deploy() method."""
    for comp in components:
        print(f"\n--- Deploying {comp.name} ---")
        comp.deploy()

# Different types, same interface
components = [
    Component("basic-app"),
    HelmComponent("nginx", "bitnami/nginx"),
    ManagedComponent("redis", {"timeout": 60}),
]

deploy_all(components)  # Each calls its own deploy() method
```

### 🔴 Advanced Level - Abstract Classes and Protocols

```python
from abc import ABC, abstractmethod
from typing import Protocol, runtime_checkable, List, Dict, Any

# ABSTRACT BASE CLASSES

class AbstractComponent(ABC):
    """Abstract base class - cannot be instantiated directly."""
    
    def __init__(self, name: str, version: str):
        self.name = name
        self.version = version
    
    @property
    @abstractmethod
    def component_type(self) -> str:
        """Subclasses MUST implement this property."""
        ...
    
    @abstractmethod
    def install(self) -> bool:
        """Subclasses MUST implement this method."""
        ...
    
    @abstractmethod
    def uninstall(self) -> bool:
        """Subclasses MUST implement this method."""
        ...
    
    # Concrete methods that subclasses inherit
    def get_full_name(self) -> str:
        """Concrete method - all subclasses get this."""
        return f"{self.component_type}:{self.name}:{self.version}"

# This would fail:
# component = AbstractComponent("test", "1.0")
# TypeError: Can't instantiate abstract class

class HelmComponent(AbstractComponent):
    """Concrete implementation using Helm."""
    
    def __init__(self, name: str, version: str, chart: str):
        super().__init__(name, version)
        self.chart = chart
    
    @property
    def component_type(self) -> str:
        return "helm"
    
    def install(self) -> bool:
        print(f"helm install {self.name} {self.chart}")
        return True
    
    def uninstall(self) -> bool:
        print(f"helm uninstall {self.name}")
        return True

class DockerComponent(AbstractComponent):
    """Concrete implementation using Docker."""
    
    def __init__(self, name: str, version: str, image: str):
        super().__init__(name, version)
        self.image = image
    
    @property
    def component_type(self) -> str:
        return "docker"
    
    def install(self) -> bool:
        print(f"docker pull {self.image}:{self.version}")
        return True
    
    def uninstall(self) -> bool:
        print(f"docker rm {self.name}")
        return True

# PROTOCOLS - Duck typing with type hints

@runtime_checkable
class Installable(Protocol):
    """Protocol: anything with these methods is Installable."""
    
    name: str
    
    def install(self) -> bool:
        ...
    
    def uninstall(self) -> bool:
        ...

# This class doesn't inherit from Installable, but IS Installable
class TerraformResource:
    def __init__(self, name: str, module: str):
        self.name = name
        self.module = module
    
    def install(self) -> bool:
        print(f"terraform apply -target={self.module}")
        return True
    
    def uninstall(self) -> bool:
        print(f"terraform destroy -target={self.module}")
        return True

# Check if something implements the protocol
tf = TerraformResource("vpc", "modules/vpc")
print(isinstance(tf, Installable))  # True! (duck typing)

def deploy_installable(item: Installable) -> bool:
    """Works with anything that implements Installable protocol."""
    print(f"Deploying {item.name}")
    return item.install()

# Works with any Installable
deploy_installable(HelmComponent("nginx", "1.25", "bitnami/nginx"))
deploy_installable(DockerComponent("redis", "7.0", "redis"))
deploy_installable(TerraformResource("vpc", "modules/vpc"))

# TEMPLATE METHOD PATTERN

class ComponentDeployer(ABC):
    """
    Template method pattern: defines skeleton of algorithm,
    subclasses implement specific steps.
    """
    
    def deploy(self) -> bool:
        """Template method - defines the algorithm skeleton."""
        print(f"Starting deployment...")
        
        if not self.pre_deploy():
            print("Pre-deploy checks failed")
            return False
        
        if not self.do_deploy():
            print("Deployment failed")
            self.rollback()
            return False
        
        if not self.post_deploy():
            print("Post-deploy checks failed")
            self.rollback()
            return False
        
        print("Deployment successful!")
        return True
    
    def pre_deploy(self) -> bool:
        """Hook: override to add pre-deploy checks."""
        return True
    
    @abstractmethod
    def do_deploy(self) -> bool:
        """Primitive operation: must be implemented."""
        ...
    
    def post_deploy(self) -> bool:
        """Hook: override to add post-deploy checks."""
        return True
    
    def rollback(self) -> None:
        """Hook: override to add rollback logic."""
        print("Rolling back...")

class HelmDeployer(ComponentDeployer):
    def __init__(self, release: str, chart: str):
        self.release = release
        self.chart = chart
    
    def pre_deploy(self) -> bool:
        print(f"Checking if Helm is installed...")
        return True
    
    def do_deploy(self) -> bool:
        print(f"helm install {self.release} {self.chart}")
        return True
    
    def post_deploy(self) -> bool:
        print(f"Verifying {self.release} is running...")
        return True
    
    def rollback(self) -> None:
        print(f"helm rollback {self.release}")

# Using template method
deployer = HelmDeployer("nginx", "bitnami/nginx")
deployer.deploy()
```

---

## Design Patterns - Three Level Examples

### 🟢 Beginner Level - Factory and Singleton

```python
# FACTORY PATTERN
# Creates objects without specifying exact class

class Component:
    def __init__(self, name):
        self.name = name

class HelmComponent(Component):
    def install(self):
        print(f"helm install {self.name}")

class DockerComponent(Component):
    def install(self):
        print(f"docker run {self.name}")

class TerraformComponent(Component):
    def install(self):
        print(f"terraform apply {self.name}")

# SIMPLE FACTORY
def create_component(component_type: str, name: str) -> Component:
    """Factory function: creates the right type of component."""
    if component_type == "helm":
        return HelmComponent(name)
    elif component_type == "docker":
        return DockerComponent(name)
    elif component_type == "terraform":
        return TerraformComponent(name)
    else:
        raise ValueError(f"Unknown type: {component_type}")

# Usage - caller doesn't need to know specific classes
nginx = create_component("helm", "nginx")
nginx.install()  # helm install nginx

redis = create_component("docker", "redis")
redis.install()  # docker run redis

# SINGLETON PATTERN
# Ensures only ONE instance exists

class ConfigManager:
    """Singleton: only one config manager allowed."""
    
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._config = {}  # Initialize once
        return cls._instance
    
    def set(self, key, value):
        self._config[key] = value
    
    def get(self, key, default=None):
        return self._config.get(key, default)

# Usage - both variables point to SAME instance
config1 = ConfigManager()
config2 = ConfigManager()

config1.set("environment", "production")
print(config2.get("environment"))  # production (same instance!)
print(config1 is config2)  # True

# SIMPLER SINGLETON: Module-level instance
# In config.py:
# _config_manager = ConfigManager()
# def get_config_manager(): return _config_manager
```

### 🟡 Intermediate Level - Builder and Strategy Patterns

```python
from typing import Dict, Any, List, Callable

# BUILDER PATTERN
# Constructs complex objects step by step

class DeploymentConfig:
    """Complex object to build."""
    
    def __init__(self):
        self.name = None
        self.namespace = "default"
        self.replicas = 1
        self.image = None
        self.ports = []
        self.env_vars = {}
        self.labels = {}

class DeploymentBuilder:
    """Builder: fluent interface for creating DeploymentConfig."""
    
    def __init__(self):
        self._config = DeploymentConfig()
    
    def name(self, name: str) -> 'DeploymentBuilder':
        self._config.name = name
        return self  # Return self for chaining
    
    def namespace(self, namespace: str) -> 'DeploymentBuilder':
        self._config.namespace = namespace
        return self
    
    def replicas(self, count: int) -> 'DeploymentBuilder':
        self._config.replicas = count
        return self
    
    def image(self, image: str) -> 'DeploymentBuilder':
        self._config.image = image
        return self
    
    def port(self, port: int) -> 'DeploymentBuilder':
        self._config.ports.append(port)
        return self
    
    def env(self, key: str, value: str) -> 'DeploymentBuilder':
        self._config.env_vars[key] = value
        return self
    
    def label(self, key: str, value: str) -> 'DeploymentBuilder':
        self._config.labels[key] = value
        return self
    
    def build(self) -> DeploymentConfig:
        """Validate and return the built object."""
        if not self._config.name:
            raise ValueError("name is required")
        if not self._config.image:
            raise ValueError("image is required")
        return self._config

# Usage - fluent interface (method chaining)
config = (
    DeploymentBuilder()
    .name("nginx")
    .namespace("web")
    .replicas(3)
    .image("nginx:1.25")
    .port(80)
    .port(443)
    .env("ENV", "production")
    .label("app", "nginx")
    .build()
)

print(f"Deploying {config.name} with {config.replicas} replicas")

# STRATEGY PATTERN
# Defines family of algorithms, makes them interchangeable

class DeployStrategy:
    """Base strategy interface."""
    
    def deploy(self, config: DeploymentConfig) -> bool:
        raise NotImplementedError

class HelmStrategy(DeployStrategy):
    """Deploy using Helm."""
    
    def deploy(self, config: DeploymentConfig) -> bool:
        print(f"helm install {config.name} --set replicas={config.replicas}")
        return True

class KubectlStrategy(DeployStrategy):
    """Deploy using kubectl."""
    
    def deploy(self, config: DeploymentConfig) -> bool:
        print(f"kubectl apply -f {config.name}.yaml")
        return True

class DockerStrategy(DeployStrategy):
    """Deploy using Docker."""
    
    def deploy(self, config: DeploymentConfig) -> bool:
        print(f"docker run -d {config.image}")
        return True

class Deployer:
    """Context: uses a strategy to deploy."""
    
    def __init__(self, strategy: DeployStrategy):
        self._strategy = strategy
    
    def set_strategy(self, strategy: DeployStrategy):
        """Change strategy at runtime."""
        self._strategy = strategy
    
    def deploy(self, config: DeploymentConfig) -> bool:
        return self._strategy.deploy(config)

# Usage - same interface, different algorithms
deployer = Deployer(HelmStrategy())
deployer.deploy(config)  # Uses Helm

deployer.set_strategy(KubectlStrategy())
deployer.deploy(config)  # Uses kubectl

# STRATEGY WITH FUNCTIONS (simpler for Python)
DeployFn = Callable[[DeploymentConfig], bool]

def helm_deploy(config: DeploymentConfig) -> bool:
    print(f"helm install {config.name}")
    return True

def kubectl_deploy(config: DeploymentConfig) -> bool:
    print(f"kubectl apply {config.name}")
    return True

class FunctionalDeployer:
    def __init__(self, strategy: DeployFn):
        self._strategy = strategy
    
    def deploy(self, config: DeploymentConfig) -> bool:
        return self._strategy(config)

deployer = FunctionalDeployer(helm_deploy)
deployer.deploy(config)
```

### 🔴 Advanced Level - Registry, Decorator, and Observer Patterns

```python
from typing import Dict, Type, Callable, List, Any, Optional
from abc import ABC, abstractmethod
from dataclasses import dataclass
import functools

# REGISTRY PATTERN
# Central registry for components/plugins

class ComponentRegistry:
    """Registry pattern: register and retrieve components by name."""
    
    _components: Dict[str, Type] = {}
    
    @classmethod
    def register(cls, name: str):
        """Decorator to register a component class."""
        def decorator(component_class: Type):
            cls._components[name] = component_class
            return component_class
        return decorator
    
    @classmethod
    def create(cls, name: str, **kwargs) -> Any:
        """Create component by registered name."""
        if name not in cls._components:
            raise ValueError(f"Unknown component: {name}")
        return cls._components[name](**kwargs)
    
    @classmethod
    def list_components(cls) -> List[str]:
        """List all registered components."""
        return list(cls._components.keys())

# Register components using decorator
@ComponentRegistry.register("helm")
class HelmComponent:
    def __init__(self, name: str, chart: str):
        self.name = name
        self.chart = chart
    
    def install(self):
        print(f"helm install {self.name} {self.chart}")

@ComponentRegistry.register("docker")
class DockerComponent:
    def __init__(self, name: str, image: str):
        self.name = name
        self.image = image
    
    def install(self):
        print(f"docker run {self.image}")

# Usage - create by name
nginx = ComponentRegistry.create("helm", name="nginx", chart="bitnami/nginx")
nginx.install()

print(ComponentRegistry.list_components())  # ['helm', 'docker']

# DECORATOR PATTERN (not @decorator, the OOP pattern)
# Wraps objects to add behavior

class Component(ABC):
    @abstractmethod
    def execute(self) -> str:
        ...

class BasicComponent(Component):
    def __init__(self, name: str):
        self.name = name
    
    def execute(self) -> str:
        return f"Executing {self.name}"

class ComponentDecorator(Component):
    """Base decorator: wraps a component."""
    
    def __init__(self, component: Component):
        self._component = component
    
    def execute(self) -> str:
        return self._component.execute()

class LoggingDecorator(ComponentDecorator):
    """Adds logging before and after."""
    
    def execute(self) -> str:
        print(f"[LOG] Starting execution")
        result = self._component.execute()
        print(f"[LOG] Finished: {result}")
        return result

class TimingDecorator(ComponentDecorator):
    """Adds timing measurement."""
    
    def execute(self) -> str:
        import time
        start = time.time()
        result = self._component.execute()
        elapsed = time.time() - start
        print(f"[TIME] Execution took {elapsed:.4f}s")
        return result

class RetryDecorator(ComponentDecorator):
    """Adds retry logic."""
    
    def __init__(self, component: Component, max_retries: int = 3):
        super().__init__(component)
        self.max_retries = max_retries
    
    def execute(self) -> str:
        for attempt in range(self.max_retries):
            try:
                return self._component.execute()
            except Exception as e:
                print(f"[RETRY] Attempt {attempt + 1} failed: {e}")
        raise RuntimeError("All retries failed")

# Stack decorators
component = BasicComponent("nginx")
component = LoggingDecorator(component)
component = TimingDecorator(component)
component = RetryDecorator(component, max_retries=3)

component.execute()
# [LOG] Starting execution
# Executing nginx
# [TIME] Execution took 0.0001s
# [LOG] Finished: Executing nginx

# OBSERVER PATTERN
# Objects subscribe to events from another object

class Event:
    """Base event class."""
    pass

@dataclass
class DeploymentStartedEvent(Event):
    component_name: str

@dataclass
class DeploymentCompletedEvent(Event):
    component_name: str
    success: bool

@dataclass
class DeploymentFailedEvent(Event):
    component_name: str
    error: str

class EventEmitter:
    """Observable: emits events to subscribers."""
    
    def __init__(self):
        self._subscribers: Dict[Type[Event], List[Callable]] = {}
    
    def subscribe(self, event_type: Type[Event], handler: Callable):
        """Subscribe to an event type."""
        if event_type not in self._subscribers:
            self._subscribers[event_type] = []
        self._subscribers[event_type].append(handler)
    
    def unsubscribe(self, event_type: Type[Event], handler: Callable):
        """Unsubscribe from an event type."""
        if event_type in self._subscribers:
            self._subscribers[event_type].remove(handler)
    
    def emit(self, event: Event):
        """Emit event to all subscribers."""
        event_type = type(event)
        for handler in self._subscribers.get(event_type, []):
            handler(event)

class DeploymentManager(EventEmitter):
    """Deployment manager that emits events."""
    
    def deploy(self, name: str) -> bool:
        self.emit(DeploymentStartedEvent(name))
        
        try:
            # Actual deployment logic
            print(f"Deploying {name}...")
            success = True
            
            self.emit(DeploymentCompletedEvent(name, success))
            return success
        except Exception as e:
            self.emit(DeploymentFailedEvent(name, str(e)))
            return False

# Subscribers (observers)
def log_handler(event: Event):
    print(f"[LOG] {event}")

def metrics_handler(event: Event):
    if isinstance(event, DeploymentCompletedEvent):
        print(f"[METRICS] Recording deployment: {event.component_name}")

def alert_handler(event: DeploymentFailedEvent):
    print(f"[ALERT] Deployment failed: {event.component_name} - {event.error}")

# Setup
manager = DeploymentManager()
manager.subscribe(DeploymentStartedEvent, log_handler)
manager.subscribe(DeploymentCompletedEvent, log_handler)
manager.subscribe(DeploymentCompletedEvent, metrics_handler)
manager.subscribe(DeploymentFailedEvent, alert_handler)

# Deploy
manager.deploy("nginx")
# [LOG] DeploymentStartedEvent(component_name='nginx')
# Deploying nginx...
# [LOG] DeploymentCompletedEvent(component_name='nginx', success=True)
# [METRICS] Recording deployment: nginx
```

---

## Enums - Three Level Examples

### 🟢 Beginner Level - Basic Enums

```python
from enum import Enum

# WHAT IS AN ENUM?
# A set of named constants - better than magic strings!

# Without enum (bad):
# status = "pending"  # Could be typo: "pening"
# if status == "pending":
#     ...

# With enum (good):
class Status(Enum):
    PENDING = "pending"
    RUNNING = "running"
    COMPLETED = "completed"
    FAILED = "failed"

# Using enum
status = Status.PENDING

print(status)         # Status.PENDING
print(status.name)    # PENDING
print(status.value)   # pending

# Comparison
if status == Status.PENDING:
    print("Job is pending")

# Iteration
for s in Status:
    print(f"{s.name}: {s.value}")
# PENDING: pending
# RUNNING: running
# COMPLETED: completed
# FAILED: failed

# Get enum from value
status = Status("pending")
print(status)  # Status.PENDING

# Get enum from name
status = Status["PENDING"]
print(status)  # Status.PENDING

# PRACTICAL EXAMPLE
class Environment(Enum):
    DEVELOPMENT = "dev"
    STAGING = "staging"
    PRODUCTION = "prod"

class Region(Enum):
    US_EAST_1 = "us-east-1"
    US_WEST_2 = "us-west-2"
    EU_WEST_1 = "eu-west-1"

def deploy(component: str, env: Environment, region: Region):
    """Type-safe deployment."""
    print(f"Deploying {component} to {env.value} in {region.value}")

deploy("nginx", Environment.PRODUCTION, Region.US_EAST_1)
# Deploying nginx to prod in us-east-1
```

### 🟡 Intermediate Level - Enum Features

```python
from enum import Enum, auto, unique, IntEnum, Flag

# AUTO VALUES
class Color(Enum):
    RED = auto()     # 1
    GREEN = auto()   # 2
    BLUE = auto()    # 3

print(Color.RED.value)  # 1

# UNIQUE DECORATOR (no duplicate values)
@unique
class Priority(Enum):
    LOW = 1
    MEDIUM = 2
    HIGH = 3
    # CRITICAL = 3  # Would raise ValueError with @unique

# INT ENUM (can be used as int)
class HTTPStatus(IntEnum):
    OK = 200
    NOT_FOUND = 404
    INTERNAL_ERROR = 500

# Can compare with int directly
status = HTTPStatus.OK
if status == 200:
    print("Success!")

# Can use in arithmetic
print(HTTPStatus.NOT_FOUND + 1)  # 405

# FLAG ENUM (combinable with |)
class Permission(Flag):
    NONE = 0
    READ = auto()
    WRITE = auto()
    EXECUTE = auto()
    
    # Combinations
    READ_WRITE = READ | WRITE
    ALL = READ | WRITE | EXECUTE

# Combine permissions
user_perms = Permission.READ | Permission.WRITE
print(user_perms)  # Permission.READ_WRITE

# Check if permission is set
if Permission.READ in user_perms:
    print("Has read permission")

# ENUM WITH METHODS
class ClusterSize(Enum):
    SMALL = ("small", 1, 2)
    MEDIUM = ("medium", 3, 4)
    LARGE = ("large", 5, 8)
    
    def __init__(self, label: str, min_nodes: int, max_nodes: int):
        self.label = label
        self.min_nodes = min_nodes
        self.max_nodes = max_nodes
    
    def get_recommended_nodes(self) -> int:
        return (self.min_nodes + self.max_nodes) // 2
    
    @classmethod
    def from_node_count(cls, count: int) -> 'ClusterSize':
        """Get appropriate size for node count."""
        for size in cls:
            if size.min_nodes <= count <= size.max_nodes:
                return size
        return cls.LARGE

# Usage
size = ClusterSize.MEDIUM
print(size.label)                     # medium
print(size.min_nodes)                 # 3
print(size.get_recommended_nodes())   # 3

# Find size for node count
size = ClusterSize.from_node_count(4)
print(size)  # ClusterSize.MEDIUM
```

### 🔴 Advanced Level - Production Enum Patterns

```python
from enum import Enum, auto
from typing import Dict, Any, Optional, Type, TypeVar
from dataclasses import dataclass

E = TypeVar('E', bound=Enum)

# ENUM WITH METADATA
class ComponentStatus(Enum):
    """Component status with associated metadata."""
    
    PENDING = ("pending", False, "Component is waiting to start")
    STARTING = ("starting", False, "Component is starting up")
    RUNNING = ("running", True, "Component is healthy and running")
    DEGRADED = ("degraded", True, "Component is running but degraded")
    STOPPING = ("stopping", False, "Component is shutting down")
    STOPPED = ("stopped", False, "Component has stopped")
    FAILED = ("failed", False, "Component has failed")
    
    def __init__(self, value: str, is_operational: bool, description: str):
        self._value_ = value
        self.is_operational = is_operational
        self.description = description
    
    @property
    def is_terminal(self) -> bool:
        """Check if this is a terminal state."""
        return self in (self.STOPPED, self.FAILED)
    
    @property
    def is_healthy(self) -> bool:
        """Check if component is healthy."""
        return self == self.RUNNING
    
    def can_transition_to(self, new_status: 'ComponentStatus') -> bool:
        """Check if transition to new status is valid."""
        valid_transitions = {
            self.PENDING: {self.STARTING, self.FAILED},
            self.STARTING: {self.RUNNING, self.FAILED},
            self.RUNNING: {self.DEGRADED, self.STOPPING, self.FAILED},
            self.DEGRADED: {self.RUNNING, self.STOPPING, self.FAILED},
            self.STOPPING: {self.STOPPED, self.FAILED},
            self.STOPPED: {self.STARTING},
            self.FAILED: {self.STARTING},
        }
        return new_status in valid_transitions.get(self, set())

# Usage
status = ComponentStatus.RUNNING
print(status.is_operational)  # True
print(status.description)     # Component is healthy and running
print(status.can_transition_to(ComponentStatus.STOPPING))  # True
print(status.can_transition_to(ComponentStatus.PENDING))   # False

# ENUM SERIALIZATION
class SerializableEnum(Enum):
    """Enum that can be serialized to/from JSON."""
    
    def to_dict(self) -> Dict[str, Any]:
        return {"name": self.name, "value": self.value}
    
    @classmethod
    def from_value(cls: Type[E], value: Any) -> E:
        for member in cls:
            if member.value == value:
                return member
        raise ValueError(f"No {cls.__name__} with value {value}")
    
    @classmethod
    def from_name(cls: Type[E], name: str) -> E:
        try:
            return cls[name]
        except KeyError:
            raise ValueError(f"No {cls.__name__} with name {name}")

class Environment(SerializableEnum):
    DEVELOPMENT = "dev"
    STAGING = "staging"
    PRODUCTION = "prod"

# Serialization
env = Environment.PRODUCTION
json_data = env.to_dict()
print(json_data)  # {'name': 'PRODUCTION', 'value': 'prod'}

# Deserialization
env = Environment.from_value("prod")
env = Environment.from_name("PRODUCTION")

# ENUM REGISTRY PATTERN
class ActionType(Enum):
    """Actions with registered handlers."""
    
    INSTALL = "install"
    UPGRADE = "upgrade"
    UNINSTALL = "uninstall"
    ROLLBACK = "rollback"
    
    _handlers: Dict['ActionType', Any] = {}
    
    @classmethod
    def register_handler(cls, action: 'ActionType'):
        """Decorator to register handler for action."""
        def decorator(func):
            cls._handlers[action] = func
            return func
        return decorator
    
    def execute(self, **kwargs) -> Any:
        """Execute the registered handler."""
        handler = self._handlers.get(self)
        if handler is None:
            raise NotImplementedError(f"No handler for {self.name}")
        return handler(**kwargs)

@ActionType.register_handler(ActionType.INSTALL)
def install_handler(name: str, version: str):
    print(f"Installing {name} v{version}")
    return True

@ActionType.register_handler(ActionType.UPGRADE)
def upgrade_handler(name: str, version: str):
    print(f"Upgrading {name} to v{version}")
    return True

# Usage
ActionType.INSTALL.execute(name="nginx", version="1.25.0")
# Installing nginx v1.25.0

# STRING ENUM FOR CONFIG VALUES
from enum import StrEnum  # Python 3.11+

class LogLevel(StrEnum):
    DEBUG = "debug"
    INFO = "info"
    WARNING = "warning"
    ERROR = "error"

# Can use directly as string
level = LogLevel.INFO
config = {"log_level": level}  # Works! "info"
print(f"Level: {level}")       # Level: info

# ENUM FACTORY
def create_enum_from_config(name: str, values: Dict[str, Any]) -> Type[Enum]:
    """Dynamically create enum from configuration."""
    return Enum(name, values)

# From config file
config_values = {
    "SMALL": "small",
    "MEDIUM": "medium",
    "LARGE": "large",
}

ClusterSize = create_enum_from_config("ClusterSize", config_values)
print(ClusterSize.SMALL.value)  # small
```

---

# 🏁 Phase 3 Complete Examples Summary

You now have three levels of examples for every Phase 3 topic:

| Topic | Beginner | Intermediate | Advanced |
|-------|----------|--------------|----------|
| Classes | Basic definition, __init__ | Properties, dunder methods | Dataclasses, generics |
| Class Methods | Instance methods | @classmethod, @staticmethod | Factories, protocols |
| Properties | Basic @property | Getters/setters | Lazy loading, validators |
| Inheritance | Basic parent/child | super(), MRO | ABC, protocols, templates |
| Polymorphism | Method override | Duck typing | Protocols, type checking |
| Factory Pattern | Simple factory | Factory methods | Registry, plugins |
| Builder Pattern | - | Method chaining | Validation, directors |
| Strategy Pattern | - | Interface, switching | Functional strategies |
| Singleton | Basic __new__ | Module-level | Lazy, thread-safe |
| Observer | - | Event emitter | Typed events, async |
| Decorator (OOP) | - | Wrapping | Stackable decorators |
| Enums | Basic Enum | IntEnum, Flag, methods | Serialization, registry |

**Next:** Continue to [Phase 4 - Cloud & DevOps](./phase-4-cloud-devops.md) for AWS, Kubernetes, and infrastructure!
