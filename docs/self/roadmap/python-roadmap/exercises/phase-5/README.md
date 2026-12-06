# Phase 5 Exercises: Advanced Python & Testing

[⬅️ Back to Phase 5](../../phase-5-advanced.md) | [📚 Main Roadmap](../../README.md)

Complete these exercises after studying each week's topics. Each exercise has a collapsible solution - try to solve it yourself first!

---

## Week 1 Exercises: Custom Ansible Modules

### Exercise 5.1: Basic Ansible Module {#exercise-51-basic-ansible-module}

**Objective**: Create a custom Ansible module for Kubernetes namespace management.

```python
#!/usr/bin/python
# -*- coding: utf-8 -*-

DOCUMENTATION = r'''
---
module: k8s_namespace
short_description: Manage Kubernetes namespaces
description:
    - Create, delete, or get status of Kubernetes namespaces
options:
    name:
        description: Namespace name
        required: true
        type: str
    state:
        description: Desired state
        choices: ['present', 'absent']
        default: present
        type: str
    labels:
        description: Labels to apply
        type: dict
'''

from ansible.module_utils.basic import AnsibleModule

def main():
    module = AnsibleModule(
        argument_spec=dict(
            name=dict(type='str', required=True),
            state=dict(type='str', default='present', choices=['present', 'absent']),
            labels=dict(type='dict', default={}),
        ),
        supports_check_mode=True
    )
    
    # TODO: Implement the module logic
    pass

if __name__ == '__main__':
    main()
```

<details>
<summary>✅ Click to see solution</summary>

