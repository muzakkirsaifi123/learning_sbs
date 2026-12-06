# Phase 5: Advanced Python & Testing

**Duration:** 5 weeks  
**Prerequisites:** Phases 1-4 completed  
**Goal:** Master advanced Python patterns used in the workspace — custom Ansible modules, pytest testing, mocking strategies, CLI development, and async patterns.

[⬅️ Back to Roadmap](./README.md) | [📝 Phase 5 Exercises](./exercises/phase-5/README.md)

---

# 📚 TOPICS TO SEARCH & STUDY (Notebook Reference)

Before diving into the detailed content below, here are **all the topics** covered in this phase. Use this as a checklist to search online and write notes in your notebook. Each topic links to its exercise for practice!

## Week 1 Topics Checklist

### Ansible Fundamentals (Context) → [Exercise 5.1](./exercises/phase-5/README.md#exercise-51-basic-ansible-module)
- [ ] What is Ansible?
- [ ] Ansible playbooks
- [ ] Ansible roles
- [ ] Ansible inventory
- [ ] Ansible modules overview
- [ ] Built-in vs custom modules
- [ ] Ansible collections

### Custom Ansible Module Structure
- [ ] Module file location (library/ folder)
- [ ] Module shebang (#!/usr/bin/python)
- [ ] Module encoding declaration
- [ ] DOCUMENTATION string
- [ ] EXAMPLES string
- [ ] RETURN string
- [ ] Module options specification
- [ ] Required vs optional options
- [ ] Option types (str, int, bool, list, dict)
- [ ] Option choices
- [ ] Option defaults
- [ ] Option aliases

### AnsibleModule Class
- [ ] Importing from ansible.module_utils.basic
- [ ] AnsibleModule instantiation
- [ ] argument_spec parameter
- [ ] supports_check_mode parameter
- [ ] required_together parameter
- [ ] required_one_of parameter
- [ ] mutually_exclusive parameter
- [ ] module.params dictionary
- [ ] module.check_mode attribute
- [ ] module.exit_json() method
- [ ] module.fail_json() method
- [ ] module.warn() method

### Module Utils
- [ ] Creating module utilities
- [ ] module_utils folder structure
- [ ] Importing from module_utils
- [ ] Sharing code between modules
- [ ] Common patterns in module_utils

### Check Mode (Dry Run)
- [ ] What is check mode?
- [ ] supports_check_mode=True
- [ ] Testing check_mode in module
- [ ] Reporting what would change
- [ ] Idempotency in modules

## Week 2 Topics Checklist

### Pytest Fundamentals
- [ ] What is pytest?
- [ ] Installing pytest
- [ ] Test discovery rules
- [ ] Test file naming (test_*.py)
- [ ] Test function naming (test_*)
- [ ] Running pytest
- [ ] pytest command line options
- [ ] pytest.ini configuration
- [ ] pyproject.toml pytest config
- [ ] conftest.py files

### Writing Tests
- [ ] Simple assert statements
- [ ] Testing exceptions with pytest.raises
- [ ] Testing warnings with pytest.warns
- [ ] Approximate comparisons with pytest.approx
- [ ] Test output with capsys fixture
- [ ] Temporary directories with tmp_path fixture

### Test Organization
- [ ] Test file structure
- [ ] Test classes (class Test*)
- [ ] Test methods in classes
- [ ] Test isolation
- [ ] Setup and teardown
- [ ] setup_method/teardown_method
- [ ] setup_class/teardown_class

### Fixtures
- [ ] What are fixtures?
- [ ] @pytest.fixture decorator
- [ ] Fixture functions
- [ ] Using fixtures in tests
- [ ] Fixture scope (function, class, module, session)
- [ ] Fixture finalization (yield)
- [ ] conftest.py for shared fixtures
- [ ] Fixture dependencies
- [ ] autouse fixtures
- [ ] Parametrized fixtures

### Parametrization
- [ ] @pytest.mark.parametrize decorator
- [ ] Multiple parameter sets
- [ ] Parametrize with IDs
- [ ] Multiple parametrize decorators
- [ ] Parametrizing fixtures
- [ ] pytest.param for special cases

### Markers
- [ ] What are markers?
- [ ] Built-in markers
- [ ] @pytest.mark.skip
- [ ] @pytest.mark.skipif
- [ ] @pytest.mark.xfail
- [ ] Custom markers
- [ ] Registering markers
- [ ] Running tests by marker (-m flag)

### Pytest Plugins
- [ ] pytest-cov (coverage)
- [ ] pytest-mock (mocking)
- [ ] pytest-xdist (parallel)
- [ ] pytest-timeout
- [ ] pytest-env
- [ ] Installing plugins
- [ ] Plugin configuration

## Week 3 Topics Checklist

### Mocking Fundamentals
- [ ] What is mocking?
- [ ] Why mock?
- [ ] unittest.mock module
- [ ] Mock class
- [ ] MagicMock class
- [ ] Mock vs MagicMock
- [ ] Creating mock objects
- [ ] Mock attributes
- [ ] Mock return values
- [ ] Mock side effects

### pytest-mock
- [ ] mocker fixture
- [ ] mocker.patch()
- [ ] mocker.patch.object()
- [ ] mocker.Mock()
- [ ] mocker.MagicMock()
- [ ] mocker.spy()
- [ ] mocker.stub()
- [ ] Patch target strings
- [ ] Patching the right location

### Patching Strategies
- [ ] Where to patch (import path)
- [ ] Patching functions
- [ ] Patching methods
- [ ] Patching classes
- [ ] Patching properties (PropertyMock)
- [ ] Patching context managers
- [ ] Patching built-ins (open, etc.)
- [ ] Patch decorators
- [ ] Patch context managers

### Mock Assertions
- [ ] assert_called()
- [ ] assert_called_once()
- [ ] assert_called_with()
- [ ] assert_called_once_with()
- [ ] assert_any_call()
- [ ] assert_not_called()
- [ ] call_count attribute
- [ ] call_args attribute
- [ ] call_args_list attribute
- [ ] reset_mock()

### Advanced Mocking
- [ ] Mocking classes/constructors
- [ ] Mocking instance methods
- [ ] Mocking static methods
- [ ] Mocking async functions
- [ ] Mock chaining
- [ ] configure_mock() method
- [ ] spec and spec_set
- [ ] autospec
- [ ] create_autospec()

### Mocking External Services
- [ ] Mocking boto3 clients
- [ ] Mocking Kubernetes client
- [ ] Mocking HTTP requests (responses library)
- [ ] Mocking subprocess calls
- [ ] Mocking file operations
- [ ] moto library for AWS mocking
- [ ] Testing with fake data

## Week 4 Topics Checklist

### Click CLI Framework
- [ ] What is Click?
- [ ] Installing Click
- [ ] @click.command decorator
- [ ] Command function
- [ ] Running CLI commands
- [ ] CLI help text

### Click Options
- [ ] @click.option decorator
- [ ] Option names (--name, -n)
- [ ] required parameter
- [ ] default parameter
- [ ] type parameter
- [ ] help parameter
- [ ] Option types (str, int, float, bool)
- [ ] Choice type
- [ ] File type
- [ ] Path type
- [ ] Multiple values (multiple=True)
- [ ] Boolean flags (is_flag=True)
- [ ] Counting flags (count=True)
- [ ] Environment variable fallback (envvar)

### Click Arguments
- [ ] @click.argument decorator
- [ ] Required arguments
- [ ] Optional arguments
- [ ] Multiple arguments (nargs)
- [ ] Variadic arguments (nargs=-1)

### Command Groups
- [ ] @click.group decorator
- [ ] Adding commands to groups
- [ ] Nested groups
- [ ] Group invocation
- [ ] @click.pass_context decorator
- [ ] Context object
- [ ] Passing data between commands
- [ ] ctx.obj for shared state

### Click Output
- [ ] click.echo() function
- [ ] click.secho() - styled echo
- [ ] Colors (fg, bg parameters)
- [ ] Bold and underline
- [ ] click.style() function
- [ ] Progress bars (click.progressbar)
- [ ] Clearing screen

### Click Input
- [ ] click.prompt() function
- [ ] Password prompts (hide_input=True)
- [ ] click.confirm() function
- [ ] Default values in prompts
- [ ] Type conversion in prompts

### CLI Testing
- [ ] CliRunner class
- [ ] runner.invoke() method
- [ ] Testing exit codes
- [ ] Testing output
- [ ] Isolated filesystem
- [ ] Testing with input

## Week 5 Topics Checklist

### Context Managers
- [ ] What are context managers?
- [ ] with statement
- [ ] __enter__ and __exit__ methods
- [ ] @contextmanager decorator
- [ ] contextlib module
- [ ] yield in context managers
- [ ] Exception handling in context managers
- [ ] Nested context managers
- [ ] ExitStack for dynamic contexts
- [ ] suppress() context manager
- [ ] redirect_stdout/redirect_stderr
- [ ] Creating custom context managers

### Decorators
- [ ] What are decorators?
- [ ] Function decorators
- [ ] @decorator syntax
- [ ] Decorator functions
- [ ] functools.wraps
- [ ] Decorators with arguments
- [ ] Class decorators
- [ ] Decorator classes
- [ ] Chaining decorators
- [ ] Common decorator patterns
- [ ] Retry decorators
- [ ] Logging decorators
- [ ] Timing decorators
- [ ] Validation decorators

### Generators and Iterators
- [ ] What are iterators?
- [ ] Iterator protocol (__iter__, __next__)
- [ ] iter() and next() functions
- [ ] StopIteration exception
- [ ] What are generators?
- [ ] yield keyword
- [ ] Generator functions
- [ ] Generator expressions
- [ ] yield from statement
- [ ] Generator methods (send, throw, close)
- [ ] Lazy evaluation benefits
- [ ] Memory efficiency

### Async Programming Basics
- [ ] What is async programming?
- [ ] Concurrency vs parallelism
- [ ] asyncio module
- [ ] async def syntax
- [ ] await keyword
- [ ] Coroutines
- [ ] asyncio.run()
- [ ] asyncio.gather()
- [ ] asyncio.create_task()
- [ ] Async context managers (async with)
- [ ] Async iterators (async for)
- [ ] aiohttp for async HTTP
- [ ] When to use async

### Type Hints Advanced
- [ ] typing module in depth
- [ ] Generic types
- [ ] TypeVar
- [ ] Generic classes
- [ ] Callable type
- [ ] Protocol class
- [ ] @runtime_checkable
- [ ] Literal type
- [ ] TypedDict
- [ ] Final type
- [ ] ClassVar
- [ ] Type aliases
- [ ] NewType
- [ ] cast() function
- [ ] TYPE_CHECKING constant

### Dataclasses
- [ ] What are dataclasses?
- [ ] @dataclass decorator
- [ ] Field definitions
- [ ] Default values
- [ ] field() function
- [ ] default_factory
- [ ] __post_init__ method
- [ ] Frozen dataclasses
- [ ] Inheritance with dataclasses
- [ ] dataclasses.asdict()
- [ ] dataclasses.astuple()
- [ ] Comparison with namedtuple
- [ ] Comparison with attrs library

### Best Practices Summary
- [ ] Code organization
- [ ] Error handling patterns
- [ ] Logging best practices
- [ ] Configuration management
- [ ] Testing strategies
- [ ] Documentation
- [ ] Code review considerations
- [ ] Performance considerations
- [ ] Security considerations

---

# 📖 DETAILED CONTENT

The following sections provide in-depth explanations, code examples, and workspace-specific patterns for each topic listed above.

---

## Week 1: Custom Ansible Modules

### 1.1 Ansible Module Structure

The workspace includes custom Ansible modules in `env-config/library/`. Understanding their structure is essential.

```python
#!/usr/bin/python
# -*- coding: utf-8 -*-

DOCUMENTATION = r'''
---
module: aws_rds_control
short_description: Control AWS RDS instances
description:
    - Start, stop, or get status of RDS instances
    - Supports waiting for state transitions
options:
    db_instance_identifier:
        description: RDS instance identifier
        required: true
        type: str
    state:
        description: Desired state
        choices: ['started', 'stopped', 'status']
        default: status
        type: str
    wait:
        description: Wait for state transition
        default: true
        type: bool
    region:
        description: AWS region
        type: str
'''

EXAMPLES = r'''
- name: Stop RDS instance
  aws_rds_control:
    db_instance_identifier: my-database
    state: stopped
    wait: true
    region: eu-central-1

- name: Get RDS status
  aws_rds_control:
    db_instance_identifier: my-database
    state: status
  register: rds_status
'''

RETURN = r'''
status:
    description: Current RDS instance status
    type: str
    returned: always
    sample: available
endpoint:
    description: RDS endpoint address
    type: str
    returned: when available
'''

from ansible.module_utils.basic import AnsibleModule
from ansible.module_utils.common_aws import get_rds_client


def get_instance_status(client, db_id):
    """Get RDS instance status."""
    try:
        response = client.describe_db_instances(
            DBInstanceIdentifier=db_id
        )
        instances = response.get('DBInstances', [])
        if not instances:
            return None, None
        instance = instances[0]
        return instance['DBInstanceStatus'], instance.get('Endpoint', {}).get('Address')
    except client.exceptions.DBInstanceNotFoundFault:
        return None, None


def start_instance(client, db_id):
    """Start RDS instance."""
    client.start_db_instance(DBInstanceIdentifier=db_id)


def stop_instance(client, db_id):
    """Stop RDS instance."""
    client.stop_db_instance(DBInstanceIdentifier=db_id)


def wait_for_status(client, db_id, target_status, timeout=600):
    """Wait for instance to reach target status."""
    import time
    start = time.time()
    while time.time() - start < timeout:
        status, _ = get_instance_status(client, db_id)
        if status == target_status:
            return True
        time.sleep(30)
    return False


def main():
    """Main module entry point."""
    module = AnsibleModule(
        argument_spec=dict(
            db_instance_identifier=dict(type='str', required=True),
            state=dict(type='str', default='status', choices=['started', 'stopped', 'status']),
            wait=dict(type='bool', default=True),
            region=dict(type='str'),
        ),
        supports_check_mode=True
    )

    db_id = module.params['db_instance_identifier']
    state = module.params['state']
    wait = module.params['wait']
    region = module.params['region']

    try:
        client = get_rds_client(region)
        current_status, endpoint = get_instance_status(client, db_id)

        if current_status is None:
            module.fail_json(msg=f"RDS instance not found: {db_id}")

        result = {
            'changed': False,
            'status': current_status,
            'endpoint': endpoint
        }

        if state == 'status':
            module.exit_json(**result)

        if state == 'started' and current_status == 'stopped':
            if not module.check_mode:
                start_instance(client, db_id)
                if wait:
                    wait_for_status(client, db_id, 'available')
            result['changed'] = True
            result['status'] = 'available'

        elif state == 'stopped' and current_status == 'available':
            if not module.check_mode:
                stop_instance(client, db_id)
                if wait:
                    wait_for_status(client, db_id, 'stopped')
            result['changed'] = True
            result['status'] = 'stopped'

        module.exit_json(**result)

    except Exception as e:
        module.fail_json(msg=str(e))


if __name__ == '__main__':
    main()
```

### 1.2 Module Utilities

Shared utilities go in `module_utils/`:

```python
# module_utils/common_aws.py
import boto3
from botocore.exceptions import ClientError


def get_rds_client(region=None):
    """Get RDS client."""
    return boto3.client('rds', region_name=region)


def get_ec2_client(region=None):
    """Get EC2 client."""
    return boto3.client('ec2', region_name=region)


def get_eks_client(region=None):
    """Get EKS client."""
    return boto3.client('eks', region_name=region)


def handle_aws_error(func):
    """Decorator for AWS error handling."""
    def wrapper(*args, **kwargs):
        try:
            return func(*args, **kwargs)
        except ClientError as e:
            error_code = e.response['Error']['Code']
            error_msg = e.response['Error']['Message']
            raise AWSError(f"{error_code}: {error_msg}")
    return wrapper


class AWSError(Exception):
    """AWS operation error."""
    pass
```

### 1.3 Check Mode Support

Ansible's check mode (dry run) is crucial:

```python
def main():
    module = AnsibleModule(
        argument_spec=dict(
            name=dict(type='str', required=True),
            state=dict(type='str', choices=['present', 'absent']),
        ),
        supports_check_mode=True  # Enable check mode
    )

    # In check mode, report what would change without doing it
    if module.check_mode:
        # Determine if change would occur
        would_change = check_if_change_needed(module.params)
        module.exit_json(changed=would_change, msg="Check mode - no changes made")

    # Actually make changes
    result = make_changes(module.params)
    module.exit_json(**result)
```

---

## Week 2: Pytest Mastery

### 2.1 Test Organization

The workspace follows pytest best practices:

```
tests/
├── conftest.py           # Shared fixtures
├── unit/                 # Unit tests
│   ├── conftest.py
│   ├── test_config.py
│   └── test_component.py
├── integration/          # Integration tests
│   ├── conftest.py
│   └── test_deployment.py
└── fixtures/             # Test data
    ├── inventory.yaml
    └── config.json
```

### 2.2 Fixtures

Fixtures provide reusable test setup:

```python
# conftest.py
import pytest
from pathlib import Path
import tempfile
import shutil


@pytest.fixture
def sample_config():
    """Provide sample configuration dict."""
    return {
        'environment': 'test',
        'region': 'eu-central-1',
        'cluster': 'test-cluster',
        'components': {
            'istio': {'version': '1.20.0'},
            'cert-manager': {'version': '1.14.0'}
        }
    }


@pytest.fixture
def temp_dir():
    """Provide temporary directory, cleaned up after test."""
    path = Path(tempfile.mkdtemp())
    yield path
    shutil.rmtree(path)


@pytest.fixture
def config_file(temp_dir, sample_config):
    """Write sample config to temp file."""
    import yaml
    config_path = temp_dir / 'config.yaml'
    with open(config_path, 'w') as f:
        yaml.dump(sample_config, f)
    return config_path


@pytest.fixture(scope='module')
def kubernetes_client():
    """Module-scoped K8s client (expensive to create)."""
    from kubernetes import client, config
    config.load_kube_config()
    return client.CoreV1Api()


@pytest.fixture
def mock_aws(mocker):
    """Mock AWS clients."""
    mock_boto = mocker.patch('boto3.client')
    return mock_boto
```

### 2.3 Parametrized Tests

Test multiple scenarios efficiently:

```python
import pytest


@pytest.mark.parametrize("env,expected_url", [
    ('dev', 'https://dev.example.com'),
    ('staging', 'https://staging.example.com'),
    ('prod', 'https://example.com'),
])
def test_get_base_url(env, expected_url):
    """Test URL generation for different environments."""
    from myapp.config import get_base_url
    assert get_base_url(env) == expected_url


@pytest.mark.parametrize("input_value,expected", [
    (None, 'default'),
    ('', 'default'),
    ('custom', 'custom'),
    ('  spaced  ', 'spaced'),
])
def test_normalize_value(input_value, expected):
    """Test value normalization."""
    from myapp.utils import normalize_value
    assert normalize_value(input_value, default='default') == expected


# Multiple parameters
@pytest.mark.parametrize("namespace,component,expected_name", [
    ('default', 'nginx', 'default-nginx'),
    ('istio-system', 'istiod', 'istio-system-istiod'),
    ('', 'app', 'default-app'),  # Empty uses default
])
def test_resource_naming(namespace, component, expected_name):
    """Test Kubernetes resource naming."""
    from myapp.k8s import get_resource_name
    assert get_resource_name(namespace, component) == expected_name
```

### 2.4 Test Classes

Group related tests:

```python
import pytest


class TestConfigLoader:
    """Tests for ConfigLoader class."""

    @pytest.fixture
    def loader(self, temp_dir):
        """Create ConfigLoader instance."""
        from myapp.config import ConfigLoader
        return ConfigLoader(config_dir=temp_dir)

    def test_load_yaml(self, loader, temp_dir):
        """Test YAML config loading."""
        config_file = temp_dir / 'test.yaml'
        config_file.write_text('key: value\nnested:\n  item: 1')
        
        result = loader.load('test.yaml')
        
        assert result['key'] == 'value'
        assert result['nested']['item'] == 1

    def test_load_missing_file(self, loader):
        """Test handling of missing file."""
        with pytest.raises(FileNotFoundError):
            loader.load('nonexistent.yaml')

    def test_load_with_defaults(self, loader, temp_dir):
        """Test config loading with defaults."""
        config_file = temp_dir / 'partial.yaml'
        config_file.write_text('name: test')
        
        defaults = {'name': 'default', 'version': '1.0'}
        result = loader.load('partial.yaml', defaults=defaults)
        
        assert result['name'] == 'test'  # From file
        assert result['version'] == '1.0'  # From defaults


class TestComponentInstaller:
    """Tests for ComponentInstaller."""

    @pytest.fixture
    def installer(self, mocker):
        """Create installer with mocked dependencies."""
        from myapp.installer import ComponentInstaller
        
        mock_helm = mocker.Mock()
        mock_k8s = mocker.Mock()
        
        return ComponentInstaller(helm=mock_helm, kubernetes=mock_k8s)

    def test_install_success(self, installer):
        """Test successful installation."""
        installer.helm.upgrade.return_value = {'status': 'deployed'}
        
        result = installer.install('nginx', '1.25.0')
        
        assert result['status'] == 'deployed'
        installer.helm.upgrade.assert_called_once()

    def test_install_rollback_on_failure(self, installer):
        """Test rollback when installation fails."""
        installer.helm.upgrade.side_effect = Exception("Install failed")
        
        with pytest.raises(Exception):
            installer.install('nginx', '1.25.0')
        
        installer.helm.rollback.assert_called()
```

### 2.5 Markers and Skipping

Control test execution:

```python
import pytest
import os


# Skip based on condition
@pytest.mark.skipif(
    os.environ.get('CI') == 'true',
    reason="Skipped in CI environment"
)
def test_local_only_feature():
    """Test that only runs locally."""
    pass


# Custom markers (register in pytest.ini)
@pytest.mark.slow
def test_long_running_operation():
    """Slow test - run with pytest -m slow."""
    import time
    time.sleep(5)


@pytest.mark.integration
def test_database_connection():
    """Integration test - run with pytest -m integration."""
    pass


# Expected failures
@pytest.mark.xfail(reason="Known bug #123")
def test_known_broken_feature():
    """This test is expected to fail."""
    assert False


# Skip entirely
@pytest.mark.skip(reason="Not implemented yet")
def test_future_feature():
    """Placeholder for future test."""
    pass
```

---

## Week 3: Mocking Strategies

### 3.1 Basic Mocking with pytest-mock

```python
import pytest


def test_api_call(mocker):
    """Mock external API call."""
    # Mock the requests.get function
    mock_get = mocker.patch('myapp.client.requests.get')
    mock_get.return_value.status_code = 200
    mock_get.return_value.json.return_value = {'data': 'test'}
    
    from myapp.client import fetch_data
    result = fetch_data('https://api.example.com/data')
    
    assert result == {'data': 'test'}
    mock_get.assert_called_once_with('https://api.example.com/data')


def test_boto3_client(mocker):
    """Mock AWS boto3 client."""
    mock_client = mocker.Mock()
    mock_client.describe_instances.return_value = {
        'Reservations': [{
            'Instances': [{'InstanceId': 'i-123', 'State': {'Name': 'running'}}]
        }]
    }
    
    mocker.patch('boto3.client', return_value=mock_client)
    
    from myapp.aws import get_running_instances
    instances = get_running_instances()
    
    assert len(instances) == 1
    assert instances[0]['InstanceId'] == 'i-123'
```

### 3.2 Mocking Classes and Methods

```python
import pytest
from unittest.mock import MagicMock, PropertyMock


def test_kubernetes_client(mocker):
    """Mock Kubernetes client."""
    # Create mock pod
    mock_pod = MagicMock()
    mock_pod.metadata.name = 'test-pod'
    mock_pod.status.phase = 'Running'
    
    # Mock list_namespaced_pod
    mock_core_v1 = mocker.Mock()
    mock_core_v1.list_namespaced_pod.return_value.items = [mock_pod]
    
    # Patch the client creation
    mocker.patch('kubernetes.client.CoreV1Api', return_value=mock_core_v1)
    mocker.patch('kubernetes.config.load_kube_config')
    
    from myapp.k8s import list_pods
    pods = list_pods('default')
    
    assert len(pods) == 1
    assert pods[0].metadata.name == 'test-pod'


def test_mock_property(mocker):
    """Mock a property on a class."""
    from myapp.config import Config
    
    # Mock a property
    mocker.patch.object(
        Config,
        'environment',
        new_callable=PropertyMock,
        return_value='test'
    )
    
    config = Config({})
    assert config.environment == 'test'


def test_mock_context_manager(mocker):
    """Mock a context manager."""
    mock_file = mocker.mock_open(read_data='file content')
    mocker.patch('builtins.open', mock_file)
    
    with open('test.txt', 'r') as f:
        content = f.read()
    
    assert content == 'file content'
```

### 3.3 Workspace Mocking Patterns

```python
# From workspace test patterns
import pytest
from unittest.mock import MagicMock, patch, call


class TestHelmApi:
    """Tests for HelmApi class."""

    @pytest.fixture
    def mock_subprocess(self, mocker):
        """Mock subprocess.run."""
        mock = mocker.patch('subprocess.run')
        mock.return_value.returncode = 0
        mock.return_value.stdout = '[]'
        mock.return_value.stderr = ''
        return mock

    @pytest.fixture
    def helm_api(self, mock_subprocess):
        """Create HelmApi with mocked subprocess."""
        from myapp.helm import HelmApi
        return HelmApi(namespace='test')

    def test_list_releases(self, helm_api, mock_subprocess):
        """Test listing releases."""
        mock_subprocess.return_value.stdout = '[{"name": "nginx", "status": "deployed"}]'
        
        releases = helm_api.list_releases()
        
        assert len(releases) == 1
        assert releases[0]['name'] == 'nginx'
        
        # Verify correct command was called
        call_args = mock_subprocess.call_args[0][0]
        assert 'helm' in call_args
        assert 'list' in call_args
        assert '--output' in call_args
        assert 'json' in call_args

    def test_install_chart(self, helm_api, mock_subprocess):
        """Test chart installation."""
        mock_subprocess.return_value.stdout = '{"status": "deployed"}'
        
        result = helm_api.install('nginx', 'bitnami/nginx', version='1.25.0')
        
        assert result['status'] == 'deployed'
        
        # Verify install arguments
        call_args = mock_subprocess.call_args[0][0]
        assert 'install' in call_args
        assert 'nginx' in call_args
        assert 'bitnami/nginx' in call_args
        assert '--version' in call_args
        assert '1.25.0' in call_args


class TestKubernetesManager:
    """Tests for Kubernetes operations."""

    @pytest.fixture
    def mock_k8s_client(self, mocker):
        """Mock Kubernetes client."""
        mocker.patch('kubernetes.config.load_kube_config')
        
        mock_core = mocker.Mock()
        mocker.patch('kubernetes.client.CoreV1Api', return_value=mock_core)
        
        mock_apps = mocker.Mock()
        mocker.patch('kubernetes.client.AppsV1Api', return_value=mock_apps)
        
        return {'core': mock_core, 'apps': mock_apps}

    def test_list_pods(self, mock_k8s_client):
        """Test listing pods."""
        # Setup mock response
        mock_pod = MagicMock()
        mock_pod.metadata.name = 'test-pod'
        mock_pod.metadata.namespace = 'default'
        mock_pod.status.phase = 'Running'
        
        mock_k8s_client['core'].list_namespaced_pod.return_value.items = [mock_pod]
        
        from myapp.k8s import KubernetesManager
        k8s = KubernetesManager()
        pods = k8s.list_pods('default')
        
        assert len(pods) == 1
        mock_k8s_client['core'].list_namespaced_pod.assert_called_with('default')

    def test_create_namespace(self, mock_k8s_client):
        """Test namespace creation."""
        from myapp.k8s import KubernetesManager
        
        k8s = KubernetesManager()
        k8s.create_namespace('test-ns', labels={'env': 'test'})
        
        mock_k8s_client['core'].create_namespace.assert_called_once()
        call_args = mock_k8s_client['core'].create_namespace.call_args
        body = call_args[1]['body']
        assert body.metadata.name == 'test-ns'
        assert body.metadata.labels['env'] == 'test'
```

### 3.4 Mocking External Services

```python
import pytest
import responses
import requests


class TestExternalAPI:
    """Test external API interactions."""

    @responses.activate
    def test_fetch_from_api(self):
        """Mock HTTP responses."""
        responses.add(
            responses.GET,
            'https://api.example.com/data',
            json={'result': 'success'},
            status=200
        )
        
        response = requests.get('https://api.example.com/data')
        
        assert response.json()['result'] == 'success'

    @responses.activate
    def test_api_error_handling(self):
        """Test error response handling."""
        responses.add(
            responses.GET,
            'https://api.example.com/data',
            json={'error': 'Not found'},
            status=404
        )
        
        from myapp.client import APIClient
        client = APIClient('https://api.example.com')
        
        with pytest.raises(APIClient.NotFoundError):
            client.get('/data')

    @responses.activate
    def test_multiple_requests(self):
        """Test sequence of requests."""
        # First call returns pending
        responses.add(
            responses.GET,
            'https://api.example.com/status',
            json={'status': 'pending'},
            status=200
        )
        # Second call returns complete
        responses.add(
            responses.GET,
            'https://api.example.com/status',
            json={'status': 'complete'},
            status=200
        )
        
        from myapp.client import wait_for_completion
        result = wait_for_completion('https://api.example.com/status')
        
        assert result['status'] == 'complete'
        assert len(responses.calls) == 2
```

---

## Week 4: CLI Development

### 4.1 Click Framework Basics

The workspace uses Click for CLI tools:

```python
import click


@click.command()
@click.option('--name', '-n', required=True, help='Component name')
@click.option('--version', '-v', default='latest', help='Component version')
@click.option('--namespace', default='default', help='Kubernetes namespace')
@click.option('--dry-run', is_flag=True, help='Show what would be done')
@click.option('--verbose', is_flag=True, help='Enable verbose output')
def install(name, version, namespace, dry_run, verbose):
    """Install a platform component."""
    if verbose:
        click.echo(f"Installing {name} v{version} to {namespace}")
    
    if dry_run:
        click.echo("Dry run - no changes made")
        return
    
    # Installation logic
    click.echo(f"✓ Installed {name}")


if __name__ == '__main__':
    install()
```

### 4.2 Command Groups

Organize related commands:

```python
import click


@click.group()
@click.option('--config', '-c', type=click.Path(exists=True), help='Config file')
@click.pass_context
def cli(ctx, config):
    """Platform management CLI."""
    ctx.ensure_object(dict)
    if config:
        ctx.obj['config'] = load_config(config)


@cli.group()
def component():
    """Manage platform components."""
    pass


@component.command('install')
@click.argument('name')
@click.option('--version', '-v', default='latest')
@click.pass_context
def component_install(ctx, name, version):
    """Install a component."""
    config = ctx.obj.get('config', {})
    click.echo(f"Installing {name} v{version}")


@component.command('list')
@click.option('--namespace', '-n', default='default')
def component_list(namespace):
    """List installed components."""
    click.echo(f"Components in {namespace}:")


@component.command('uninstall')
@click.argument('name')
@click.option('--force', is_flag=True, help='Force uninstall')
@click.confirmation_option(prompt='Are you sure?')
def component_uninstall(name, force):
    """Uninstall a component."""
    click.echo(f"Uninstalling {name}")


@cli.group()
def cluster():
    """Manage Kubernetes clusters."""
    pass


@cluster.command('status')
@click.argument('cluster_name')
def cluster_status(cluster_name):
    """Get cluster status."""
    click.echo(f"Status of {cluster_name}")


# Entry point
if __name__ == '__main__':
    cli()
```

### 4.3 Advanced Click Features

```python
import click
from pathlib import Path


# Custom parameter types
class EnvironmentType(click.ParamType):
    """Custom type for environment validation."""
    name = 'environment'
    VALID = ['dev', 'staging', 'prod']

    def convert(self, value, param, ctx):
        if value.lower() not in self.VALID:
            self.fail(f"Invalid environment: {value}. Must be one of {self.VALID}")
        return value.lower()


ENVIRONMENT = EnvironmentType()


@click.command()
@click.option('--env', type=ENVIRONMENT, required=True, help='Target environment')
def deploy(env):
    """Deploy to environment."""
    click.echo(f"Deploying to {env}")


# File handling
@click.command()
@click.option('--input', '-i', type=click.File('r'), help='Input file')
@click.option('--output', '-o', type=click.File('w'), default='-', help='Output file')
def process(input, output):
    """Process input file."""
    data = input.read()
    output.write(data.upper())


# Progress bars
@click.command()
@click.argument('items', nargs=-1)
def process_items(items):
    """Process multiple items with progress bar."""
    with click.progressbar(items, label='Processing') as bar:
        for item in bar:
            # Process item
            import time
            time.sleep(0.1)


# Styled output
@click.command()
def status():
    """Show status with colors."""
    click.secho("✓ Healthy", fg='green', bold=True)
    click.secho("⚠ Warning", fg='yellow')
    click.secho("✗ Error", fg='red', bold=True)
    
    # With echo
    click.echo(click.style("Info: ", fg='blue') + "Some information")


# Interactive prompts
@click.command()
def configure():
    """Interactive configuration."""
    name = click.prompt('Project name')
    env = click.prompt('Environment', type=click.Choice(['dev', 'prod']), default='dev')
    secret = click.prompt('API Key', hide_input=True)
    
    if click.confirm('Save configuration?'):
        click.echo(f"Saved: {name} ({env})")
```

### 4.4 Testing CLI Commands

```python
import pytest
from click.testing import CliRunner


class TestCLI:
    """Test CLI commands."""

    @pytest.fixture
    def runner(self):
        """Create CLI test runner."""
        return CliRunner()

    def test_install_command(self, runner):
        """Test install command."""
        from myapp.cli import install
        
        result = runner.invoke(install, ['--name', 'nginx', '--version', '1.25.0'])
        
        assert result.exit_code == 0
        assert 'nginx' in result.output

    def test_install_dry_run(self, runner):
        """Test dry run mode."""
        from myapp.cli import install
        
        result = runner.invoke(install, ['--name', 'nginx', '--dry-run'])
        
        assert result.exit_code == 0
        assert 'Dry run' in result.output

    def test_missing_required_option(self, runner):
        """Test missing required option."""
        from myapp.cli import install
        
        result = runner.invoke(install, [])
        
        assert result.exit_code != 0
        assert 'Missing option' in result.output

    def test_command_group(self, runner):
        """Test command group."""
        from myapp.cli import cli
        
        # Test subcommand
        result = runner.invoke(cli, ['component', 'list', '--namespace', 'istio-system'])
        
        assert result.exit_code == 0
        assert 'istio-system' in result.output

    def test_with_config_file(self, runner, temp_dir):
        """Test with config file."""
        config_file = temp_dir / 'config.yaml'
        config_file.write_text('environment: test\n')
        
        from myapp.cli import cli
        
        result = runner.invoke(cli, ['--config', str(config_file), 'status'])
        
        assert result.exit_code == 0
```

---

## Week 5: Advanced Patterns

### 5.1 Context Managers

```python
from contextlib import contextmanager
import tempfile
import os


@contextmanager
def temporary_env(**env_vars):
    """Temporarily set environment variables."""
    original = {}
    for key, value in env_vars.items():
        original[key] = os.environ.get(key)
        os.environ[key] = value
    
    try:
        yield
    finally:
        for key, orig_value in original.items():
            if orig_value is None:
                os.environ.pop(key, None)
            else:
                os.environ[key] = orig_value


# Usage
with temporary_env(AWS_REGION='us-west-2', LOG_LEVEL='DEBUG'):
    # Environment variables are set
    print(os.environ['AWS_REGION'])
# Original values restored


@contextmanager
def kubernetes_port_forward(pod: str, local_port: int, remote_port: int):
    """Context manager for kubectl port-forward."""
    import subprocess
    
    process = subprocess.Popen([
        'kubectl', 'port-forward', pod, f'{local_port}:{remote_port}'
    ])
    
    try:
        import time
        time.sleep(2)  # Wait for port-forward to establish
        yield local_port
    finally:
        process.terminate()
        process.wait()


# Usage
with kubernetes_port_forward('postgres-0', 5432, 5432) as port:
    # Connect to database on localhost:5432
    pass
```

### 5.2 Decorators

```python
import functools
import time
import logging

logger = logging.getLogger(__name__)


def retry(max_attempts: int = 3, delay: float = 1.0, exceptions: tuple = (Exception,)):
    """Retry decorator with exponential backoff."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    last_exception = e
                    if attempt < max_attempts - 1:
                        sleep_time = delay * (2 ** attempt)
                        logger.warning(f"Attempt {attempt + 1} failed, retrying in {sleep_time}s")
                        time.sleep(sleep_time)
            raise last_exception
        return wrapper
    return decorator


# Usage
@retry(max_attempts=5, delay=2.0, exceptions=(ConnectionError, TimeoutError))
def fetch_data(url):
    """Fetch data with automatic retry."""
    import requests
    return requests.get(url, timeout=10).json()


def log_calls(logger=None):
    """Decorator to log function calls."""
    def decorator(func):
        nonlocal logger
        if logger is None:
            logger = logging.getLogger(func.__module__)
        
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            logger.info(f"Calling {func.__name__}")
            try:
                result = func(*args, **kwargs)
                logger.info(f"{func.__name__} completed successfully")
                return result
            except Exception as e:
                logger.error(f"{func.__name__} failed: {e}")
                raise
        return wrapper
    return decorator


def validate_params(**validators):
    """Decorator to validate function parameters."""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for param_name, validator in validators.items():
                if param_name in kwargs:
                    value = kwargs[param_name]
                    if not validator(value):
                        raise ValueError(f"Invalid value for {param_name}: {value}")
            return func(*args, **kwargs)
        return wrapper
    return decorator


# Usage
@validate_params(
    namespace=lambda x: x and not x.startswith('-'),
    replicas=lambda x: isinstance(x, int) and x > 0
)
def scale_deployment(name: str, namespace: str, replicas: int):
    """Scale a deployment."""
    pass
```

### 5.3 Async Patterns

```python
import asyncio
from typing import List


async def fetch_pod_status(namespace: str) -> dict:
    """Async function to fetch pod status."""
    # Simulate async API call
    await asyncio.sleep(0.1)
    return {'namespace': namespace, 'pods': 5, 'ready': 5}


async def fetch_all_namespaces(namespaces: List[str]) -> List[dict]:
    """Fetch status for multiple namespaces concurrently."""
    tasks = [fetch_pod_status(ns) for ns in namespaces]
    return await asyncio.gather(*tasks)


# Usage
async def main():
    namespaces = ['default', 'istio-system', 'monitoring', 'logging']
    results = await fetch_all_namespaces(namespaces)
    for result in results:
        print(f"{result['namespace']}: {result['ready']}/{result['pods']} ready")


# Run async code
asyncio.run(main())


# Async context manager
class AsyncKubernetesClient:
    """Async Kubernetes client."""
    
    async def __aenter__(self):
        """Async context entry."""
        await self._connect()
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        """Async context exit."""
        await self._disconnect()
    
    async def _connect(self):
        """Establish connection."""
        await asyncio.sleep(0.1)
    
    async def _disconnect(self):
        """Close connection."""
        await asyncio.sleep(0.1)
    
    async def list_pods(self, namespace: str) -> List[str]:
        """List pods asynchronously."""
        await asyncio.sleep(0.1)
        return ['pod-1', 'pod-2', 'pod-3']


# Usage
async def use_client():
    async with AsyncKubernetesClient() as client:
        pods = await client.list_pods('default')
        print(pods)
```

### 5.4 Type Hints and Protocols

```python
from typing import Protocol, TypeVar, Generic, Optional, List, Dict, Any
from dataclasses import dataclass


# Protocol for type checking
class Installable(Protocol):
    """Protocol for installable components."""
    
    name: str
    version: str
    
    def install(self) -> bool:
        ...
    
    def uninstall(self) -> bool:
        ...


def deploy_components(components: List[Installable]) -> Dict[str, bool]:
    """Deploy any components that implement Installable."""
    results = {}
    for component in components:
        results[component.name] = component.install()
    return results


# Generic types
T = TypeVar('T')


class Repository(Generic[T]):
    """Generic repository pattern."""
    
    def __init__(self):
        self._items: Dict[str, T] = {}
    
    def get(self, id: str) -> Optional[T]:
        return self._items.get(id)
    
    def save(self, id: str, item: T) -> None:
        self._items[id] = item
    
    def delete(self, id: str) -> bool:
        if id in self._items:
            del self._items[id]
            return True
        return False
    
    def list_all(self) -> List[T]:
        return list(self._items.values())


# Dataclasses for clean data structures
@dataclass
class ComponentConfig:
    """Configuration for a component."""
    name: str
    version: str
    namespace: str = 'default'
    values: Dict[str, Any] = None
    
    def __post_init__(self):
        if self.values is None:
            self.values = {}


@dataclass
class DeploymentResult:
    """Result of a deployment operation."""
    success: bool
    component: str
    version: str
    message: str = ''
    duration_seconds: float = 0.0


# Usage
config = ComponentConfig(
    name='istio',
    version='1.20.0',
    namespace='istio-system',
    values={'pilot.resources.requests.cpu': '500m'}
)
```

---

## Practice Exercises

### Exercise 1: Custom Ansible Module
Create a module `kubectl_resource` that:
- Gets/creates/deletes Kubernetes resources
- Supports check mode
- Returns resource status
- Handles common errors gracefully

### Exercise 2: Comprehensive Test Suite
Write tests for a `ConfigLoader` class:
- Unit tests with mocked file system
- Parametrized tests for different config formats
- Integration tests with real files
- Error handling tests

### Exercise 3: CLI Application
Build a CLI tool using Click that:
- Has command groups (component, cluster, config)
- Supports config file and environment variables
- Includes progress bars and colored output
- Has comprehensive help text

### Exercise 4: Async Data Fetcher
Create an async data fetcher that:
- Fetches data from multiple endpoints concurrently
- Implements retry logic with backoff
- Uses connection pooling
- Handles timeouts gracefully

---

## Key Takeaways

1. **Ansible modules** follow strict conventions - documentation, check mode, proper exit
2. **Pytest** provides powerful fixtures, parametrization, and markers
3. **Mocking** isolates tests from external dependencies
4. **Click** makes building professional CLIs straightforward
5. **Context managers and decorators** enable clean, reusable patterns
6. **Type hints** improve code quality and IDE support

---

## Congratulations!

You've completed the Python learning roadmap. You now have the knowledge to:

- Read and write Python code following workspace conventions
- Work with YAML, JSON, and Jinja2 templates
- Build classes using OOP principles and design patterns
- Interact with AWS, Kubernetes, Helm, and GitLab APIs
- Write comprehensive tests with pytest
- Build professional CLI tools

**Next Steps:**
1. Practice by contributing to the workspace codebase
2. Review existing code using these patterns
3. Build small tools to automate your daily tasks
4. Share knowledge with your team

---

**File References**

| File | Location/Context | Role |
|------|------------------|------|
| `env-config/library/aws/aws_rds.py` | module | Ansible module for RDS |
| `env-config/library/module_utils/common_aws.py` | utilities | Shared AWS utilities |
| `sbcp-platform-utils/sbcp_platform_utils/helm/helm_api.py` | class `HelmApi` | Helm CLI wrapper |
| `env-config/tests/validate_inventory.py` | tests | Inventory validation tests |
| `tools/sbcp-env-setup/test/` | directory | Test organization example |


---

# 🎓 BEGINNER / INTERMEDIATE / ADVANCED EXAMPLES

The following sections provide three levels of examples for each topic covered in Phase 5. This allows you to progressively deepen your understanding without searching the internet.

---

## Pytest Testing - Three Level Examples

### 🟢 Beginner Level - Basic Tests

```python
# WHAT IS PYTEST?
# pytest is Python's most popular testing framework
# It makes writing and running tests easy

# TEST FILE: test_calculator.py
# Test files must start with "test_" or end with "_test.py"

# Simple function to test
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

# BASIC TESTS
# Test functions must start with "test_"

def test_add():
    """Test addition."""
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
    assert add(0, 0) == 0

def test_subtract():
    """Test subtraction."""
    assert subtract(5, 3) == 2
    assert subtract(1, 1) == 0

# RUN TESTS
# From command line:
# pytest                    # Run all tests
# pytest test_calculator.py # Run specific file
# pytest -v                 # Verbose output
# pytest -v test_calculator.py::test_add  # Run specific test

# TESTING EXCEPTIONS
def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

import pytest

def test_divide_by_zero():
    """Test that division by zero raises ValueError."""
    with pytest.raises(ValueError):
        divide(10, 0)
    
    # Check the error message
    with pytest.raises(ValueError, match="Cannot divide by zero"):
        divide(10, 0)

# TESTING MULTIPLE VALUES
def test_add_multiple():
    """Test add with multiple inputs."""
    test_cases = [
        (1, 2, 3),
        (-1, 1, 0),
        (0, 0, 0),
        (100, 200, 300),
    ]
    
    for a, b, expected in test_cases:
        assert add(a, b) == expected

# ORGANIZING TESTS IN CLASSES
class TestCalculator:
    """Group related tests in a class."""
    
    def test_add(self):
        assert add(2, 3) == 5
    
    def test_subtract(self):
        assert subtract(5, 3) == 2
    
    def test_divide(self):
        assert divide(10, 2) == 5
```

### 🟡 Intermediate Level - Fixtures and Parametrization

```python
import pytest
from pathlib import Path
from typing import Dict, List

# FIXTURES - Setup/teardown for tests
# Fixtures provide test data or resources

@pytest.fixture
def sample_config() -> Dict:
    """Fixture that provides sample config."""
    return {
        'name': 'nginx',
        'version': '1.25.0',
        'replicas': 3
    }

def test_config_name(sample_config):
    """Test using the sample_config fixture."""
    # sample_config is automatically injected
    assert sample_config['name'] == 'nginx'

def test_config_replicas(sample_config):
    """Another test using same fixture."""
    assert sample_config['replicas'] == 3

# FIXTURE WITH TEARDOWN (yield)
@pytest.fixture
def temp_file(tmp_path):
    """Create temp file, cleanup after test."""
    # Setup
    file_path = tmp_path / "test_config.yml"
    file_path.write_text("name: test")
    
    yield file_path  # Test runs here
    
    # Teardown (runs after test, even if test fails)
    if file_path.exists():
        file_path.unlink()

def test_read_temp_file(temp_file):
    """Test using temp file."""
    content = temp_file.read_text()
    assert "name: test" in content

# FIXTURE SCOPES
@pytest.fixture(scope="function")  # Default - runs for each test
def function_fixture():
    return "function"

@pytest.fixture(scope="class")  # Runs once per test class
def class_fixture():
    return "class"

@pytest.fixture(scope="module")  # Runs once per module
def module_fixture():
    return "module"

@pytest.fixture(scope="session")  # Runs once per test session
def session_fixture():
    return "session"

# PARAMETRIZATION - Run test with multiple inputs
@pytest.mark.parametrize("a, b, expected", [
    (1, 2, 3),
    (-1, 1, 0),
    (0, 0, 0),
    (100, 200, 300),
])
def test_add_parametrized(a, b, expected):
    """Test add with multiple parameter sets."""
    assert add(a, b) == expected

# PARAMETRIZE WITH IDS
@pytest.mark.parametrize("input_str, expected", [
    ("nginx", True),
    ("", False),
    (None, False),
], ids=["valid_name", "empty_string", "none_value"])
def test_is_valid_name(input_str, expected):
    """Test with named parameter sets."""
    result = bool(input_str)
    assert result == expected

# MARKERS - Skip, xfail, custom marks
@pytest.mark.skip(reason="Not implemented yet")
def test_future_feature():
    pass

@pytest.mark.skipif(True, reason="Only run in CI")
def test_ci_only():
    pass

@pytest.mark.xfail(reason="Known bug #123")
def test_known_bug():
    assert False  # Expected to fail

# Custom marker (register in pytest.ini or pyproject.toml)
@pytest.mark.slow
def test_slow_operation():
    """Slow test - run with: pytest -m slow"""
    import time
    time.sleep(1)

# CONFTEST.PY - Shared fixtures
# Create conftest.py in your test directory
# Fixtures defined there are available to all tests in that directory

# conftest.py:
"""
import pytest

@pytest.fixture
def shared_fixture():
    return "shared data"

@pytest.fixture(autouse=True)  # Runs for every test automatically
def setup_logging():
    import logging
    logging.basicConfig(level=logging.DEBUG)
"""

# TESTING OUTPUT (capsys fixture)
def test_print_output(capsys):
    """Test what a function prints."""
    print("Hello, World!")
    
    captured = capsys.readouterr()
    assert captured.out == "Hello, World!\n"

# TESTING LOGGING (caplog fixture)
import logging

def test_logging(caplog):
    """Test log messages."""
    logger = logging.getLogger(__name__)
    
    with caplog.at_level(logging.INFO):
        logger.info("Test message")
    
    assert "Test message" in caplog.text
```

### 🔴 Advanced Level - Mocking and Production Test Patterns

```python
import pytest
from unittest.mock import Mock, MagicMock, patch, PropertyMock
from typing import Dict, Any, List
from dataclasses import dataclass
import json

# BASIC MOCKING

def test_mock_basics():
    """Basic mock usage."""
    # Create a mock
    mock = Mock()
    
    # Configure return value
    mock.some_method.return_value = 42
    assert mock.some_method() == 42
    
    # Configure side effect (exception)
    mock.failing_method.side_effect = ValueError("Error!")
    with pytest.raises(ValueError):
        mock.failing_method()
    
    # Configure side effect (callable)
    mock.double.side_effect = lambda x: x * 2
    assert mock.double(5) == 10

# PATCHING WITH PYTEST-MOCK

def test_with_mocker(mocker):
    """Use mocker fixture from pytest-mock."""
    # Patch a module-level function
    mock_open = mocker.patch('builtins.open')
    mock_open.return_value.__enter__.return_value.read.return_value = "file content"
    
    with open('any_file.txt') as f:
        content = f.read()
    
    assert content == "file content"

# PATCHING THE RIGHT LOCATION

# If your code has: from module import function
# You patch where it's USED, not where it's defined

# module_a.py:
# def get_data():
#     return "real data"

# module_b.py:
# from module_a import get_data
# def process():
#     return get_data()

def test_patch_location(mocker):
    """Patch where the function is used."""
    # Wrong: mocker.patch('module_a.get_data')
    # Right: mocker.patch('module_b.get_data')
    pass

# MOCK ASSERTIONS

def test_mock_assertions():
    """Check how mock was called."""
    mock = Mock()
    
    # Call the mock
    mock.method(1, 2, key='value')
    mock.method(3, 4)
    
    # Assertions
    mock.method.assert_called()                # Was called at least once
    mock.method.assert_called_once()           # Fails! Called twice
    mock.method.assert_called_with(3, 4)       # Last call args
    mock.method.assert_any_call(1, 2, key='value')  # Any call had these args
    
    # Check call count
    assert mock.method.call_count == 2
    
    # Check all calls
    from unittest.mock import call
    mock.method.assert_has_calls([
        call(1, 2, key='value'),
        call(3, 4)
    ])

# SPEC AND AUTOSPEC

class RealService:
    def fetch_data(self, item_id: int) -> Dict:
        pass
    
    def save_data(self, data: Dict) -> bool:
        pass

def test_with_spec():
    """Mock with spec catches typos."""
    mock = Mock(spec=RealService)
    
    mock.fetch_data.return_value = {'id': 1}
    assert mock.fetch_data(1) == {'id': 1}
    
    # This would fail - method doesn't exist on RealService:
    # mock.fetch_dat(1)  # AttributeError!

def test_with_autospec(mocker):
    """Autospec also checks argument signatures."""
    mock = mocker.create_autospec(RealService)
    
    mock.fetch_data.return_value = {'id': 1}
    
    # This works
    mock.fetch_data(1)
    
    # This would fail - wrong number of args:
    # mock.fetch_data(1, 2, 3)  # TypeError!

# MOCKING CLASSES

class DatabaseClient:
    def __init__(self, connection_string: str):
        self.connection_string = connection_string
    
    def query(self, sql: str) -> List[Dict]:
        # Real database query
        pass

def test_mock_class(mocker):
    """Mock a class."""
    # Patch the class itself
    MockClient = mocker.patch('__main__.DatabaseClient')
    
    # Configure the instance that will be created
    mock_instance = MockClient.return_value
    mock_instance.query.return_value = [{'id': 1}]
    
    # Code that creates the client
    client = DatabaseClient("postgresql://...")
    result = client.query("SELECT * FROM users")
    
    assert result == [{'id': 1}]
    mock_instance.query.assert_called_once_with("SELECT * FROM users")

# MOCKING PROPERTIES

class Config:
    @property
    def environment(self) -> str:
        return "production"

def test_mock_property(mocker):
    """Mock a property."""
    mocker.patch.object(
        Config,
        'environment',
        new_callable=PropertyMock,
        return_value='testing'
    )
    
    config = Config()
    assert config.environment == 'testing'

# MOCKING CONTEXT MANAGERS

def test_mock_context_manager(mocker):
    """Mock a context manager."""
    mock_open = mocker.patch('builtins.open')
    mock_file = MagicMock()
    mock_file.read.return_value = '{"key": "value"}'
    mock_open.return_value.__enter__.return_value = mock_file
    
    with open('config.json') as f:
        data = json.loads(f.read())
    
    assert data == {'key': 'value'}

# MOCKING BOTO3

def test_mock_boto3(mocker):
    """Mock AWS boto3 client."""
    # Mock the client
    mock_s3 = mocker.patch('boto3.client')
    mock_client = mock_s3.return_value
    
    # Configure responses
    mock_client.list_buckets.return_value = {
        'Buckets': [{'Name': 'test-bucket'}]
    }
    
    mock_client.get_object.return_value = {
        'Body': MagicMock(read=lambda: b'{"data": "test"}')
    }
    
    # Test your code that uses boto3
    import boto3
    client = boto3.client('s3')
    buckets = client.list_buckets()
    
    assert len(buckets['Buckets']) == 1

# MOCKING KUBERNETES CLIENT

def test_mock_kubernetes(mocker):
    """Mock Kubernetes client."""
    # Mock config loading
    mocker.patch('kubernetes.config.load_kube_config')
    
    # Mock the API
    mock_api = mocker.patch('kubernetes.client.CoreV1Api')
    mock_instance = mock_api.return_value
    
    # Configure pod list response
    mock_pod = MagicMock()
    mock_pod.metadata.name = 'nginx-pod'
    mock_pod.status.phase = 'Running'
    
    mock_instance.list_namespaced_pod.return_value.items = [mock_pod]

# FIXTURE FACTORIES

@pytest.fixture
def make_config():
    """Factory fixture for creating configs."""
    def _make_config(name: str = 'default', **overrides) -> Dict:
        config = {
            'name': name,
            'version': '1.0.0',
            'replicas': 1,
        }
        config.update(overrides)
        return config
    
    return _make_config

def test_with_factory(make_config):
    """Use factory fixture."""
    config1 = make_config('nginx', replicas=3)
    config2 = make_config('redis', version='7.0')
    
    assert config1['name'] == 'nginx'
    assert config1['replicas'] == 3
    assert config2['version'] == '7.0'

# ASYNC TEST SUPPORT

import asyncio

@pytest.fixture
def event_loop():
    """Create event loop for async tests."""
    loop = asyncio.new_event_loop()
    yield loop
    loop.close()

@pytest.mark.asyncio
async def test_async_function():
    """Test async code."""
    async def async_add(a, b):
        await asyncio.sleep(0.1)
        return a + b
    
    result = await async_add(2, 3)
    assert result == 5

# TEST COVERAGE
# Run with: pytest --cov=mymodule --cov-report=html
# View report in htmlcov/index.html
```

---

## Custom Ansible Modules - Three Level Examples

### 🟢 Beginner Level - Basic Module Structure

```python
#!/usr/bin/python
# -*- coding: utf-8 -*-

# ANSIBLE MODULE: library/my_module.py

# DOCUMENTATION - Required for ansible-doc
DOCUMENTATION = '''
---
module: my_module
short_description: A simple example module
description:
    - This module demonstrates basic Ansible module structure
    - It creates a file with specified content
version_added: "1.0"
author: "Your Name"
options:
    path:
        description:
            - Path to the file to create
        required: true
        type: str
    content:
        description:
            - Content to write to the file
        required: false
        type: str
        default: ""
    state:
        description:
            - Whether the file should exist
        required: false
        type: str
        choices: ['present', 'absent']
        default: 'present'
'''

EXAMPLES = '''
# Create a file with content
- name: Create config file
  my_module:
    path: /tmp/config.txt
    content: "Hello, World!"

# Delete a file
- name: Remove config file
  my_module:
    path: /tmp/config.txt
    state: absent
'''

RETURN = '''
path:
    description: Path to the file
    returned: always
    type: str
changed:
    description: Whether the file was changed
    returned: always
    type: bool
'''

from ansible.module_utils.basic import AnsibleModule
import os

def main():
    # Define module arguments
    module_args = dict(
        path=dict(type='str', required=True),
        content=dict(type='str', required=False, default=''),
        state=dict(type='str', required=False, default='present',
                   choices=['present', 'absent']),
    )
    
    # Create module instance
    module = AnsibleModule(
        argument_spec=module_args,
        supports_check_mode=True
    )
    
    # Get parameters
    path = module.params['path']
    content = module.params['content']
    state = module.params['state']
    
    # Track if we made changes
    changed = False
    
    # Handle state=absent (delete file)
    if state == 'absent':
        if os.path.exists(path):
            if not module.check_mode:
                os.remove(path)
            changed = True
    
    # Handle state=present (create/update file)
    else:
        # Check if file needs to be created/updated
        needs_update = False
        if not os.path.exists(path):
            needs_update = True
        else:
            with open(path, 'r') as f:
                if f.read() != content:
                    needs_update = True
        
        if needs_update:
            if not module.check_mode:
                with open(path, 'w') as f:
                    f.write(content)
            changed = True
    
    # Return result
    module.exit_json(
        changed=changed,
        path=path
    )

if __name__ == '__main__':
    main()
```

### 🟡 Intermediate Level - Module Utils and Error Handling

```python
#!/usr/bin/python
# -*- coding: utf-8 -*-

# ANSIBLE MODULE: library/component_deploy.py

DOCUMENTATION = '''
---
module: component_deploy
short_description: Deploy a platform component
description:
    - Deploy a component using the specified method
    - Supports helm, docker, or kubectl
options:
    name:
        description: Component name
        required: true
        type: str
    version:
        description: Component version
        required: true
        type: str
    method:
        description: Deployment method
        required: false
        type: str
        choices: ['helm', 'docker', 'kubectl']
        default: 'helm'
    namespace:
        description: Kubernetes namespace
        required: false
        type: str
        default: 'default'
    values:
        description: Helm values dictionary
        required: false
        type: dict
        default: {}
    wait:
        description: Wait for deployment to complete
        required: false
        type: bool
        default: true
    timeout:
        description: Timeout in seconds
        required: false
        type: int
        default: 300
'''

EXAMPLES = '''
- name: Deploy nginx using helm
  component_deploy:
    name: nginx
    version: "1.25.0"
    method: helm
    namespace: web
    values:
      replicas: 3
      service:
        type: LoadBalancer
    wait: true
    timeout: 600
'''

RETURN = '''
name:
    description: Component name
    returned: always
    type: str
status:
    description: Deployment status
    returned: always
    type: str
'''

from ansible.module_utils.basic import AnsibleModule

# Import from module_utils (create module_utils/component_utils.py)
# from ansible.module_utils.component_utils import ComponentDeployer

import subprocess
import json
import time

class ComponentDeployer:
    """Deploy components using various methods."""
    
    def __init__(self, module: AnsibleModule):
        self.module = module
    
    def deploy_helm(self, name: str, version: str, namespace: str, 
                    values: dict, wait: bool, timeout: int) -> dict:
        """Deploy using Helm."""
        cmd = [
            'helm', 'upgrade', '--install', name,
            f'{name}/{name}',  # Assuming chart name matches
            '--namespace', namespace,
            '--version', version,
            '--create-namespace',
        ]
        
        if wait:
            cmd.extend(['--wait', '--timeout', f'{timeout}s'])
        
        # Add values as --set arguments
        for key, value in self._flatten_dict(values).items():
            cmd.extend(['--set', f'{key}={value}'])
        
        rc, stdout, stderr = self.module.run_command(cmd)
        
        if rc != 0:
            return {'success': False, 'error': stderr}
        
        return {'success': True, 'output': stdout}
    
    def _flatten_dict(self, d: dict, parent_key: str = '') -> dict:
        """Flatten nested dict for Helm --set syntax."""
        items = []
        for k, v in d.items():
            new_key = f'{parent_key}.{k}' if parent_key else k
            if isinstance(v, dict):
                items.extend(self._flatten_dict(v, new_key).items())
            else:
                items.append((new_key, v))
        return dict(items)

def main():
    module_args = dict(
        name=dict(type='str', required=True),
        version=dict(type='str', required=True),
        method=dict(type='str', required=False, default='helm',
                    choices=['helm', 'docker', 'kubectl']),
        namespace=dict(type='str', required=False, default='default'),
        values=dict(type='dict', required=False, default={}),
        wait=dict(type='bool', required=False, default=True),
        timeout=dict(type='int', required=False, default=300),
    )
    
    module = AnsibleModule(
        argument_spec=module_args,
        supports_check_mode=True
    )
    
    # Extract parameters
    name = module.params['name']
    version = module.params['version']
    method = module.params['method']
    namespace = module.params['namespace']
    values = module.params['values']
    wait = module.params['wait']
    timeout = module.params['timeout']
    
    # Check mode - report what would happen
    if module.check_mode:
        module.exit_json(
            changed=True,
            name=name,
            status='would_deploy',
            msg=f'Would deploy {name} v{version} using {method}'
        )
    
    deployer = ComponentDeployer(module)
    
    try:
        if method == 'helm':
            result = deployer.deploy_helm(
                name, version, namespace, values, wait, timeout
            )
        else:
            module.fail_json(msg=f'Method {method} not implemented')
        
        if not result['success']:
            module.fail_json(
                msg=f'Deployment failed: {result.get("error", "Unknown error")}'
            )
        
        module.exit_json(
            changed=True,
            name=name,
            status='deployed',
            output=result.get('output', '')
        )
        
    except Exception as e:
        module.fail_json(msg=f'Unexpected error: {str(e)}')

if __name__ == '__main__':
    main()
```

### 🔴 Advanced Level - Production Module Patterns

```python
#!/usr/bin/python
# -*- coding: utf-8 -*-

# PRODUCTION ANSIBLE MODULE: library/eks_nodegroup.py

DOCUMENTATION = '''
---
module: eks_nodegroup
short_description: Manage EKS Node Groups
description:
    - Create, update, or delete EKS node groups
    - Supports scaling, version updates, and configuration changes
options:
    cluster_name:
        description: EKS cluster name
        required: true
        type: str
    nodegroup_name:
        description: Node group name
        required: true
        type: str
    state:
        description: Desired state
        required: false
        type: str
        choices: ['present', 'absent']
        default: 'present'
    min_size:
        description: Minimum number of nodes
        required: false
        type: int
        default: 1
    max_size:
        description: Maximum number of nodes
        required: false
        type: int
        default: 3
    desired_size:
        description: Desired number of nodes
        required: false
        type: int
        default: 2
    instance_types:
        description: List of instance types
        required: false
        type: list
        elements: str
        default: ['t3.medium']
    region:
        description: AWS region
        required: false
        type: str
    profile:
        description: AWS profile name
        required: false
        type: str
    wait:
        description: Wait for operation to complete
        required: false
        type: bool
        default: true
    wait_timeout:
        description: Timeout for wait operations
        required: false
        type: int
        default: 600
'''

EXAMPLES = '''
- name: Create node group
  eks_nodegroup:
    cluster_name: my-cluster
    nodegroup_name: workers
    state: present
    min_size: 2
    max_size: 10
    desired_size: 3
    instance_types:
      - t3.large
      - t3.xlarge
    region: us-east-1

- name: Scale node group
  eks_nodegroup:
    cluster_name: my-cluster
    nodegroup_name: workers
    desired_size: 5

- name: Delete node group
  eks_nodegroup:
    cluster_name: my-cluster
    nodegroup_name: workers
    state: absent
'''

RETURN = '''
nodegroup:
    description: Node group details
    returned: when present
    type: dict
    contains:
        name:
            description: Node group name
            type: str
        status:
            description: Node group status
            type: str
        scaling_config:
            description: Scaling configuration
            type: dict
'''

from ansible.module_utils.basic import AnsibleModule

try:
    import boto3
    from botocore.exceptions import ClientError, WaiterError
    HAS_BOTO3 = True
except ImportError:
    HAS_BOTO3 = False

import time
from typing import Dict, Any, Optional

class EKSNodeGroupManager:
    """Manage EKS node groups."""
    
    def __init__(self, module: AnsibleModule):
        self.module = module
        self.client = self._get_client()
    
    def _get_client(self):
        """Create EKS client."""
        session_kwargs = {}
        if self.module.params.get('region'):
            session_kwargs['region_name'] = self.module.params['region']
        if self.module.params.get('profile'):
            session_kwargs['profile_name'] = self.module.params['profile']
        
        session = boto3.Session(**session_kwargs)
        return session.client('eks')
    
    def get_nodegroup(self, cluster_name: str, nodegroup_name: str) -> Optional[Dict]:
        """Get node group details."""
        try:
            response = self.client.describe_nodegroup(
                clusterName=cluster_name,
                nodegroupName=nodegroup_name
            )
            return response['nodegroup']
        except ClientError as e:
            if e.response['Error']['Code'] == 'ResourceNotFoundException':
                return None
            raise
    
    def create_nodegroup(self, params: Dict) -> Dict:
        """Create a new node group."""
        create_params = {
            'clusterName': params['cluster_name'],
            'nodegroupName': params['nodegroup_name'],
            'scalingConfig': {
                'minSize': params['min_size'],
                'maxSize': params['max_size'],
                'desiredSize': params['desired_size'],
            },
            'instanceTypes': params['instance_types'],
            # Add more parameters as needed:
            # 'nodeRole': params['node_role'],
            # 'subnets': params['subnets'],
        }
        
        response = self.client.create_nodegroup(**create_params)
        return response['nodegroup']
    
    def update_nodegroup(self, cluster_name: str, nodegroup_name: str,
                         params: Dict) -> Dict:
        """Update node group scaling config."""
        update_params = {
            'clusterName': cluster_name,
            'nodegroupName': nodegroup_name,
            'scalingConfig': {
                'minSize': params['min_size'],
                'maxSize': params['max_size'],
                'desiredSize': params['desired_size'],
            }
        }
        
        response = self.client.update_nodegroup_config(**update_params)
        return response['update']
    
    def delete_nodegroup(self, cluster_name: str, nodegroup_name: str) -> Dict:
        """Delete a node group."""
        response = self.client.delete_nodegroup(
            clusterName=cluster_name,
            nodegroupName=nodegroup_name
        )
        return response['nodegroup']
    
    def wait_for_status(self, cluster_name: str, nodegroup_name: str,
                        target_status: str, timeout: int) -> bool:
        """Wait for node group to reach target status."""
        start_time = time.time()
        
        while time.time() - start_time < timeout:
            nodegroup = self.get_nodegroup(cluster_name, nodegroup_name)
            
            if nodegroup is None:
                if target_status == 'DELETED':
                    return True
                return False
            
            status = nodegroup['status']
            
            if status == target_status:
                return True
            
            if status in ('CREATE_FAILED', 'DELETE_FAILED'):
                return False
            
            time.sleep(30)
        
        return False

def main():
    module_args = dict(
        cluster_name=dict(type='str', required=True),
        nodegroup_name=dict(type='str', required=True),
        state=dict(type='str', default='present', choices=['present', 'absent']),
        min_size=dict(type='int', default=1),
        max_size=dict(type='int', default=3),
        desired_size=dict(type='int', default=2),
        instance_types=dict(type='list', elements='str', default=['t3.medium']),
        region=dict(type='str'),
        profile=dict(type='str'),
        wait=dict(type='bool', default=True),
        wait_timeout=dict(type='int', default=600),
    )
    
    module = AnsibleModule(
        argument_spec=module_args,
        supports_check_mode=True
    )
    
    if not HAS_BOTO3:
        module.fail_json(msg='boto3 is required for this module')
    
    cluster_name = module.params['cluster_name']
    nodegroup_name = module.params['nodegroup_name']
    state = module.params['state']
    wait = module.params['wait']
    wait_timeout = module.params['wait_timeout']
    
    manager = EKSNodeGroupManager(module)
    
    try:
        current = manager.get_nodegroup(cluster_name, nodegroup_name)
        
        if state == 'absent':
            if current is None:
                module.exit_json(changed=False, msg='Node group does not exist')
            
            if module.check_mode:
                module.exit_json(changed=True, msg='Would delete node group')
            
            manager.delete_nodegroup(cluster_name, nodegroup_name)
            
            if wait:
                manager.wait_for_status(cluster_name, nodegroup_name, 
                                       'DELETED', wait_timeout)
            
            module.exit_json(changed=True, msg='Node group deleted')
        
        else:  # state == 'present'
            if current is None:
                # Create
                if module.check_mode:
                    module.exit_json(changed=True, msg='Would create node group')
                
                nodegroup = manager.create_nodegroup(module.params)
                
                if wait:
                    manager.wait_for_status(cluster_name, nodegroup_name,
                                           'ACTIVE', wait_timeout)
                    nodegroup = manager.get_nodegroup(cluster_name, nodegroup_name)
                
                module.exit_json(changed=True, nodegroup=nodegroup)
            
            else:
                # Check if update needed
                current_scaling = current['scalingConfig']
                needs_update = (
                    current_scaling['minSize'] != module.params['min_size'] or
                    current_scaling['maxSize'] != module.params['max_size'] or
                    current_scaling['desiredSize'] != module.params['desired_size']
                )
                
                if not needs_update:
                    module.exit_json(changed=False, nodegroup=current)
                
                if module.check_mode:
                    module.exit_json(changed=True, msg='Would update node group')
                
                manager.update_nodegroup(cluster_name, nodegroup_name, module.params)
                
                if wait:
                    manager.wait_for_status(cluster_name, nodegroup_name,
                                           'ACTIVE', wait_timeout)
                
                nodegroup = manager.get_nodegroup(cluster_name, nodegroup_name)
                module.exit_json(changed=True, nodegroup=nodegroup)
    
    except ClientError as e:
        module.fail_json(msg=f'AWS error: {e}')
    except Exception as e:
        module.fail_json(msg=f'Unexpected error: {e}')

if __name__ == '__main__':
    main()
```

---

# 🏁 Phase 5 Complete Examples Summary

You now have three levels of examples for every Phase 5 topic:

| Topic | Beginner | Intermediate | Advanced |
|-------|----------|--------------|----------|
| Pytest Basics | assert, test functions | Fixtures, parametrize | Factory fixtures |
| Test Organization | Test classes | conftest.py, markers | Coverage, plugins |
| Mocking | Mock basics | patch, return_value | autospec, side_effect |
| Mock Assertions | assert_called | call_args | mock chains |
| Mocking Services | - | Boto3, K8s | Full service mocks |
| Ansible Modules | Basic structure | Module utils | Production patterns |
| Module Arguments | Required, types | Choices, defaults | Complex validation |
| Check Mode | Basic support | Diff reporting | Full idempotency |

**🎉 Congratulations!** You've completed the Python Learning Roadmap!

You now have comprehensive examples for:
- **Phase 1:** Python Foundations (variables, types, control flow, functions)
- **Phase 2:** Data Handling (files, YAML, JSON, templates, regex)
- **Phase 3:** OOP & Patterns (classes, inheritance, design patterns)
- **Phase 4:** Cloud & DevOps (AWS, Kubernetes, Helm)
- **Phase 5:** Advanced Python (testing, mocking, Ansible modules)

**Next Steps:**
1. Practice the exercises in each phase
2. Apply these patterns to real projects in the workspace
3. Build your own tools using these patterns!
