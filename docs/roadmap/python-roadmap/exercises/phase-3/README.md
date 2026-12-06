# Phase 3 Exercises: OOP & Design Patterns

[⬅️ Back to Phase 3](../../phase-3-oop-patterns.md) | [📚 Main Roadmap](../../README.md)

Complete these exercises after studying each week's topics. Each exercise has a collapsible solution - try to solve it yourself first!

---

## Week 1 Exercises: Classes and Objects

### Exercise 3.1: Basic Class Creation {#exercise-31-basic-class-creation}

**Objective**: Create a well-structured class with instance and class attributes.

```python
# TODO: Create a Component class

class Component:
    """
    Represents a platform component.
    
    Class Attributes:
        - default_namespace: "default"
        - supported_types: ["helm", "manifest", "terraform"]
    
    Instance Attributes:
        - name: str (required)
        - version: str (required)
        - namespace: str (optional, use default_namespace)
        - component_type: str (must be in supported_types)
        - enabled: bool (default True)
    
    Methods:
        - get_full_name() -> str: Returns "namespace/name"
        - __str__() -> str: Human-readable representation
        - __repr__() -> str: Developer representation
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
class Component:
    """Represents a platform component."""
    
    # Class attributes - shared by all instances
    default_namespace = "default"
    supported_types = ["helm", "manifest", "terraform"]
    
    def __init__(
        self,
        name: str,
        version: str,
        namespace: str = None,
        component_type: str = "helm",
        enabled: bool = True
    ):
        """
        Initialize a Component.
        
        Args:
            name: Component name (required)
            version: Component version (required)
            namespace: Kubernetes namespace (default: class default)
            component_type: Type of component (must be in supported_types)
            enabled: Whether component is enabled (default: True)
        
        Raises:
            ValueError: If component_type is not supported
        """
        if component_type not in self.supported_types:
            raise ValueError(
                f"Invalid component_type: {component_type}. "
                f"Must be one of: {self.supported_types}"
            )
        
        # Instance attributes
        self.name = name
        self.version = version
        self.namespace = namespace or self.default_namespace
        self.component_type = component_type
        self.enabled = enabled
    
    def get_full_name(self) -> str:
        """Return the fully qualified name: namespace/name."""
        return f"{self.namespace}/{self.name}"
    
    def __str__(self) -> str:
        """Human-readable string representation."""
        status = "enabled" if self.enabled else "disabled"
        return f"{self.name} v{self.version} ({status})"
    
    def __repr__(self) -> str:
        """Developer-friendly representation."""
        return (
            f"Component(name={self.name!r}, version={self.version!r}, "
            f"namespace={self.namespace!r}, component_type={self.component_type!r}, "
            f"enabled={self.enabled})"
        )


# Test
if __name__ == "__main__":
    # Basic creation
    nginx = Component("nginx", "1.25.0")
    print(nginx)  # nginx v1.25.0 (enabled)
    print(repr(nginx))  # Full repr
    print(nginx.get_full_name())  # default/nginx
    
    # Custom namespace
    istio = Component(
        "istio", "1.20.0",
        namespace="istio-system",
        component_type="helm"
    )
    print(istio.get_full_name())  # istio-system/istio
    
    # Disabled component
    old_service = Component("legacy", "0.1.0", enabled=False)
    print(old_service)  # legacy v0.1.0 (disabled)
    
    # Invalid type raises error
    try:
        bad = Component("bad", "1.0", component_type="invalid")
    except ValueError as e:
        print(f"Error: {e}")
```

**Key Points**:
- Class attributes (`default_namespace`, `supported_types`) are shared by all instances
- Instance attributes are set in `__init__` and are unique per instance
- Use `self.default_namespace` to access class attributes (allows subclass override)
- Validate inputs in `__init__` and raise descriptive errors
- `__str__` for users, `__repr__` for developers

</details>

---

### Exercise 3.2: Class and Static Methods {#exercise-32-class-and-static-methods}

**Objective**: Implement class methods for alternative constructors and static methods for utilities.

```python
class KubernetesResource:
    """
    Base class for Kubernetes resources.
    
    Instance Attributes:
        - name: str
        - namespace: str
        - labels: dict
    
    Class Methods:
        - from_dict(data: dict) -> KubernetesResource
            Create instance from Kubernetes manifest dict
        - from_yaml(yaml_string: str) -> KubernetesResource
            Create instance from YAML string
    
    Static Methods:
        - validate_name(name: str) -> bool
            Check if name is valid K8s name
        - generate_uid() -> str
            Generate a random UID
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import re
import uuid
from ruamel.yaml import YAML
from io import StringIO


class KubernetesResource:
    """Base class for Kubernetes resources."""
    
    def __init__(self, name: str, namespace: str = "default", labels: dict = None):
        """
        Initialize a Kubernetes resource.
        
        Args:
            name: Resource name (must be valid K8s name)
            namespace: Kubernetes namespace
            labels: Resource labels dict
        """
        if not self.validate_name(name):
            raise ValueError(f"Invalid Kubernetes name: {name}")
        
        self.name = name
        self.namespace = namespace
        self.labels = labels or {}
    
    @classmethod
    def from_dict(cls, data: dict) -> 'KubernetesResource':
        """
        Create instance from Kubernetes manifest dict.
        
        Args:
            data: Kubernetes manifest as dict
        
        Returns:
            KubernetesResource instance
        """
        metadata = data.get('metadata', {})
        return cls(
            name=metadata.get('name'),
            namespace=metadata.get('namespace', 'default'),
            labels=metadata.get('labels', {})
        )
    
    @classmethod
    def from_yaml(cls, yaml_string: str) -> 'KubernetesResource':
        """
        Create instance from YAML string.
        
        Args:
            yaml_string: YAML formatted Kubernetes manifest
        
        Returns:
            KubernetesResource instance
        """
        yaml = YAML()
        data = yaml.load(StringIO(yaml_string))
        return cls.from_dict(data)
    
    @staticmethod
    def validate_name(name: str) -> bool:
        """
        Check if name is a valid Kubernetes resource name.
        
        Rules:
        - Lowercase letters, numbers, hyphens only
        - Must start with a letter
        - Must end with alphanumeric
        - Max 63 characters
        
        Args:
            name: Name to validate
        
        Returns:
            True if valid, False otherwise
        """
        if not name or len(name) > 63:
            return False
        
        # Pattern: starts with letter, then letters/numbers/hyphens,
        # ends with letter or number (or just single letter)
        pattern = r'^[a-z]([a-z0-9-]*[a-z0-9])?$'
        return bool(re.match(pattern, name))
    
    @staticmethod
    def generate_uid() -> str:
        """
        Generate a random UID for Kubernetes resource.
        
        Returns:
            UUID string
        """
        return str(uuid.uuid4())
    
    def __repr__(self) -> str:
        return f"{self.__class__.__name__}(name={self.name!r}, namespace={self.namespace!r})"


# Test
if __name__ == "__main__":
    # Regular instantiation
    res1 = KubernetesResource("my-app", "production", {"app": "myapp"})
    print(res1)
    
    # From dict (like from API response)
    manifest = {
        "apiVersion": "v1",
        "kind": "Pod",
        "metadata": {
            "name": "nginx-pod",
            "namespace": "web",
            "labels": {"app": "nginx", "tier": "frontend"}
        }
    }
    res2 = KubernetesResource.from_dict(manifest)
    print(res2)
    print(f"Labels: {res2.labels}")
    
    # From YAML string
    yaml_str = """
apiVersion: v1
kind: Service
metadata:
  name: api-service
  namespace: backend
  labels:
    app: api
"""
    res3 = KubernetesResource.from_yaml(yaml_str)
    print(res3)
    
    # Static methods
    print(f"\nValidation tests:")
    print(f"  'my-app': {KubernetesResource.validate_name('my-app')}")  # True
    print(f"  'My_App': {KubernetesResource.validate_name('My_App')}")  # False
    print(f"  '123abc': {KubernetesResource.validate_name('123abc')}")  # False
    print(f"  'a-b-c-': {KubernetesResource.validate_name('a-b-c-')}")  # False
    
    print(f"\nGenerated UID: {KubernetesResource.generate_uid()}")
```