```python
#!/usr/bin/python
# -*- coding: utf-8 -*-

DOCUMENTATION = r'''
---
module: k8s_namespace
short_description: Manage Kubernetes namespaces
version_added: "1.0.0"
description:
    - Create, delete, or get status of Kubernetes namespaces
    - Supports labels and annotations
    - Fully idempotent

options:
    name:
        description: Namespace name
        required: true
        type: str
    state:
        description: Desired state
        choices: ['present', 'absent']
        default: present
        type: str
    labels:
        description: Labels to apply to namespace
        type: dict
        default: {}
    annotations:
        description: Annotations to apply to namespace
        type: dict
        default: {}
    kubeconfig:
        description: Path to kubeconfig file
        type: str

author:
    - Platform Team
'''

EXAMPLES = r'''
- name: Create namespace
  k8s_namespace:
    name: my-app
    state: present
    labels:
      environment: production
      team: platform

- name: Delete namespace
  k8s_namespace:
    name: my-app
    state: absent

- name: Create with custom kubeconfig
  k8s_namespace:
    name: my-app
    kubeconfig: /path/to/kubeconfig
'''

RETURN = r'''
namespace:
    description: Namespace details
    type: dict
    returned: when state is present
    sample:
        name: my-app
        labels: {environment: production}
        status: Active
changed:
    description: Whether changes were made
    type: bool
    returned: always
msg:
    description: Status message
    type: str
    returned: always
'''

from ansible.module_utils.basic import AnsibleModule

try:
    from kubernetes import client, config
    from kubernetes.client.rest import ApiException
    HAS_K8S = True
except ImportError:
    HAS_K8S = False


class K8sNamespaceManager:
    """Manages Kubernetes namespace operations."""
    
    def __init__(self, module):
        self.module = module
        self.name = module.params['name']
        self.state = module.params['state']
        self.labels = module.params['labels']
        self.annotations = module.params['annotations']
        self.kubeconfig = module.params['kubeconfig']
        
        # Initialize Kubernetes client
        self._init_client()
        self.api = client.CoreV1Api()
    
    def _init_client(self):
        """Initialize Kubernetes client."""
        try:
            if self.kubeconfig:
                config.load_kube_config(config_file=self.kubeconfig)
            else:
                # Try in-cluster first, then kubeconfig
                try:
                    config.load_incluster_config()
                except config.ConfigException:
                    config.load_kube_config()
        except Exception as e:
            self.module.fail_json(msg=f"Failed to load Kubernetes config: {e}")
    
    def get_namespace(self):
        """Get namespace if it exists."""
        try:
            ns = self.api.read_namespace(self.name)
            return {
                'name': ns.metadata.name,
                'labels': ns.metadata.labels or {},
                'annotations': ns.metadata.annotations or {},
                'status': ns.status.phase,
                'creation_time': str(ns.metadata.creation_timestamp),
            }
        except ApiException as e:
            if e.status == 404:
                return None
            self.module.fail_json(msg=f"Failed to get namespace: {e}")
    
    def create_namespace(self):
        """Create namespace."""
        body = client.V1Namespace(
            metadata=client.V1ObjectMeta(
                name=self.name,
                labels=self.labels or None,
                annotations=self.annotations or None,
            )
        )
        
        try:
            self.api.create_namespace(body)
            return True
        except ApiException as e:
            self.module.fail_json(msg=f"Failed to create namespace: {e}")
    
    def update_namespace(self, current):
        """Update namespace labels/annotations if needed."""
        changes_needed = False
        
        # Check if labels need updating
        current_labels = current.get('labels', {})
        if self.labels and self.labels != current_labels:
            changes_needed = True
        
        # Check if annotations need updating
        current_annotations = current.get('annotations', {})
        if self.annotations and self.annotations != current_annotations:
            changes_needed = True
        
        if not changes_needed:
            return False
        
        # Patch namespace
        body = {
            "metadata": {
                "labels": self.labels,
                "annotations": self.annotations,
            }
        }
        
        try:
            self.api.patch_namespace(self.name, body)
            return True
        except ApiException as e:
            self.module.fail_json(msg=f"Failed to update namespace: {e}")
    
    def delete_namespace(self):
        """Delete namespace."""
        try:
            self.api.delete_namespace(self.name)
            return True
        except ApiException as e:
            if e.status == 404:
                return False
            self.module.fail_json(msg=f"Failed to delete namespace: {e}")
    
    def run(self):
        """Main execution logic."""
        current = self.get_namespace()
        changed = False
        result = {}
        
        if self.state == 'present':
            if current is None:
                # Namespace doesn't exist - create it
                if not self.module.check_mode:
                    self.create_namespace()
                changed = True
                msg = f"Namespace '{self.name}' created"
            else:
                # Namespace exists - check if update needed
                if not self.module.check_mode:
                    changed = self.update_namespace(current)
                else:
                    # In check mode, just report if changes would be made
                    changed = (
                        (self.labels and self.labels != current.get('labels', {})) or
                        (self.annotations and self.annotations != current.get('annotations', {}))
                    )
                
                msg = f"Namespace '{self.name}' updated" if changed else f"Namespace '{self.name}' unchanged"
            
            # Get final state
            if not self.module.check_mode:
                result['namespace'] = self.get_namespace()
            else:
                result['namespace'] = {
                    'name': self.name,
                    'labels': self.labels,
                    'annotations': self.annotations,
                }
        
        else:  # state == 'absent'
            if current is not None:
                if not self.module.check_mode:
                    self.delete_namespace()
                changed = True
                msg = f"Namespace '{self.name}' deleted"
            else:
                msg = f"Namespace '{self.name}' does not exist"
        
        result['changed'] = changed
        result['msg'] = msg
        
        self.module.exit_json(**result)


def main():
    module = AnsibleModule(
        argument_spec=dict(
            name=dict(type='str', required=True),
            state=dict(type='str', default='present', choices=['present', 'absent']),
            labels=dict(type='dict', default={}),
            annotations=dict(type='dict', default={}),
            kubeconfig=dict(type='str'),
        ),
        supports_check_mode=True
    )
    
    if not HAS_K8S:
        module.fail_json(msg="kubernetes python library is required")
    
    manager = K8sNamespaceManager(module)
    manager.run()


if __name__ == '__main__':
    main()
```

