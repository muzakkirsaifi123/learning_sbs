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