**Key Points**:
- `@classmethod` receives `cls` and can create instances of the class
- Use `cls(...)` instead of `ClassName(...)` for proper subclass support
- `@staticmethod` doesn't receive `self` or `cls` - just a function in class namespace
- Alternative constructors (`from_dict`, `from_yaml`) are classic `@classmethod` use cases
- Static methods are utility functions logically grouped with the class

</details>

---

### Exercise 3.3: Dunder Methods {#exercise-33-dunder-methods}

**Objective**: Implement special methods for comparison, hashing, and string representation.

```python
class Version:
    """
    Semantic version class with comparison support.
    
    Attributes:
        - major: int
        - minor: int
        - patch: int
    
    Dunder Methods:
        - __init__(version_string: str): Parse "1.2.3" format
        - __str__(): Return "1.2.3"
        - __repr__(): Return "Version('1.2.3')"
        - __eq__(other): Compare versions for equality
        - __lt__(other): Compare versions (less than)
        - __hash__(): Make hashable (can use in sets/dicts)
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from functools import total_ordering


@total_ordering  # Generates __le__, __gt__, __ge__ from __eq__ and __lt__
class Version:
    """
    Semantic version with full comparison support.
    
    Supports versions in format: MAJOR.MINOR.PATCH
    """
    
    def __init__(self, version_string: str):
        """
        Parse version string.
        
        Args:
            version_string: Version in "X.Y.Z" format
        
        Raises:
            ValueError: If format is invalid
        """
        try:
            parts = version_string.split('.')
            if len(parts) != 3:
                raise ValueError("Must have exactly 3 parts")
            
            self.major = int(parts[0])
            self.minor = int(parts[1])
            self.patch = int(parts[2])
            
            if any(p < 0 for p in [self.major, self.minor, self.patch]):
                raise ValueError("Version parts must be non-negative")
                
        except (ValueError, IndexError) as e:
            raise ValueError(
                f"Invalid version format: {version_string!r}. "
                f"Expected 'X.Y.Z' format. {e}"
            )
    
    @property
    def tuple(self) -> tuple:
        """Return version as tuple for easy comparison."""
        return (self.major, self.minor, self.patch)
    
    def __str__(self) -> str:
        """Human-readable string: 1.2.3"""
        return f"{self.major}.{self.minor}.{self.patch}"
    
    def __repr__(self) -> str:
        """Developer representation: Version('1.2.3')"""
        return f"Version('{self}')"
    
    def __eq__(self, other) -> bool:
        """Check equality with another Version."""
        if not isinstance(other, Version):
            return NotImplemented
        return self.tuple == other.tuple
    
    def __lt__(self, other) -> bool:
        """Check if this version is less than other."""
        if not isinstance(other, Version):
            return NotImplemented
        return self.tuple < other.tuple
    
    def __hash__(self) -> int:
        """Make Version hashable (can use in sets and dict keys)."""
        return hash(self.tuple)
    
    def is_compatible_with(self, other: 'Version') -> bool:
        """
        Check if versions are compatible (same major version).
        
        Semantic versioning: same major = API compatible
        """
        return self.major == other.major
    
    def bump_patch(self) -> 'Version':
        """Return new Version with incremented patch."""
        return Version(f"{self.major}.{self.minor}.{self.patch + 1}")
    
    def bump_minor(self) -> 'Version':
        """Return new Version with incremented minor, patch reset."""
        return Version(f"{self.major}.{self.minor + 1}.0")
    
    def bump_major(self) -> 'Version':
        """Return new Version with incremented major, others reset."""
        return Version(f"{self.major + 1}.0.0")


# Test
if __name__ == "__main__":
    v1 = Version("1.20.0")
    v2 = Version("1.20.1")
    v3 = Version("1.20.0")
    v4 = Version("2.0.0")
    
    # String representations
    print(f"str: {v1}")      # 1.20.0
    print(f"repr: {repr(v1)}")  # Version('1.20.0')
    
    # Comparisons
    print(f"\n{v1} == {v3}: {v1 == v3}")  # True
    print(f"{v1} < {v2}: {v1 < v2}")      # True
    print(f"{v2} > {v1}: {v2 > v1}")      # True
    print(f"{v1} <= {v3}: {v1 <= v3}")    # True
    
    # Sorting
    versions = [v2, v4, v1, v3]
    sorted_versions = sorted(versions)
    print(f"\nSorted: {sorted_versions}")
    
    # Hashable - can use in sets
    unique_versions = {v1, v2, v3}  # v1 and v3 are equal
    print(f"Unique set: {unique_versions}")  # 2 items
    
    # Can use as dict keys
    version_info = {
        Version("1.20.0"): "stable",
        Version("2.0.0"): "beta"
    }
    print(f"\n1.20.0 is: {version_info[v1]}")
    
    # Compatibility check
    print(f"\n{v1} compatible with {v2}: {v1.is_compatible_with(v2)}")  # True
    print(f"{v1} compatible with {v4}: {v1.is_compatible_with(v4)}")  # False
    
    # Bumping
    print(f"\n{v1} bump patch: {v1.bump_patch()}")  # 1.20.1
    print(f"{v1} bump minor: {v1.bump_minor()}")   # 1.21.0
    print(f"{v1} bump major: {v1.bump_major()}")   # 2.0.0
```

**Key Points**:
- `@total_ordering` decorator auto-generates `<=`, `>`, `>=` from `==` and `<`
- Return `NotImplemented` (not `False`) when comparing with incompatible types
- Implement `__hash__` if you implement `__eq__` and want objects in sets/dicts
- Hash must be consistent: equal objects must have equal hashes
- Use tuple comparison for multi-field comparisons

</details>

---

## Week 2 Exercises: Properties and Encapsulation

### Exercise 3.4: Properties {#exercise-34-properties}

**Objective**: Use `@property` for controlled attribute access with validation.