**Key Points**:
- Include `DOCUMENTATION`, `EXAMPLES`, and `RETURN` docstrings
- Use `AnsibleModule` with proper `argument_spec`
- Support `check_mode` for dry-run capability
- Always call `module.exit_json()` or `module.fail_json()`
- Make operations idempotent (don't change if already in desired state)
- Handle API errors gracefully

</details>

---

## Week 2 Exercises: Pytest Mastery

### Exercise 5.2: Basic Test Cases {#exercise-52-basic-test-cases}

**Objective**: Write comprehensive tests for a ConfigLoader class.

```python
# config_loader.py
class ConfigLoader:
    """Load and validate configuration files."""
    
    def __init__(self, config_dir: str):
        self.config_dir = Path(config_dir)
    
    def load(self, filename: str, defaults: dict = None) -> dict:
        """Load YAML config file with optional defaults."""
        pass
    
    def validate(self, config: dict, required_keys: list) -> bool:
        """Check that all required keys exist."""
        pass

# Write tests for this class
```

<details>
<summary>✅ Click to see solution</summary>

```python
# test_config_loader.py
import pytest
from pathlib import Path
from ruamel.yaml import YAML
from config_loader import ConfigLoader


class TestConfigLoader:
    """Tests for ConfigLoader class."""
    
    @pytest.fixture
    def config_dir(self, tmp_path):
        """Create a temporary config directory."""
        return tmp_path / "config"
    
    @pytest.fixture
    def loader(self, config_dir):
        """Create ConfigLoader instance."""
        config_dir.mkdir(parents=True, exist_ok=True)
        return ConfigLoader(str(config_dir))
    
    @pytest.fixture
    def yaml_writer(self):
        """Get YAML writer utility."""
        yaml = YAML()
        yaml.default_flow_style = False
        return yaml
    
    def create_config_file(self, config_dir, filename, content, yaml_writer):
        """Helper to create config files."""
        config_dir.mkdir(parents=True, exist_ok=True)
        file_path = config_dir / filename
        with open(file_path, 'w') as f:
            yaml_writer.dump(content, f)
        return file_path
    
    # === Test load() method ===
    
    def test_load_existing_file(self, loader, config_dir, yaml_writer):
        """Test loading an existing config file."""
        config_data = {"name": "test", "version": "1.0"}
        self.create_config_file(config_dir, "app.yaml", config_data, yaml_writer)
        
        result = loader.load("app.yaml")
        
        assert result == config_data
        assert result["name"] == "test"
        assert result["version"] == "1.0"
    
    def test_load_with_defaults(self, loader, config_dir, yaml_writer):
        """Test that defaults are merged with file content."""
        config_data = {"name": "test"}
        defaults = {"name": "default", "version": "0.0", "debug": False}
        self.create_config_file(config_dir, "app.yaml", config_data, yaml_writer)
        
        result = loader.load("app.yaml", defaults=defaults)
        
        assert result["name"] == "test"  # File overrides default
        assert result["version"] == "0.0"  # From defaults
        assert result["debug"] is False  # From defaults
    
    def test_load_nonexistent_file_raises(self, loader):
        """Test that loading non-existent file raises FileNotFoundError."""
        with pytest.raises(FileNotFoundError):
            loader.load("nonexistent.yaml")
    
    def test_load_empty_file(self, loader, config_dir, yaml_writer):
        """Test loading an empty config file."""
        file_path = config_dir / "empty.yaml"
        file_path.touch()  # Create empty file
        
        result = loader.load("empty.yaml")
        
        assert result == {} or result is None
    
    def test_load_invalid_yaml_raises(self, loader, config_dir):
        """Test that invalid YAML raises an error."""
        file_path = config_dir / "invalid.yaml"
        file_path.write_text("invalid: yaml: content: [")
        
        with pytest.raises(Exception):  # YAML parse error
            loader.load("invalid.yaml")
    
    # === Test validate() method ===
    
    def test_validate_all_keys_present(self, loader):
        """Test validation passes when all required keys exist."""
        config = {"name": "test", "version": "1.0", "debug": True}
        required = ["name", "version"]
        
        result = loader.validate(config, required)
        
        assert result is True
    
    def test_validate_missing_key(self, loader):
        """Test validation fails when required key is missing."""
        config = {"name": "test"}
        required = ["name", "version"]
        
        result = loader.validate(config, required)
        
        assert result is False
    
    def test_validate_empty_required_list(self, loader):
        """Test validation passes with no required keys."""
        config = {"any": "value"}
        required = []
        
        result = loader.validate(config, required)
        
        assert result is True
    
    def test_validate_empty_config(self, loader):
        """Test validation fails with empty config and required keys."""
        config = {}
        required = ["name"]
        
        result = loader.validate(config, required)
        
        assert result is False
    
    # === Integration tests ===
    
    def test_load_and_validate(self, loader, config_dir, yaml_writer):
        """Test loading and then validating a config."""
        config_data = {"name": "app", "version": "1.0", "port": 8080}
        self.create_config_file(config_dir, "complete.yaml", config_data, yaml_writer)
        
        config = loader.load("complete.yaml")
        is_valid = loader.validate(config, ["name", "version"])
        
        assert is_valid is True
        assert config["port"] == 8080


# === Parametrized tests ===

@pytest.mark.parametrize("config,required,expected", [
    ({"a": 1, "b": 2}, ["a"], True),
    ({"a": 1, "b": 2}, ["a", "b"], True),
    ({"a": 1}, ["a", "b"], False),
    ({}, ["a"], False),
    ({"a": 1}, [], True),
])
def test_validate_various_cases(config, required, expected):
    """Parametrized test for validation edge cases."""
    loader = ConfigLoader("/tmp")  # Path doesn't matter for validate()
    assert loader.validate(config, required) == expected


# === Fixtures at module level ===

@pytest.fixture(scope="module")
def sample_configs():
    """Sample configs for reuse across tests."""
    return {
        "minimal": {"name": "test"},
        "complete": {"name": "test", "version": "1.0", "debug": True},
        "nested": {"app": {"name": "test", "settings": {"timeout": 30}}},
    }


# Implementation for reference
from pathlib import Path
from ruamel.yaml import YAML


class ConfigLoader:
    """Load and validate configuration files."""
    
    def __init__(self, config_dir: str):
        self.config_dir = Path(config_dir)
        self._yaml = YAML()
    
    def load(self, filename: str, defaults: dict = None) -> dict:
        """
        Load YAML config file with optional defaults.
        
        Args:
            filename: Config filename
            defaults: Default values to merge with
        
        Returns:
            Loaded config dict
        
        Raises:
            FileNotFoundError: If file doesn't exist
        """
        file_path = self.config_dir / filename
        
        if not file_path.exists():
            raise FileNotFoundError(f"Config file not found: {file_path}")
        
        with open(file_path, 'r') as f:
            content = self._yaml.load(f)
        
        # Handle empty file
        if content is None:
            content = {}
        
        # Merge with defaults
        if defaults:
            result = defaults.copy()
            result.update(content)
            return result
        
        return dict(content)
    
    def validate(self, config: dict, required_keys: list) -> bool:
        """
        Check that all required keys exist.
        
        Args:
            config: Config dict to validate
            required_keys: List of required key names
        
        Returns:
            True if all keys present, False otherwise
        """
        if not required_keys:
            return True
        
        for key in required_keys:
            if key not in config:
                return False
        
        return True
```

**Key Points**:
- Use `pytest.fixture` for setup/teardown
- Use `tmp_path` fixture for temporary directories
- Test both success and failure cases
- Use `pytest.raises` for expected exceptions
- Use `@pytest.mark.parametrize` for data-driven tests
- Group related tests in classes

</details>

---

### Exercise 5.3: Fixtures and Mocking {#exercise-53-fixtures-and-mocking}

**Objective**: Write tests with fixtures and mock external dependencies.

```python
# Test a service that calls external APIs
class DeploymentService:
    def __init__(self, k8s_client, helm_client):
        self.k8s = k8s_client
        self.helm = helm_client
    
    def deploy(self, name: str, chart: str, namespace: str) -> bool:
        # Ensure namespace exists
        # Install Helm chart
        # Wait for deployment to be ready
        pass

# Write tests that mock k8s_client and helm_client
```

<details>
<summary>✅ Click to see solution</summary>

```python
# test_deployment_service.py
import pytest
from unittest.mock import Mock, MagicMock, patch, call


# The service being tested
class DeploymentService:
    """Service for deploying applications."""
    
    def __init__(self, k8s_client, helm_client):
        self.k8s = k8s_client
        self.helm = helm_client
    
    def deploy(self, name: str, chart: str, namespace: str) -> dict:
        """
        Deploy an application.
        
        1. Ensure namespace exists
        2. Install/upgrade Helm chart
        3. Wait for deployment to be ready
        """
        # Step 1: Ensure namespace
        if not self.k8s.namespace_exists(namespace):
            self.k8s.create_namespace(namespace)
        
        # Step 2: Install Helm chart
        release = self.helm.install(
            name=name,
            chart=chart,
            namespace=namespace,
            wait=True
        )
        
        # Step 3: Wait for deployment
        self.k8s.wait_deployment_ready(name, namespace, timeout=300)
        
        return {
            "name": name,
            "namespace": namespace,
            "status": "deployed",
            "revision": release.get("revision", 1)
        }
    
    def rollback(self, name: str, namespace: str, revision: int = None) -> bool:
        """Rollback to previous revision."""
        return self.helm.rollback(name, namespace, revision)


class TestDeploymentService:
    """Tests for DeploymentService."""
    
    @pytest.fixture
    def mock_k8s(self):
        """Mock Kubernetes client."""
        k8s = Mock()
        k8s.namespace_exists.return_value = True
        k8s.create_namespace.return_value = True
        k8s.wait_deployment_ready.return_value = True
        return k8s
    
    @pytest.fixture
    def mock_helm(self):
        """Mock Helm client."""
        helm = Mock()
        helm.install.return_value = {"revision": 1, "status": "deployed"}
        helm.rollback.return_value = True
        return helm
    
    @pytest.fixture
    def service(self, mock_k8s, mock_helm):
        """Create service with mocked dependencies."""
        return DeploymentService(mock_k8s, mock_helm)
    
    # === Happy path tests ===
    
    def test_deploy_new_namespace(self, service, mock_k8s, mock_helm):
        """Test deployment when namespace doesn't exist."""
        # Arrange
        mock_k8s.namespace_exists.return_value = False
        
        # Act
        result = service.deploy("my-app", "bitnami/nginx", "web")
        
        # Assert
        mock_k8s.create_namespace.assert_called_once_with("web")
        mock_helm.install.assert_called_once_with(
            name="my-app",
            chart="bitnami/nginx",
            namespace="web",
            wait=True
        )
        mock_k8s.wait_deployment_ready.assert_called_once_with(
            "my-app", "web", timeout=300
        )
        
        assert result["status"] == "deployed"
        assert result["name"] == "my-app"
    
    def test_deploy_existing_namespace(self, service, mock_k8s, mock_helm):
        """Test deployment when namespace already exists."""
        # Arrange
        mock_k8s.namespace_exists.return_value = True
        
        # Act
        result = service.deploy("my-app", "bitnami/nginx", "web")
        
        # Assert
        mock_k8s.create_namespace.assert_not_called()
        mock_helm.install.assert_called_once()
        assert result["status"] == "deployed"
    
    # === Error handling tests ===
    
    def test_deploy_helm_failure(self, service, mock_k8s, mock_helm):
        """Test handling of Helm installation failure."""
        # Arrange
        mock_helm.install.side_effect = Exception("Chart not found")
        
        # Act & Assert
        with pytest.raises(Exception, match="Chart not found"):
            service.deploy("my-app", "invalid/chart", "web")
    
    def test_deploy_wait_timeout(self, service, mock_k8s, mock_helm):
        """Test handling of deployment timeout."""
        # Arrange
        mock_k8s.wait_deployment_ready.side_effect = TimeoutError("Deployment not ready")
        
        # Act & Assert
        with pytest.raises(TimeoutError):
            service.deploy("my-app", "bitnami/nginx", "web")
    
    # === Interaction verification ===
    
    def test_deploy_call_order(self, service, mock_k8s, mock_helm):
        """Verify operations happen in correct order."""
        # Arrange
        manager = Mock()
        mock_k8s.namespace_exists = manager.namespace_exists
        mock_k8s.create_namespace = manager.create_namespace
        mock_helm.install = manager.install
        mock_k8s.wait_deployment_ready = manager.wait_ready
        
        manager.namespace_exists.return_value = False
        manager.install.return_value = {"revision": 1}
        
        # Act
        service.deploy("app", "chart", "ns")
        
        # Assert call order
        expected_calls = [
            call.namespace_exists("ns"),
            call.create_namespace("ns"),
            call.install(name="app", chart="chart", namespace="ns", wait=True),
            call.wait_ready("app", "ns", timeout=300),
        ]
        assert manager.mock_calls == expected_calls
    
    # === Rollback tests ===
    
    def test_rollback_success(self, service, mock_helm):
        """Test successful rollback."""
        result = service.rollback("my-app", "web", revision=2)
        
        mock_helm.rollback.assert_called_once_with("my-app", "web", 2)
        assert result is True
    
    def test_rollback_latest(self, service, mock_helm):
        """Test rollback to latest (no revision specified)."""
        service.rollback("my-app", "web")
        
        mock_helm.rollback.assert_called_once_with("my-app", "web", None)


# === Using pytest-mock (mocker fixture) ===

class TestDeploymentServiceWithMocker:
    """Tests using pytest-mock fixture."""
    
    def test_deploy_with_mocker(self, mocker):
        """Test using mocker fixture for patching."""
        # Create mocks
        mock_k8s = mocker.Mock()
        mock_helm = mocker.Mock()
        
        mock_k8s.namespace_exists.return_value = True
        mock_helm.install.return_value = {"revision": 1}
        
        # Create service and deploy
        service = DeploymentService(mock_k8s, mock_helm)
        result = service.deploy("app", "chart", "ns")
        
        # Verify
        assert result["status"] == "deployed"
        mock_helm.install.assert_called_once()
    
    def test_deploy_spy_on_method(self, mocker):
        """Test using spy to track real method calls."""
        # Create service with real-ish objects
        k8s = Mock()
        helm = Mock()
        
        k8s.namespace_exists.return_value = True
        helm.install.return_value = {"revision": 1}
        
        service = DeploymentService(k8s, helm)
        
        # Spy on the deploy method
        spy = mocker.spy(service, 'deploy')
        
        # Call the method
        service.deploy("app", "chart", "ns")
        
        # Verify spy captured the call
        spy.assert_called_once_with("app", "chart", "ns")


# === Parametrized tests with mocks ===

@pytest.mark.parametrize("namespace_exists,should_create", [
    (True, False),
    (False, True),
])
def test_namespace_creation_logic(namespace_exists, should_create):
    """Parametrized test for namespace creation."""
    mock_k8s = Mock()
    mock_helm = Mock()
    mock_k8s.namespace_exists.return_value = namespace_exists
    mock_helm.install.return_value = {"revision": 1}
    
    service = DeploymentService(mock_k8s, mock_helm)
    service.deploy("app", "chart", "ns")
    
    if should_create:
        mock_k8s.create_namespace.assert_called_once()
    else:
        mock_k8s.create_namespace.assert_not_called()
```

**Key Points**:
- Use `Mock()` for simple mocks, `MagicMock()` for mocks with magic methods
- Set `return_value` for successful calls
- Set `side_effect` for exceptions or callable behavior
- Use `assert_called_once_with()` for exact argument matching
- Use `assert_not_called()` to verify no calls
- Verify call order with `mock_calls` and `call`
- Use pytest-mock's `mocker` fixture for automatic cleanup

</details>

---

## Week 3-4 Exercises: Advanced Mocking and Integration

### Exercise 5.4: Mocking External Services {#exercise-54-mocking-external-services}

**Objective**: Mock AWS boto3 calls for testing.

```python
# Service that uses boto3
class S3ConfigStore:
    def __init__(self, bucket: str):
        self.bucket = bucket
        self.s3 = boto3.client('s3')
    
    def get_config(self, key: str) -> dict:
        """Get config from S3."""
        pass
    
    def put_config(self, key: str, config: dict) -> bool:
        """Put config to S3."""
        pass

# Write tests that mock boto3 without real AWS access
```

<details>
<summary>✅ Click to see solution</summary>

```python
# test_s3_config_store.py
import pytest
import json
from unittest.mock import Mock, MagicMock, patch
import boto3
from botocore.exceptions import ClientError


class S3ConfigStore:
    """Store configurations in S3."""
    
    def __init__(self, bucket: str, region: str = "eu-central-1"):
        self.bucket = bucket
        self.region = region
        self._client = None
    
    @property
    def s3(self):
        """Lazy-load S3 client."""
        if self._client is None:
            self._client = boto3.client('s3', region_name=self.region)
        return self._client
    
    def get_config(self, key: str) -> dict:
        """
        Get config from S3.
        
        Args:
            key: S3 object key
        
        Returns:
            Config dict
        
        Raises:
            FileNotFoundError: If key doesn't exist
        """
        try:
            response = self.s3.get_object(Bucket=self.bucket, Key=key)
            content = response['Body'].read().decode('utf-8')
            return json.loads(content)
        except ClientError as e:
            if e.response['Error']['Code'] == 'NoSuchKey':
                raise FileNotFoundError(f"Config not found: {key}")
            raise
    
    def put_config(self, key: str, config: dict) -> bool:
        """
        Put config to S3.
        
        Args:
            key: S3 object key
            config: Config dict to store
        
        Returns:
            True if successful
        """
        content = json.dumps(config, indent=2)
        self.s3.put_object(
            Bucket=self.bucket,
            Key=key,
            Body=content.encode('utf-8'),
            ContentType='application/json'
        )
        return True
    
    def list_configs(self, prefix: str = "") -> list:
        """List config keys with prefix."""
        paginator = self.s3.get_paginator('list_objects_v2')
        
        keys = []
        for page in paginator.paginate(Bucket=self.bucket, Prefix=prefix):
            for obj in page.get('Contents', []):
                keys.append(obj['Key'])
        
        return keys


class TestS3ConfigStore:
    """Tests for S3ConfigStore."""
    
    @pytest.fixture
    def mock_s3_client(self):
        """Create mock S3 client."""
        return Mock()
    
    @pytest.fixture
    def store(self, mock_s3_client):
        """Create store with mocked client."""
        store = S3ConfigStore("test-bucket")
        store._client = mock_s3_client
        return store
    
    # === get_config tests ===
    
    def test_get_config_success(self, store, mock_s3_client):
        """Test successful config retrieval."""
        # Arrange - mock the response
        config_data = {"name": "test", "version": "1.0"}
        mock_body = Mock()
        mock_body.read.return_value = json.dumps(config_data).encode('utf-8')
        mock_s3_client.get_object.return_value = {'Body': mock_body}
        
        # Act
        result = store.get_config("configs/app.json")
        
        # Assert
        mock_s3_client.get_object.assert_called_once_with(
            Bucket="test-bucket",
            Key="configs/app.json"
        )
        assert result == config_data
    
    def test_get_config_not_found(self, store, mock_s3_client):
        """Test handling of missing config."""
        # Arrange - simulate NoSuchKey error
        error_response = {'Error': {'Code': 'NoSuchKey', 'Message': 'Not found'}}
        mock_s3_client.get_object.side_effect = ClientError(error_response, 'GetObject')
        
        # Act & Assert
        with pytest.raises(FileNotFoundError, match="Config not found"):
            store.get_config("missing.json")
    
    def test_get_config_other_error(self, store, mock_s3_client):
        """Test handling of other S3 errors."""
        # Arrange
        error_response = {'Error': {'Code': 'AccessDenied', 'Message': 'Forbidden'}}
        mock_s3_client.get_object.side_effect = ClientError(error_response, 'GetObject')
        
        # Act & Assert
        with pytest.raises(ClientError):
            store.get_config("forbidden.json")
    
    # === put_config tests ===
    
    def test_put_config_success(self, store, mock_s3_client):
        """Test successful config storage."""
        # Arrange
        config_data = {"name": "test", "debug": True}
        
        # Act
        result = store.put_config("configs/new.json", config_data)
        
        # Assert
        assert result is True
        mock_s3_client.put_object.assert_called_once()
        
        # Verify the call arguments
        call_kwargs = mock_s3_client.put_object.call_args.kwargs
        assert call_kwargs['Bucket'] == "test-bucket"
        assert call_kwargs['Key'] == "configs/new.json"
        assert call_kwargs['ContentType'] == "application/json"
        
        # Verify content
        body = call_kwargs['Body'].decode('utf-8')
        assert json.loads(body) == config_data
    
    # === list_configs tests ===
    
    def test_list_configs(self, store, mock_s3_client):
        """Test listing configs with pagination."""
        # Arrange - mock paginator
        mock_paginator = Mock()
        mock_s3_client.get_paginator.return_value = mock_paginator
        
        # Simulate two pages of results
        mock_paginator.paginate.return_value = [
            {'Contents': [{'Key': 'config1.json'}, {'Key': 'config2.json'}]},
            {'Contents': [{'Key': 'config3.json'}]},
        ]
        
        # Act
        result = store.list_configs(prefix="configs/")
        
        # Assert
        mock_s3_client.get_paginator.assert_called_once_with('list_objects_v2')
        mock_paginator.paginate.assert_called_once_with(
            Bucket="test-bucket",
            Prefix="configs/"
        )
        assert result == ['config1.json', 'config2.json', 'config3.json']
    
    def test_list_configs_empty(self, store, mock_s3_client):
        """Test listing empty bucket/prefix."""
        mock_paginator = Mock()
        mock_s3_client.get_paginator.return_value = mock_paginator
        mock_paginator.paginate.return_value = [{}]  # No Contents key
        
        result = store.list_configs()
        
        assert result == []


# === Using patch decorator ===

class TestS3ConfigStoreWithPatch:
    """Tests using patch to mock boto3."""
    
    @patch('boto3.client')
    def test_lazy_client_creation(self, mock_boto_client):
        """Test that S3 client is created lazily."""
        mock_s3 = Mock()
        mock_boto_client.return_value = mock_s3
        
        store = S3ConfigStore("my-bucket", region="us-west-2")
        
        # Client not created yet
        mock_boto_client.assert_not_called()
        
        # Access s3 property
        _ = store.s3
        
        # Now client is created
        mock_boto_client.assert_called_once_with('s3', region_name='us-west-2')
    
    @patch('boto3.client')
    def test_full_workflow(self, mock_boto_client):
        """Test complete get/put workflow."""
        mock_s3 = Mock()
        mock_boto_client.return_value = mock_s3
        
        # Setup mock responses
        mock_body = Mock()
        mock_body.read.return_value = b'{"existing": "data"}'
        mock_s3.get_object.return_value = {'Body': mock_body}
        
        store = S3ConfigStore("config-bucket")
        
        # Get existing config
        config = store.get_config("app.json")
        assert config == {"existing": "data"}
        
        # Update and put
        config["new_key"] = "new_value"
        store.put_config("app.json", config)
        
        # Verify put was called
        mock_s3.put_object.assert_called_once()
```

**Key Points**:
- Mock the boto3 client, not individual AWS operations
- Use `Mock.return_value` for successful responses
- Use `Mock.side_effect` with `ClientError` for AWS errors
- Include the error response structure that boto3 uses
- Test pagination by returning multiple "pages"
- Use `call_args` to inspect how mocks were called

</details>

---

## Navigation

| Previous | Home | Next |
|----------|------|------|
| [Phase 4 Exercises](../phase-4/README.md) | [Main Roadmap](../../README.md) | - |

---

[⬆️ Back to Top](#phase-5-exercises-advanced-python--testing)