```python
class ClusterConfig:
    """
    Configuration for a Kubernetes cluster.
    
    Properties:
        - name: read-only after creation
        - node_count: int >= 1 (validate in setter)
        - region: validate against allowed regions
        - is_production: computed property (True if name ends with "-prod")
        - capacity: computed property (node_count * 4 cores)
    """
    
    ALLOWED_REGIONS = ["eu-central-1", "eu-west-1", "us-east-1", "us-west-2"]
    
    def __init__(self, name: str, node_count: int, region: str):
        pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
class ClusterConfig:
    """Configuration for a Kubernetes cluster with validated properties."""
    
    ALLOWED_REGIONS = ["eu-central-1", "eu-west-1", "us-east-1", "us-west-2"]
    CORES_PER_NODE = 4
    
    def __init__(self, name: str, node_count: int, region: str):
        """
        Initialize cluster configuration.
        
        Args:
            name: Cluster name (immutable after creation)
            node_count: Number of worker nodes (must be >= 1)
            region: AWS region (must be in ALLOWED_REGIONS)
        """
        self._name = name  # Private - read-only via property
        self.node_count = node_count  # Uses setter for validation
        self.region = region  # Uses setter for validation
    
    @property
    def name(self) -> str:
        """Cluster name (read-only)."""
        return self._name
    
    # No setter for name - makes it read-only
    
    @property
    def node_count(self) -> int:
        """Number of worker nodes."""
        return self._node_count
    
    @node_count.setter
    def node_count(self, value: int):
        """Set node count with validation."""
        if not isinstance(value, int) or value < 1:
            raise ValueError(f"node_count must be an integer >= 1, got: {value}")
        self._node_count = value
    
    @property
    def region(self) -> str:
        """AWS region."""
        return self._region
    
    @region.setter
    def region(self, value: str):
        """Set region with validation."""
        if value not in self.ALLOWED_REGIONS:
            raise ValueError(
                f"Invalid region: {value}. "
                f"Must be one of: {self.ALLOWED_REGIONS}"
            )
        self._region = value
    
    @property
    def is_production(self) -> bool:
        """Check if this is a production cluster (computed)."""
        return self._name.endswith("-prod")
    
    @property
    def capacity(self) -> int:
        """Total CPU capacity in cores (computed)."""
        return self._node_count * self.CORES_PER_NODE
    
    @property
    def summary(self) -> str:
        """Human-readable summary (computed)."""
        env_type = "PRODUCTION" if self.is_production else "non-production"
        return (
            f"Cluster: {self.name}\n"
            f"  Region: {self.region}\n"
            f"  Nodes: {self.node_count}\n"
            f"  Capacity: {self.capacity} cores\n"
            f"  Type: {env_type}"
        )
    
    def __repr__(self) -> str:
        return (
            f"ClusterConfig(name={self.name!r}, "
            f"node_count={self.node_count}, region={self.region!r})"
        )


# Test
if __name__ == "__main__":
    # Valid cluster
    cluster = ClusterConfig("app-cluster-prod", 5, "eu-central-1")
    print(cluster.summary)
    print()
    
    # Read-only name
    print(f"Name: {cluster.name}")
    try:
        cluster.name = "new-name"  # Should raise AttributeError
    except AttributeError as e:
        print(f"Cannot change name: {e}")
    
    # Validated node_count
    print(f"\nChanging node_count to 10...")
    cluster.node_count = 10
    print(f"New capacity: {cluster.capacity} cores")
    
    try:
        cluster.node_count = 0  # Should raise ValueError
    except ValueError as e:
        print(f"Validation error: {e}")
    
    # Validated region
    try:
        cluster.region = "invalid-region"
    except ValueError as e:
        print(f"Validation error: {e}")
    
    # Computed property
    print(f"\nIs production: {cluster.is_production}")
    
    dev_cluster = ClusterConfig("test-cluster", 2, "us-west-2")
    print(f"Dev is production: {dev_cluster.is_production}")
```

**Key Points**:
- Use `_name` for private storage, expose via `@property`
- Omit setter to make property read-only
- Validate in setter, raise `ValueError` with helpful message
- Computed properties calculate on each access (no storage)
- Properties look like attributes but can have logic

</details>

---

### Exercise 3.5: Lazy Loading {#exercise-35-lazy-loading}

**Objective**: Implement the lazy initialization pattern for expensive resources.

```python
class ServiceClient:
    """
    Client that lazily initializes connections.
    
    Properties (lazy loaded):
        - kubernetes: Kubernetes client
        - helm: Helm client  
        - aws: AWS session
    
    Each client should only be created when first accessed.
    """
    
    def __init__(self, config: dict):
        self.config = config
        # Private cache attributes
        pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import logging
from typing import Optional, Any


class ServiceClient:
    """
    Client that lazily initializes connections.
    
    Connections are only created when first accessed, then cached.
    This saves resources if some clients are never used.
    """
    
    def __init__(self, config: dict):
        """
        Initialize with configuration but don't create clients yet.
        
        Args:
            config: Configuration dict with region, namespace, etc.
        """
        self.config = config
        self.logger = logging.getLogger(self.__class__.__name__)
        
        # Private cache - None means not yet initialized
        self._kubernetes: Optional[Any] = None
        self._helm: Optional[Any] = None
        self._aws: Optional[Any] = None
    
    @property
    def kubernetes(self) -> Any:
        """
        Kubernetes client - created on first access.
        
        Returns:
            Kubernetes API client (mocked for demo)
        """
        if self._kubernetes is None:
            self.logger.info("Initializing Kubernetes client...")
            # In real code: 
            # from kubernetes import client, config as k8s_config
            # k8s_config.load_kube_config()
            # self._kubernetes = client.CoreV1Api()
            
            # Mock for demo
            self._kubernetes = MockKubernetesClient(
                namespace=self.config.get('namespace', 'default')
            )
            self.logger.info("Kubernetes client ready")
        return self._kubernetes
    
    @property
    def helm(self) -> Any:
        """
        Helm client - created on first access.
        
        Returns:
            Helm API client (mocked for demo)
        """
        if self._helm is None:
            self.logger.info("Initializing Helm client...")
            # In real code: HelmApi(namespace=...)
            self._helm = MockHelmClient(
                namespace=self.config.get('namespace', 'default')
            )
            self.logger.info("Helm client ready")
        return self._helm
    
    @property
    def aws(self) -> Any:
        """
        AWS session - created on first access.
        
        Returns:
            boto3 Session (mocked for demo)
        """
        if self._aws is None:
            self.logger.info("Initializing AWS session...")
            # In real code:
            # import boto3
            # self._aws = boto3.Session(region_name=...)
            self._aws = MockAWSSession(
                region=self.config.get('region', 'eu-central-1')
            )
            self.logger.info("AWS session ready")
        return self._aws
    
    def reset_clients(self):
        """Reset all cached clients (useful for testing)."""
        self._kubernetes = None
        self._helm = None
        self._aws = None
        self.logger.info("All clients reset")


# Mock classes for demonstration
class MockKubernetesClient:
    def __init__(self, namespace: str):
        self.namespace = namespace
    
    def list_pods(self):
        return [f"pod-1-{self.namespace}", f"pod-2-{self.namespace}"]


class MockHelmClient:
    def __init__(self, namespace: str):
        self.namespace = namespace
    
    def list_releases(self):
        return ["nginx", "prometheus"]


class MockAWSSession:
    def __init__(self, region: str):
        self.region = region
    
    def client(self, service: str):
        return f"{service}-client-{self.region}"


# Test
if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format='%(message)s')
    
    config = {
        "namespace": "production",
        "region": "eu-west-1"
    }
    
    print("Creating ServiceClient...")
    client = ServiceClient(config)
    print("ServiceClient created - NO clients initialized yet!\n")
    
    # First access to kubernetes
    print("Accessing kubernetes...")
    k8s = client.kubernetes  # Logs: Initializing Kubernetes client...
    pods = k8s.list_pods()
    print(f"Pods: {pods}\n")
    
    # Second access - uses cache
    print("Accessing kubernetes again...")
    k8s2 = client.kubernetes  # No log - uses cached client
    print(f"Same instance: {k8s is k8s2}\n")  # True
    
    # We never accessed helm or aws
    print("Note: Helm and AWS clients were never created!")
    print(f"  _helm is None: {client._helm is None}")
    print(f"  _aws is None: {client._aws is None}")
    
    # Now access helm
    print("\nAccessing helm...")
    releases = client.helm.list_releases()
    print(f"Releases: {releases}")
```

**Key Points**:
- Private cache attributes (`_kubernetes = None`) store the lazy value
- Property checks if `None`, creates if needed, returns cached value
- Subsequent accesses return the cached instance
- Resources not accessed are never created (saves memory/connections)
- Provide a `reset` method for testing

</details>

---

## Week 3 Exercises: Inheritance and Polymorphism

### Exercise 3.6: Inheritance Hierarchy {#exercise-36-inheritance-hierarchy}

**Objective**: Create a class hierarchy with shared behavior and specialization.

```python
class BaseDeployer:
    """
    Base class for all deployers.
    
    Methods:
        - pre_deploy(): Hook before deployment
        - deploy(): Abstract - must be implemented
        - post_deploy(): Hook after deployment
        - run(): Template method - orchestrates the deployment
    """
    pass


class HelmDeployer(BaseDeployer):
    """Helm-based deployer."""
    pass


class ManifestDeployer(BaseDeployer):
    """Kubectl-based deployer."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import logging
from abc import ABC, abstractmethod
from typing import Optional


class BaseDeployer(ABC):
    """
    Base class for all deployers.
    
    Uses Template Method pattern: run() defines the algorithm,
    subclasses implement specific steps.
    """
    
    def __init__(self, name: str, namespace: str = "default"):
        """
        Initialize deployer.
        
        Args:
            name: Deployment name
            namespace: Target namespace
        """
        self.name = name
        self.namespace = namespace
        self.logger = logging.getLogger(f"{self.__class__.__name__}.{name}")
        self._deployed = False
    
    def pre_deploy(self) -> bool:
        """
        Hook called before deployment.
        
        Override in subclass for pre-deployment checks.
        Default: logs and returns True.
        """
        self.logger.info(f"Pre-deploy checks for {self.name}")
        return True
    
    @abstractmethod
    def deploy(self) -> bool:
        """
        Perform the actual deployment.
        
        Must be implemented by subclasses.
        """
        ...
    
    def post_deploy(self) -> bool:
        """
        Hook called after successful deployment.
        
        Override in subclass for post-deployment tasks.
        Default: logs and returns True.
        """
        self.logger.info(f"Post-deploy tasks for {self.name}")
        return True
    
    def run(self) -> bool:
        """
        Template method: orchestrates the deployment.
        
        Calls pre_deploy, deploy, post_deploy in order.
        Stops on first failure.
        """
        self.logger.info(f"=== Starting deployment: {self.name} ===")
        
        if not self.pre_deploy():
            self.logger.error("Pre-deploy failed")
            return False
        
        if not self.deploy():
            self.logger.error("Deploy failed")
            return False
        
        if not self.post_deploy():
            self.logger.error("Post-deploy failed")
            return False
        
        self._deployed = True
        self.logger.info(f"=== Deployment complete: {self.name} ===\n")
        return True


class HelmDeployer(BaseDeployer):
    """Helm-based deployer."""
    
    def __init__(
        self,
        name: str,
        namespace: str,
        chart: str,
        values: dict = None
    ):
        """
        Initialize Helm deployer.
        
        Args:
            name: Release name
            namespace: Target namespace
            chart: Helm chart reference (e.g., "bitnami/nginx")
            values: Override values dict
        """
        super().__init__(name, namespace)
        self.chart = chart
        self.values = values or {}
    
    def pre_deploy(self) -> bool:
        """Check chart exists and namespace is ready."""
        self.logger.info(f"Checking chart: {self.chart}")
        # In real code: helm search repo, check namespace
        return super().pre_deploy()
    
    def deploy(self) -> bool:
        """Install/upgrade Helm release."""
        self.logger.info(
            f"helm upgrade --install {self.name} {self.chart} "
            f"-n {self.namespace}"
        )
        # In real code: subprocess.run(['helm', 'upgrade', ...])
        return True
    
    def post_deploy(self) -> bool:
        """Verify release is healthy."""
        self.logger.info(f"helm status {self.name} -n {self.namespace}")
        return super().post_deploy()


class ManifestDeployer(BaseDeployer):
    """Kubectl-based deployer for raw manifests."""
    
    def __init__(
        self,
        name: str,
        namespace: str,
        manifests: list
    ):
        """
        Initialize manifest deployer.
        
        Args:
            name: Deployment name
            namespace: Target namespace
            manifests: List of manifest file paths
        """
        super().__init__(name, namespace)
        self.manifests = manifests
    
    def deploy(self) -> bool:
        """Apply manifests with kubectl."""
        for manifest in self.manifests:
            self.logger.info(f"kubectl apply -f {manifest} -n {self.namespace}")
        return True


class TerraformDeployer(BaseDeployer):
    """Terraform-based deployer for infrastructure."""
    
    def __init__(
        self,
        name: str,
        namespace: str,  # Not really used for TF, but keeps interface consistent
        module_path: str,
        variables: dict = None
    ):
        """
        Initialize Terraform deployer.
        
        Args:
            name: Deployment name
            namespace: Unused (for interface consistency)
            module_path: Path to Terraform module
            variables: Terraform variables
        """
        super().__init__(name, namespace)
        self.module_path = module_path
        self.variables = variables or {}
    
    def pre_deploy(self) -> bool:
        """Initialize and validate Terraform."""
        self.logger.info(f"terraform init {self.module_path}")
        self.logger.info(f"terraform validate")
        return super().pre_deploy()
    
    def deploy(self) -> bool:
        """Apply Terraform plan."""
        self.logger.info(f"terraform plan -out=tfplan")
        self.logger.info(f"terraform apply tfplan")
        return True
    
    def post_deploy(self) -> bool:
        """Show Terraform outputs."""
        self.logger.info(f"terraform output")
        return super().post_deploy()


# Test polymorphism
if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format='%(name)s: %(message)s')
    
    # Create different deployers
    deployers = [
        HelmDeployer("nginx", "web", chart="bitnami/nginx", values={"replicas": 2}),
        ManifestDeployer("config", "default", manifests=["configmap.yaml", "secret.yaml"]),
        TerraformDeployer("vpc", "infra", module_path="./modules/vpc"),
    ]
    
    # Polymorphism: same interface, different implementations
    print("Deploying all components...\n")
    for deployer in deployers:
        success = deployer.run()
        print(f"  {deployer.name}: {'SUCCESS' if success else 'FAILED'}\n")
```

**Key Points**:
- Base class defines structure with Template Method (`run()`)
- `@abstractmethod` forces subclasses to implement `deploy()`
- Hooks (`pre_deploy`, `post_deploy`) have default behavior, can be overridden
- `super().__init__()` calls parent constructor
- `super().pre_deploy()` calls parent implementation in override
- Polymorphism: different classes, same interface

</details>

---

### Exercise 3.7: Mixins {#exercise-37-mixins}

**Objective**: Create reusable mixins for cross-cutting concerns.

```python
class LoggableMixin:
    """Adds logging capability."""
    pass


class RetryableMixin:
    """Adds retry capability."""
    pass


class RobustComponent(LoggableMixin, RetryableMixin):
    """Component with logging and retry."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import logging
import time
from typing import Callable, Any, Optional


class LoggableMixin:
    """
    Mixin that adds logging capability to any class.
    
    Provides:
        - logger property (lazy loaded)
        - log_info, log_warning, log_error methods
    """
    
    _logger: Optional[logging.Logger] = None
    
    @property
    def logger(self) -> logging.Logger:
        """Get logger for this instance."""
        if self._logger is None:
            # Use class name as logger name
            self._logger = logging.getLogger(self.__class__.__name__)
        return self._logger
    
    def log_info(self, message: str):
        """Log info message."""
        self.logger.info(message)
    
    def log_warning(self, message: str):
        """Log warning message."""
        self.logger.warning(message)
    
    def log_error(self, message: str):
        """Log error message."""
        self.logger.error(message)
    
    def log_debug(self, message: str):
        """Log debug message."""
        self.logger.debug(message)


class RetryableMixin:
    """
    Mixin that adds retry capability.
    
    Provides:
        - retry method with exponential backoff
    """
    
    def retry(
        self,
        func: Callable,
        max_attempts: int = 3,
        delay: float = 1.0,
        backoff: float = 2.0,
        exceptions: tuple = (Exception,)
    ) -> Any:
        """
        Retry a function with exponential backoff.
        
        Args:
            func: Callable to retry
            max_attempts: Maximum number of attempts
            delay: Initial delay between retries (seconds)
            backoff: Multiplier for delay after each failure
            exceptions: Tuple of exceptions to catch and retry
        
        Returns:
            Result of successful function call
        
        Raises:
            Last exception if all attempts fail
        """
        last_exception = None
        current_delay = delay
        
        for attempt in range(1, max_attempts + 1):
            try:
                return func()
            except exceptions as e:
                last_exception = e
                if hasattr(self, 'log_warning'):
                    self.log_warning(
                        f"Attempt {attempt}/{max_attempts} failed: {e}"
                    )
                
                if attempt < max_attempts:
                    if hasattr(self, 'log_info'):
                        self.log_info(f"Retrying in {current_delay:.1f}s...")
                    time.sleep(current_delay)
                    current_delay *= backoff
        
        raise last_exception


class ValidatableMixin:
    """
    Mixin that adds validation capability.
    
    Provides:
        - validate method (override in subclass)
        - ensure_valid method that raises on invalid
    """
    
    def validate(self) -> bool:
        """
        Validate the object.
        
        Override in subclass to add validation logic.
        Default returns True.
        """
        return True
    
    def get_validation_errors(self) -> list:
        """
        Get list of validation errors.
        
        Override in subclass for detailed errors.
        Default returns empty list.
        """
        return []
    
    def ensure_valid(self):
        """
        Raise ValueError if object is not valid.
        """
        if not self.validate():
            errors = self.get_validation_errors()
            error_msg = "; ".join(errors) if errors else "Validation failed"
            raise ValueError(error_msg)


class RobustComponent(LoggableMixin, RetryableMixin, ValidatableMixin):
    """
    Component with logging, retry, and validation.
    
    Demonstrates multiple inheritance with mixins.
    """
    
    def __init__(self, name: str, config: dict):
        """
        Initialize component.
        
        Args:
            name: Component name
            config: Configuration dict
        """
        self.name = name
        self.config = config
    
    def validate(self) -> bool:
        """Validate component has required config."""
        return bool(self.config.get('version'))
    
    def get_validation_errors(self) -> list:
        """Return list of validation errors."""
        errors = []
        if not self.config.get('version'):
            errors.append("'version' is required in config")
        return errors
    
    def deploy(self) -> bool:
        """
        Deploy the component with logging, validation, and retry.
        """
        self.log_info(f"Deploying {self.name}...")
        
        # Validate first
        self.ensure_valid()
        
        # Simulate deployment that might fail
        attempt_count = [0]
        
        def do_deploy():
            attempt_count[0] += 1
            if attempt_count[0] < 3:
                raise ConnectionError("Temporary network error")
            return True
        
        # Use retry for the actual deployment
        result = self.retry(
            do_deploy,
            max_attempts=3,
            delay=0.1,  # Short delay for demo
            exceptions=(ConnectionError,)
        )
        
        self.log_info(f"Deployment successful after {attempt_count[0]} attempts")
        return result


# Test
if __name__ == "__main__":
    logging.basicConfig(
        level=logging.INFO,
        format='%(name)s [%(levelname)s]: %(message)s'
    )
    
    # Valid component with retry
    print("=== Valid Component ===")
    comp = RobustComponent("nginx", {"version": "1.25.0"})
    try:
        comp.deploy()
    except Exception as e:
        print(f"Failed: {e}")
    
    # Invalid component
    print("\n=== Invalid Component ===")
    bad_comp = RobustComponent("broken", {})
    try:
        bad_comp.deploy()
    except ValueError as e:
        print(f"Validation error: {e}")
```

**Key Points**:
- Mixins add specific capabilities without deep inheritance
- Use `hasattr()` to check if other mixins are present
- Mixins should not have `__init__` that requires arguments
- Order of inheritance matters for MRO
- Each mixin provides a focused set of functionality

</details>

---

## Week 4 Exercises: ABC and Enums

### Exercise 3.8: Abstract Base Classes {#exercise-38-abstract-base-classes}

**Objective**: Define interfaces that subclasses must implement.

```python
from abc import ABC, abstractmethod

class AbstractResource(ABC):
    """
    Abstract base class for Kubernetes resources.
    
    Abstract Properties:
        - api_version: str
        - kind: str
    
    Abstract Methods:
        - to_dict() -> dict
        - create()
        - delete()
    
    Concrete Methods:
        - to_yaml() -> str
        - apply()
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from abc import ABC, abstractmethod
from typing import Dict, Any
from ruamel.yaml import YAML
from io import StringIO


class AbstractResource(ABC):
    """
    Abstract base class for Kubernetes resources.
    
    Subclasses must implement abstract properties and methods.
    """
    
    def __init__(self, name: str, namespace: str = "default"):
        """
        Initialize resource.
        
        Args:
            name: Resource name
            namespace: Kubernetes namespace
        """
        self.name = name
        self.namespace = namespace
        self.labels: Dict[str, str] = {}
        self.annotations: Dict[str, str] = {}
    
    @property
    @abstractmethod
    def api_version(self) -> str:
        """Kubernetes API version (e.g., 'v1', 'apps/v1')."""
        ...
    
    @property
    @abstractmethod
    def kind(self) -> str:
        """Kubernetes resource kind (e.g., 'Pod', 'Deployment')."""
        ...
    
    @abstractmethod
    def to_dict(self) -> Dict[str, Any]:
        """Convert to Kubernetes manifest dictionary."""
        ...
    
    @abstractmethod
    def create(self) -> bool:
        """Create resource in cluster."""
        ...
    
    @abstractmethod
    def delete(self) -> bool:
        """Delete resource from cluster."""
        ...
    
    # Concrete methods that use abstract methods
    def to_yaml(self) -> str:
        """Convert to YAML string."""
        yaml = YAML()
        yaml.default_flow_style = False
        stream = StringIO()
        yaml.dump(self.to_dict(), stream)
        return stream.getvalue()
    
    def apply(self) -> bool:
        """Create or update resource."""
        print(f"Applying {self.kind}/{self.name}...")
        return self.create()
    
    def _base_metadata(self) -> Dict[str, Any]:
        """Helper to build common metadata section."""
        metadata = {
            "name": self.name,
            "namespace": self.namespace,
        }
        if self.labels:
            metadata["labels"] = self.labels
        if self.annotations:
            metadata["annotations"] = self.annotations
        return metadata


class Pod(AbstractResource):
    """Concrete Pod resource."""
    
    def __init__(
        self,
        name: str,
        namespace: str = "default",
        image: str = "nginx:latest"
    ):
        super().__init__(name, namespace)
        self.image = image
        self.ports: list = []
    
    @property
    def api_version(self) -> str:
        return "v1"
    
    @property
    def kind(self) -> str:
        return "Pod"
    
    def to_dict(self) -> Dict[str, Any]:
        container = {
            "name": self.name,
            "image": self.image,
        }
        if self.ports:
            container["ports"] = [{"containerPort": p} for p in self.ports]
        
        return {
            "apiVersion": self.api_version,
            "kind": self.kind,
            "metadata": self._base_metadata(),
            "spec": {
                "containers": [container]
            }
        }
    
    def create(self) -> bool:
        print(f"kubectl create -f - (Pod {self.name})")
        return True
    
    def delete(self) -> bool:
        print(f"kubectl delete pod {self.name} -n {self.namespace}")
        return True


class Deployment(AbstractResource):
    """Concrete Deployment resource."""
    
    def __init__(
        self,
        name: str,
        namespace: str = "default",
        image: str = "nginx:latest",
        replicas: int = 1
    ):
        super().__init__(name, namespace)
        self.image = image
        self.replicas = replicas
    
    @property
    def api_version(self) -> str:
        return "apps/v1"
    
    @property
    def kind(self) -> str:
        return "Deployment"
    
    def to_dict(self) -> Dict[str, Any]:
        return {
            "apiVersion": self.api_version,
            "kind": self.kind,
            "metadata": self._base_metadata(),
            "spec": {
                "replicas": self.replicas,
                "selector": {"matchLabels": {"app": self.name}},
                "template": {
                    "metadata": {"labels": {"app": self.name}},
                    "spec": {
                        "containers": [{
                            "name": self.name,
                            "image": self.image
                        }]
                    }
                }
            }
        }
    
    def create(self) -> bool:
        print(f"kubectl create -f - (Deployment {self.name})")
        return True
    
    def delete(self) -> bool:
        print(f"kubectl delete deployment {self.name} -n {self.namespace}")
        return True


# Test
if __name__ == "__main__":
    # Can't instantiate abstract class
    try:
        res = AbstractResource("test")
    except TypeError as e:
        print(f"Cannot instantiate ABC: {e}\n")
    
    # Concrete classes work
    pod = Pod("nginx-pod", "web", image="nginx:1.25")
    pod.labels = {"app": "nginx", "tier": "frontend"}
    
    print("=== Pod ===")
    print(f"API Version: {pod.api_version}")
    print(f"Kind: {pod.kind}")
    print(f"YAML:\n{pod.to_yaml()}")
    pod.apply()
    
    print("\n=== Deployment ===")
    deploy = Deployment("web-app", "production", image="myapp:1.0", replicas=3)
    deploy.labels = {"app": "web", "version": "v1"}
    print(f"YAML:\n{deploy.to_yaml()}")
```

**Key Points**:
- `ABC` base class + `@abstractmethod` decorator
- Combine `@property` and `@abstractmethod` for abstract properties
- Cannot instantiate class with unimplemented abstract methods
- Concrete methods can use abstract methods
- Helper methods (like `_base_metadata`) provide shared implementation

</details>

---

### Exercise 3.9: Enums {#exercise-39-enums}

**Objective**: Create typed enumerations for fixed sets of values.

```python
from enum import Enum, auto, IntEnum, Flag

class DeploymentStatus(Enum):
    """Status of a deployment."""
    pass


class LogLevel(IntEnum):
    """Log levels with numeric comparison."""
    pass


class Permission(Flag):
    """Combinable permission flags."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from enum import Enum, auto, IntEnum, Flag, unique


@unique  # Ensures no duplicate values
class DeploymentStatus(Enum):
    """
    Status of a deployment.
    
    Uses string values for serialization compatibility.
    """
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    FAILED = "failed"
    ROLLED_BACK = "rolled_back"
    
    def is_terminal(self) -> bool:
        """Check if this is a terminal (final) state."""
        return self in (
            DeploymentStatus.COMPLETED,
            DeploymentStatus.FAILED,
            DeploymentStatus.ROLLED_BACK
        )
    
    def is_active(self) -> bool:
        """Check if deployment is still in progress."""
        return self in (
            DeploymentStatus.PENDING,
            DeploymentStatus.IN_PROGRESS
        )
    
    @classmethod
    def from_string(cls, value: str) -> 'DeploymentStatus':
        """Parse status from string value."""
        for status in cls:
            if status.value == value:
                return status
        raise ValueError(f"Unknown status: {value}")


class LogLevel(IntEnum):
    """
    Log levels with numeric comparison.
    
    IntEnum allows numeric comparisons between levels.
    """
    DEBUG = 10
    INFO = 20
    WARNING = 30
    ERROR = 40
    CRITICAL = 50
    
    def should_log(self, minimum_level: 'LogLevel') -> bool:
        """Check if this level should be logged given minimum."""
        return self >= minimum_level


class Permission(Flag):
    """
    Combinable permission flags.
    
    Flag enum allows combining values with | operator.
    """
    NONE = 0
    READ = auto()      # 1
    WRITE = auto()     # 2
    DELETE = auto()    # 4
    EXECUTE = auto()   # 8
    
    # Combined permissions
    READ_WRITE = READ | WRITE
    ADMIN = READ | WRITE | DELETE | EXECUTE


class Environment(Enum):
    """
    Environment types with associated configuration.
    
    Demonstrates enum with methods that return different values.
    """
    DEV = "development"
    STAGING = "staging"
    PROD = "production"
    
    def requires_approval(self) -> bool:
        """Check if deployments require approval."""
        return self in (Environment.STAGING, Environment.PROD)
    
    def max_replicas(self) -> int:
        """Get maximum allowed replicas for environment."""
        limits = {
            Environment.DEV: 2,
            Environment.STAGING: 5,
            Environment.PROD: 20,
        }
        return limits[self]
    
    def get_domain(self, app_name: str) -> str:
        """Get domain name for app in this environment."""
        base = "example.com"
        if self == Environment.PROD:
            return f"{app_name}.{base}"
        return f"{app_name}.{self.value}.{base}"
    
    @classmethod
    def from_string(cls, value: str) -> 'Environment':
        """Parse from string (case-insensitive)."""
        value_lower = value.lower()
        for env in cls:
            if env.value == value_lower or env.name.lower() == value_lower:
                return env
        raise ValueError(f"Unknown environment: {value}")


# Test
if __name__ == "__main__":
    # DeploymentStatus
    print("=== DeploymentStatus ===")
    status = DeploymentStatus.PENDING
    print(f"Status: {status.value}")
    print(f"Is terminal: {status.is_terminal()}")
    print(f"Is active: {status.is_active()}")
    
    status = DeploymentStatus.from_string("completed")
    print(f"Parsed: {status}, is_terminal: {status.is_terminal()}")
    
    # LogLevel
    print("\n=== LogLevel ===")
    level = LogLevel.WARNING
    print(f"Level: {level.name} = {level.value}")
    print(f"WARNING > INFO: {LogLevel.WARNING > LogLevel.INFO}")
    print(f"Should log DEBUG at WARNING level: {LogLevel.DEBUG.should_log(LogLevel.WARNING)}")
    print(f"Should log ERROR at WARNING level: {LogLevel.ERROR.should_log(LogLevel.WARNING)}")
    
    # Permission flags
    print("\n=== Permission ===")
    perms = Permission.READ | Permission.WRITE
    print(f"Permissions: {perms}")
    print(f"Has READ: {Permission.READ in perms}")
    print(f"Has DELETE: {Permission.DELETE in perms}")
    print(f"ADMIN includes all: {Permission.ADMIN}")
    
    # Add permission
    perms |= Permission.DELETE
    print(f"After adding DELETE: {perms}")
    
    # Remove permission
    perms &= ~Permission.WRITE
    print(f"After removing WRITE: {perms}")
    
    # Environment
    print("\n=== Environment ===")
    env = Environment.PROD
    print(f"Environment: {env.value}")
    print(f"Requires approval: {env.requires_approval()}")
    print(f"Max replicas: {env.max_replicas()}")
    print(f"Domain: {env.get_domain('api')}")
    
    # Iteration
    print("\nAll environments:")
    for e in Environment:
        print(f"  {e.name}: max={e.max_replicas()}, approval={e.requires_approval()}")
```

**Key Points**:
- `Enum`: Basic enumeration with any values
- `@unique`: Ensures no duplicate values
- `IntEnum`: Allows numeric comparison (`>`, `<`, etc.)
- `Flag`: Combinable with `|`, checkable with `in`
- `auto()`: Auto-generates values
- Add methods to enums for behavior
- Use `@classmethod` for alternative constructors

</details>

---

## Week 5 Exercises: Design Patterns

### Exercise 3.10: Factory Pattern {#exercise-310-factory-pattern}

**Objective**: Implement a registry-based factory for creating objects.

```python
class ResourceFactory:
    """
    Factory for creating Kubernetes resources.
    
    Methods:
        - register(resource_type: str, resource_class: type)
        - create(resource_type: str, **kwargs) -> AbstractResource
        - list_types() -> list
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from typing import Dict, Type, Any


class ResourceFactory:
    """
    Factory for creating Kubernetes resources.
    
    Supports registration of resource types and creation by type name.
    """
    
    _registry: Dict[str, Type] = {}
    
    @classmethod
    def register(cls, resource_type: str):
        """
        Decorator to register a resource class.
        
        Usage:
            @ResourceFactory.register("pod")
            class Pod(AbstractResource):
                ...
        """
        def decorator(resource_class: Type):
            cls._registry[resource_type.lower()] = resource_class
            return resource_class
        return decorator
    
    @classmethod
    def register_class(cls, resource_type: str, resource_class: Type):
        """
        Register a resource class directly (non-decorator).
        
        Args:
            resource_type: Type identifier (e.g., "pod")
            resource_class: Class to instantiate
        """
        cls._registry[resource_type.lower()] = resource_class
    
    @classmethod
    def create(cls, resource_type: str, **kwargs) -> Any:
        """
        Create a resource of the specified type.
        
        Args:
            resource_type: Type identifier
            **kwargs: Arguments to pass to constructor
        
        Returns:
            Instance of the registered class
        
        Raises:
            ValueError: If resource_type is not registered
        """
        resource_type = resource_type.lower()
        
        if resource_type not in cls._registry:
            available = ", ".join(cls._registry.keys())
            raise ValueError(
                f"Unknown resource type: {resource_type}. "
                f"Available: {available}"
            )
        
        resource_class = cls._registry[resource_type]
        return resource_class(**kwargs)
    
    @classmethod
    def list_types(cls) -> list:
        """List all registered resource types."""
        return list(cls._registry.keys())
    
    @classmethod
    def clear(cls):
        """Clear registry (useful for testing)."""
        cls._registry.clear()


# Example resource classes
@ResourceFactory.register("pod")
class Pod:
    """Pod resource."""
    def __init__(self, name: str, namespace: str = "default", image: str = "nginx"):
        self.name = name
        self.namespace = namespace
        self.image = image
    
    def __repr__(self):
        return f"Pod({self.name}, image={self.image})"


@ResourceFactory.register("deployment")
class Deployment:
    """Deployment resource."""
    def __init__(self, name: str, namespace: str = "default", replicas: int = 1):
        self.name = name
        self.namespace = namespace
        self.replicas = replicas
    
    def __repr__(self):
        return f"Deployment({self.name}, replicas={self.replicas})"


@ResourceFactory.register("service")
class Service:
    """Service resource."""
    def __init__(self, name: str, namespace: str = "default", port: int = 80):
        self.name = name
        self.namespace = namespace
        self.port = port
    
    def __repr__(self):
        return f"Service({self.name}, port={self.port})"


# Test
if __name__ == "__main__":
    print(f"Registered types: {ResourceFactory.list_types()}")
    
    # Create resources via factory
    pod = ResourceFactory.create("pod", name="nginx", image="nginx:1.25")
    print(f"Created: {pod}")
    
    deploy = ResourceFactory.create("deployment", name="web", replicas=3)
    print(f"Created: {deploy}")
    
    svc = ResourceFactory.create("service", name="api", port=8080)
    print(f"Created: {svc}")
    
    # Unknown type raises error
    try:
        ResourceFactory.create("unknown", name="test")
    except ValueError as e:
        print(f"\nError: {e}")
```

**Key Points**:
- Registry dict maps type names to classes
- Decorator `@register` adds classes to registry automatically
- `create()` looks up class and instantiates with kwargs
- Provides loose coupling - callers don't need to import classes
- Use class methods for factory (no instance needed)

</details>

---

### Exercise 3.11: Builder Pattern {#exercise-311-builder-pattern}

**Objective**: Implement fluent builder for complex object construction.

```python
class DeploymentBuilder:
    """
    Builder for Kubernetes Deployment manifests.
    
    Fluent interface for step-by-step construction.
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from typing import Dict, Any, List, Optional


class DeploymentBuilder:
    """
    Builder for Kubernetes Deployment manifests.
    
    Uses fluent interface - each method returns self for chaining.
    """
    
    def __init__(self, name: str):
        """Initialize builder with deployment name."""
        self._name = name
        self._namespace = "default"
        self._image: Optional[str] = None
        self._replicas = 1
        self._ports: List[int] = []
        self._env: Dict[str, str] = {}
        self._labels: Dict[str, str] = {}
        self._annotations: Dict[str, str] = {}
        self._resources: Dict[str, Dict[str, str]] = {}
    
    def in_namespace(self, namespace: str) -> 'DeploymentBuilder':
        """Set namespace."""
        self._namespace = namespace
        return self
    
    def with_image(self, image: str) -> 'DeploymentBuilder':
        """Set container image."""
        self._image = image
        return self
    
    def with_replicas(self, count: int) -> 'DeploymentBuilder':
        """Set replica count."""
        if count < 0:
            raise ValueError("replicas must be >= 0")
        self._replicas = count
        return self
    
    def with_port(self, port: int) -> 'DeploymentBuilder':
        """Add a container port."""
        self._ports.append(port)
        return self
    
    def with_ports(self, *ports: int) -> 'DeploymentBuilder':
        """Add multiple container ports."""
        self._ports.extend(ports)
        return self
    
    def with_env(self, name: str, value: str) -> 'DeploymentBuilder':
        """Add environment variable."""
        self._env[name] = value
        return self
    
    def with_envs(self, **env_vars: str) -> 'DeploymentBuilder':
        """Add multiple environment variables."""
        self._env.update(env_vars)
        return self
    
    def with_label(self, key: str, value: str) -> 'DeploymentBuilder':
        """Add label."""
        self._labels[key] = value
        return self
    
    def with_labels(self, **labels: str) -> 'DeploymentBuilder':
        """Add multiple labels."""
        self._labels.update(labels)
        return self
    
    def with_annotation(self, key: str, value: str) -> 'DeploymentBuilder':
        """Add annotation."""
        self._annotations[key] = value
        return self
    
    def with_resources(
        self,
        cpu: str = None,
        memory: str = None,
        cpu_request: str = None,
        memory_request: str = None
    ) -> 'DeploymentBuilder':
        """Set resource limits and requests."""
        if cpu or memory:
            self._resources['limits'] = {}
            if cpu:
                self._resources['limits']['cpu'] = cpu
            if memory:
                self._resources['limits']['memory'] = memory
        
        if cpu_request or memory_request:
            self._resources['requests'] = {}
            if cpu_request:
                self._resources['requests']['cpu'] = cpu_request
            if memory_request:
                self._resources['requests']['memory'] = memory_request
        
        return self
    
    def build(self) -> Dict[str, Any]:
        """
        Build the final Deployment manifest.
        
        Returns:
            Kubernetes Deployment manifest as dict
        
        Raises:
            ValueError: If required fields are missing
        """
        if not self._image:
            raise ValueError("image is required - use with_image()")
        
        # Build container spec
        container: Dict[str, Any] = {
            "name": self._name,
            "image": self._image,
        }
        
        if self._ports:
            container["ports"] = [{"containerPort": p} for p in self._ports]
        
        if self._env:
            container["env"] = [
                {"name": k, "value": v} for k, v in self._env.items()
            ]
        
        if self._resources:
            container["resources"] = self._resources
        
        # Build labels (always include app label)
        labels = {"app": self._name}
        labels.update(self._labels)
        
        # Build metadata
        metadata: Dict[str, Any] = {
            "name": self._name,
            "namespace": self._namespace,
            "labels": labels,
        }
        
        if self._annotations:
            metadata["annotations"] = self._annotations
        
        # Build complete manifest
        return {
            "apiVersion": "apps/v1",
            "kind": "Deployment",
            "metadata": metadata,
            "spec": {
                "replicas": self._replicas,
                "selector": {"matchLabels": {"app": self._name}},
                "template": {
                    "metadata": {"labels": labels},
                    "spec": {
                        "containers": [container]
                    }
                }
            }
        }
    
    def build_yaml(self) -> str:
        """Build and return as YAML string."""
        from ruamel.yaml import YAML
        from io import StringIO
        
        yaml = YAML()
        yaml.default_flow_style = False
        stream = StringIO()
        yaml.dump(self.build(), stream)
        return stream.getvalue()


# Test
if __name__ == "__main__":
    # Fluent builder pattern
    deployment = (
        DeploymentBuilder("web-server")
        .in_namespace("production")
        .with_image("nginx:1.25")
        .with_replicas(3)
        .with_ports(80, 443)
        .with_env("LOG_LEVEL", "info")
        .with_env("DEBUG", "false")
        .with_envs(ENVIRONMENT="production", VERSION="1.0")
        .with_resources(cpu="500m", memory="512Mi")
        .with_labels(team="platform", tier="frontend")
        .with_annotation("description", "Web server deployment")
        .build()
    )
    
    # Print as YAML
    print(DeploymentBuilder("web-server")
        .in_namespace("production")
        .with_image("nginx:1.25")
        .with_replicas(3)
        .with_port(80)
        .with_env("LOG_LEVEL", "info")
        .build_yaml())
    
    # Validation
    try:
        DeploymentBuilder("missing-image").build()
    except ValueError as e:
        print(f"\nValidation error: {e}")
```

**Key Points**:
- Each method returns `self` for chaining (fluent interface)
- Private attributes store state during building
- `build()` validates and assembles final object
- Provides clear, readable construction of complex objects
- Validation happens in `build()`, not setters

</details>

---

### Exercise 3.12: Strategy Pattern {#exercise-312-strategy-pattern}

**Objective**: Implement interchangeable algorithms via strategy pattern.

```python
from abc import ABC, abstractmethod

class DeployStrategy(ABC):
    """Abstract deployment strategy."""
    pass


class RollingUpdateStrategy(DeployStrategy):
    """Rolling update with zero downtime."""
    pass


class CanaryStrategy(DeployStrategy):
    """Canary deployment with gradual rollout."""
    pass


class Deployer:
    """Deployer that uses pluggable strategies."""
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from abc import ABC, abstractmethod
from typing import Dict, Any, Optional
import time


class DeployStrategy(ABC):
    """
    Abstract deployment strategy.
    
    Defines the interface for all deployment strategies.
    """
    
    @property
    @abstractmethod
    def name(self) -> str:
        """Strategy name for logging."""
        ...
    
    @abstractmethod
    def deploy(self, component: Dict[str, Any]) -> bool:
        """
        Deploy the component.
        
        Args:
            component: Component configuration dict
        
        Returns:
            True if successful
        """
        ...
    
    @abstractmethod
    def rollback(self, component: Dict[str, Any]) -> bool:
        """
        Rollback the deployment.
        
        Args:
            component: Component configuration dict
        
        Returns:
            True if successful
        """
        ...
    
    def _log(self, message: str):
        """Helper for logging."""
        print(f"  [{self.name}] {message}")


class RollingUpdateStrategy(DeployStrategy):
    """
    Rolling update strategy.
    
    Gradually replaces old pods with new ones.
    """
    
    def __init__(self, max_unavailable: int = 1, max_surge: int = 1):
        self.max_unavailable = max_unavailable
        self.max_surge = max_surge
    
    @property
    def name(self) -> str:
        return "RollingUpdate"
    
    def deploy(self, component: Dict[str, Any]) -> bool:
        name = component.get('name', 'unknown')
        replicas = component.get('replicas', 1)
        
        self._log(f"Starting rolling update for {name}")
        self._log(f"  Max unavailable: {self.max_unavailable}")
        self._log(f"  Max surge: {self.max_surge}")
        
        # Simulate rolling update
        for i in range(replicas):
            self._log(f"  Updating replica {i+1}/{replicas}")
            time.sleep(0.1)  # Simulate work
        
        self._log(f"Rolling update complete for {name}")
        return True
    
    def rollback(self, component: Dict[str, Any]) -> bool:
        name = component.get('name', 'unknown')
        self._log(f"Rolling back {name} to previous version")
        return True


class BlueGreenStrategy(DeployStrategy):
    """
    Blue-green deployment strategy.
    
    Deploys to inactive environment, then switches traffic.
    """
    
    @property
    def name(self) -> str:
        return "BlueGreen"
    
    def deploy(self, component: Dict[str, Any]) -> bool:
        name = component.get('name', 'unknown')
        
        self._log(f"Deploying {name} to green environment")
        time.sleep(0.1)
        
        self._log(f"Running health checks on green")
        time.sleep(0.1)
        
        self._log(f"Switching traffic from blue to green")
        time.sleep(0.1)
        
        self._log(f"Blue-green deployment complete")
        return True
    
    def rollback(self, component: Dict[str, Any]) -> bool:
        name = component.get('name', 'unknown')
        self._log(f"Switching traffic back to blue for {name}")
        return True


class CanaryStrategy(DeployStrategy):
    """
    Canary deployment strategy.
    
    Gradually increases traffic to new version.
    """
    
    def __init__(
        self,
        initial_percentage: int = 10,
        increment: int = 10,
        interval_seconds: float = 0.1
    ):
        self.initial_percentage = initial_percentage
        self.increment = increment
        self.interval = interval_seconds
    
    @property
    def name(self) -> str:
        return "Canary"
    
    def deploy(self, component: Dict[str, Any]) -> bool:
        name = component.get('name', 'unknown')
        
        self._log(f"Starting canary deployment for {name}")
        self._log(f"  Initial traffic: {self.initial_percentage}%")
        
        percentage = self.initial_percentage
        while percentage < 100:
            self._log(f"  Traffic at {percentage}% - monitoring...")
            time.sleep(self.interval)
            percentage += self.increment
        
        self._log(f"  Traffic at 100% - canary complete")
        return True
    
    def rollback(self, component: Dict[str, Any]) -> bool:
        name = component.get('name', 'unknown')
        self._log(f"Routing all traffic back to stable for {name}")
        return True


class Deployer:
    """
    Deployer that uses pluggable deployment strategies.
    
    Strategy can be changed at runtime.
    """
    
    def __init__(self, strategy: DeployStrategy = None):
        """
        Initialize deployer with optional strategy.
        
        Args:
            strategy: Deployment strategy (default: RollingUpdate)
        """
        self._strategy = strategy or RollingUpdateStrategy()
    
    @property
    def strategy(self) -> DeployStrategy:
        """Current deployment strategy."""
        return self._strategy
    
    def set_strategy(self, strategy: DeployStrategy):
        """
        Change deployment strategy at runtime.
        
        Args:
            strategy: New deployment strategy
        """
        print(f"Strategy changed from {self._strategy.name} to {strategy.name}")
        self._strategy = strategy
    
    def deploy(self, component: Dict[str, Any]) -> bool:
        """
        Deploy component using current strategy.
        
        Args:
            component: Component configuration
        
        Returns:
            True if successful
        """
        name = component.get('name', 'unknown')
        print(f"\n=== Deploying {name} with {self._strategy.name} ===")
        
        success = self._strategy.deploy(component)
        
        if success:
            print(f"✅ Deployment successful")
        else:
            print(f"❌ Deployment failed")
        
        return success
    
    def rollback(self, component: Dict[str, Any]) -> bool:
        """Rollback using current strategy."""
        return self._strategy.rollback(component)


# Test
if __name__ == "__main__":
    # Component to deploy
    component = {
        "name": "web-api",
        "image": "api:2.0",
        "replicas": 3
    }
    
    # Create deployer with default strategy
    deployer = Deployer()
    deployer.deploy(component)
    
    # Switch to canary for risky deployment
    deployer.set_strategy(CanaryStrategy(initial_percentage=5, increment=20))
    deployer.deploy(component)
    
    # Switch to blue-green for quick cutover
    deployer.set_strategy(BlueGreenStrategy())
    deployer.deploy(component)
```

**Key Points**:
- Abstract strategy defines the interface
- Concrete strategies implement different algorithms
- Context (Deployer) holds a strategy reference
- Strategy can be changed at runtime
- Each strategy encapsulates its own logic
- Avoids large if/else chains

</details>

---

## Navigation

| Previous | Home | Next |
|----------|------|------|
| [Phase 2 Exercises](../phase-2/README.md) | [Main Roadmap](../../README.md) | [Phase 4 Exercises](../phase-4/README.md) |

---

[⬆️ Back to Top](#phase-3-exercises-oop--design-patterns)
