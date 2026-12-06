# Phase 4: Cloud & DevOps Integration

**Duration:** 6 weeks  
**Prerequisites:** Phases 1-3 completed  
**Goal:** Master the cloud and DevOps libraries used in the workspace — Boto3 (AWS), Kubernetes Python client, Helm automation, GitLab API, and subprocess management with the `sh` library.

[⬅️ Back to Roadmap](./README.md) | [📝 Phase 4 Exercises](./exercises/phase-4/README.md)

---

# 📚 TOPICS TO SEARCH & STUDY (Notebook Reference)

Before diving into the detailed content below, here are **all the topics** covered in this phase. Use this as a checklist to search online and write notes in your notebook. Each topic links to its exercise for practice!

## Week 1 Topics Checklist

### AWS & Boto3 Fundamentals → [Exercise 4.1](./exercises/phase-4/README.md#exercise-41-aws-session-management)
- [ ] What is AWS SDK?
- [ ] What is Boto3?
- [ ] Installing boto3
- [ ] AWS credentials configuration
- [ ] ~/.aws/credentials file
- [ ] ~/.aws/config file
- [ ] Environment variables (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY)
- [ ] IAM roles for EC2/EKS
- [ ] boto3.Session class
- [ ] Session vs client vs resource
- [ ] Region configuration
- [ ] Profile configuration
- [ ] Default region and profile

### Boto3 Clients vs Resources
- [ ] Low-level client interface
- [ ] High-level resource interface
- [ ] When to use client vs resource
- [ ] boto3.client() function
- [ ] boto3.resource() function
- [ ] Service-specific clients

### Error Handling in Boto3
- [ ] botocore.exceptions module
- [ ] ClientError exception
- [ ] BotoCoreError exception
- [ ] Parsing error responses
- [ ] Error codes
- [ ] Handling throttling (ThrottlingException)
- [ ] Retry logic with boto3
- [ ] WaiterError exception

### EC2 Operations
- [ ] EC2 service overview
- [ ] describe_instances() method
- [ ] Filtering instances
- [ ] Instance states (running, stopped, terminated)
- [ ] start_instances() method
- [ ] stop_instances() method
- [ ] terminate_instances() method
- [ ] EC2 waiters
- [ ] Security groups
- [ ] Key pairs
- [ ] Tags and filtering by tags

### RDS Operations
- [ ] RDS service overview
- [ ] describe_db_instances() method
- [ ] RDS instance states
- [ ] start_db_instance() method
- [ ] stop_db_instance() method
- [ ] modify_db_instance() method
- [ ] RDS snapshots
- [ ] RDS parameter groups
- [ ] RDS waiters

### EKS Operations
- [ ] EKS service overview
- [ ] describe_cluster() method
- [ ] list_clusters() method
- [ ] list_nodegroups() method
- [ ] describe_nodegroup() method
- [ ] update_nodegroup_config() method
- [ ] Cluster endpoint and CA
- [ ] EKS authentication

### S3 Operations
- [ ] S3 service overview
- [ ] Buckets vs objects
- [ ] list_buckets() method
- [ ] list_objects_v2() method
- [ ] get_object() method
- [ ] put_object() method
- [ ] delete_object() method
- [ ] copy_object() method
- [ ] S3 presigned URLs
- [ ] S3 pagination
- [ ] Multipart uploads

### Pagination in Boto3
- [ ] Why pagination?
- [ ] get_paginator() method
- [ ] Paginator.paginate() method
- [ ] PageIterator
- [ ] JMESPath filtering
- [ ] Common pagination patterns

## Week 2 Topics Checklist

### Kubernetes Python Client
- [ ] What is kubernetes-client/python?
- [ ] Installing kubernetes library
- [ ] Authentication methods
- [ ] In-cluster configuration
- [ ] kubeconfig file configuration
- [ ] load_incluster_config()
- [ ] load_kube_config()
- [ ] Multiple contexts

### Kubernetes API Groups
- [ ] CoreV1Api (pods, services, configmaps, secrets, namespaces)
- [ ] AppsV1Api (deployments, statefulsets, daemonsets, replicasets)
- [ ] NetworkingV1Api (ingresses, networkpolicies)
- [ ] BatchV1Api (jobs, cronjobs)
- [ ] CustomObjectsApi (CRDs)
- [ ] API versioning

### Namespace Operations
- [ ] list_namespace() method
- [ ] read_namespace() method
- [ ] create_namespace() method
- [ ] patch_namespace() method
- [ ] delete_namespace() method
- [ ] Namespace labels and annotations

### Pod Operations
- [ ] list_namespaced_pod() method
- [ ] read_namespaced_pod() method
- [ ] create_namespaced_pod() method
- [ ] delete_namespaced_pod() method
- [ ] Pod status and phases
- [ ] Container statuses
- [ ] read_namespaced_pod_log() method
- [ ] Pod exec (kubernetes.stream)

### Deployment Operations
- [ ] list_namespaced_deployment() method
- [ ] read_namespaced_deployment() method
- [ ] create_namespaced_deployment() method
- [ ] patch_namespaced_deployment() method
- [ ] Scaling deployments
- [ ] Rolling restart pattern
- [ ] Deployment status conditions
- [ ] Rollout status checking

### Custom Resources (CRDs)
- [ ] What are Custom Resource Definitions?
- [ ] CustomObjectsApi class
- [ ] get_namespaced_custom_object() method
- [ ] list_namespaced_custom_object() method
- [ ] create_namespaced_custom_object() method
- [ ] patch_namespaced_custom_object() method
- [ ] delete_namespaced_custom_object() method
- [ ] API group, version, plural naming

### Kubernetes API Exceptions
- [ ] ApiException class
- [ ] Status codes (404, 409, 422)
- [ ] Error body parsing
- [ ] Conflict handling (409)
- [ ] Not found handling (404)

## Week 3 Topics Checklist

### Helm Concepts
- [ ] What is Helm?
- [ ] Helm charts
- [ ] Helm releases
- [ ] Helm repositories
- [ ] values.yaml structure
- [ ] Helm templating
- [ ] Chart.yaml file
- [ ] Chart dependencies

### Helm CLI Commands
- [ ] helm install
- [ ] helm upgrade
- [ ] helm uninstall
- [ ] helm list
- [ ] helm get values
- [ ] helm get manifest
- [ ] helm template
- [ ] helm repo add/update
- [ ] helm search
- [ ] helm history
- [ ] helm rollback

### Helm Python Wrapper
- [ ] Calling Helm from Python
- [ ] subprocess.run() for Helm
- [ ] Parsing JSON output
- [ ] Error handling
- [ ] Timeout management
- [ ] Building command arguments
- [ ] Values file management
- [ ] --set flag for overrides

### sh Library
- [ ] What is the sh library?
- [ ] Installing sh
- [ ] Basic command execution
- [ ] Commands as functions
- [ ] Command arguments
- [ ] Capturing output
- [ ] Error handling with sh
- [ ] ErrorReturnCode exception
- [ ] TimeoutException
- [ ] Specific exit code exceptions

### sh Advanced Features
- [ ] Baking commands (preset arguments)
- [ ] Piping commands
- [ ] Background execution (_bg=True)
- [ ] Streaming output (_iter=True)
- [ ] Output callbacks
- [ ] Working directory (_cwd)
- [ ] Environment variables (_env)
- [ ] Timeout (_timeout)
- [ ] OK exit codes (_ok_code)

## Week 4 Topics Checklist

### GitLab API Concepts
- [ ] GitLab REST API overview
- [ ] Personal access tokens
- [ ] API authentication
- [ ] API rate limiting
- [ ] GitLab API versioning

### python-gitlab Library
- [ ] Installing python-gitlab
- [ ] gitlab.Gitlab class
- [ ] Authentication setup
- [ ] Project operations
- [ ] Group operations
- [ ] User operations

### GitLab Projects
- [ ] projects.get() method
- [ ] projects.list() method
- [ ] Project search
- [ ] Project caching
- [ ] Project paths vs IDs

### CI/CD Variables
- [ ] Project variables
- [ ] Group variables
- [ ] variables.list() method
- [ ] variables.get() method
- [ ] variables.create() method
- [ ] Variable scopes (environment_scope)
- [ ] Protected variables
- [ ] Masked variables

### Merge Requests
- [ ] mergerequests.list() method
- [ ] mergerequests.get() method
- [ ] mergerequests.create() method
- [ ] MR states (opened, merged, closed)
- [ ] MR labels
- [ ] MR merge() method
- [ ] MR comments/notes
- [ ] MR approvals

### Pipelines
- [ ] pipelines.list() method
- [ ] pipelines.get() method
- [ ] pipelines.create() method (triggering)
- [ ] Pipeline variables
- [ ] Pipeline status
- [ ] Pipeline jobs
- [ ] Pipeline cancel/retry
- [ ] Waiting for pipeline completion

## Week 5 Topics Checklist

### Subprocess Module
- [ ] subprocess module overview
- [ ] subprocess.run() function
- [ ] CompletedProcess object
- [ ] returncode attribute
- [ ] stdout and stderr capture
- [ ] capture_output=True
- [ ] text=True vs binary
- [ ] timeout parameter
- [ ] check=True (raise on error)
- [ ] shell=True (avoid when possible)
- [ ] stdin, stdout, stderr parameters
- [ ] subprocess.PIPE
- [ ] subprocess.Popen for advanced use

### Command Building Patterns
- [ ] Building command lists
- [ ] Argument escaping
- [ ] shlex.split() for parsing
- [ ] shlex.quote() for escaping
- [ ] Environment variables
- [ ] Working directory
- [ ] Timeout handling
- [ ] Streaming output

### Logging Integration
- [ ] logging module overview
- [ ] Logger configuration
- [ ] Log levels (DEBUG, INFO, WARNING, ERROR, CRITICAL)
- [ ] Log formatters
- [ ] Log handlers (StreamHandler, FileHandler)
- [ ] logging.getLogger() function
- [ ] Logger hierarchy
- [ ] Logging in libraries vs applications
- [ ] Structured logging
- [ ] logging.config

## Week 6 Topics Checklist

### Integration Patterns
- [ ] Combining AWS + Kubernetes
- [ ] EKS authentication from Python
- [ ] Generating kubeconfig dynamically
- [ ] AWS STS for K8s authentication
- [ ] Multi-cloud patterns

### Error Handling Strategies
- [ ] Retry patterns
- [ ] Exponential backoff
- [ ] Circuit breaker pattern
- [ ] Graceful degradation
- [ ] Error aggregation
- [ ] Idempotency

### Configuration Management
- [ ] Environment-based config
- [ ] Config file hierarchy
- [ ] Secrets management
- [ ] AWS Secrets Manager
- [ ] Kubernetes Secrets
- [ ] Environment variables vs files

### Deployment Orchestration
- [ ] Multi-step deployments
- [ ] Dependency ordering
- [ ] Rollback strategies
- [ ] Health checks
- [ ] Deployment verification
- [ ] GitOps patterns

---

# 📖 DETAILED CONTENT

The following sections provide in-depth explanations, code examples, and workspace-specific patterns for each topic listed above.

---

## Week 1: AWS with Boto3

### 1.1 Boto3 Fundamentals

Boto3 is the AWS SDK for Python. The workspace uses it extensively for AWS resource management.

```python
import boto3
from botocore.exceptions import ClientError, BotoCoreError


# Session management - workspace pattern
class AWSSession:
    """AWS session wrapper with region and profile support."""
    
    def __init__(self, region: str = None, profile: str = None):
        self.region = region or 'eu-central-1'
        self.profile = profile
        self._session = None
    
    @property
    def session(self) -> boto3.Session:
        """Lazy session initialization."""
        if self._session is None:
            kwargs = {'region_name': self.region}
            if self.profile:
                kwargs['profile_name'] = self.profile
            self._session = boto3.Session(**kwargs)
        return self._session
    
    def client(self, service: str):
        """Get a service client."""
        return self.session.client(service)
    
    def resource(self, service: str):
        """Get a service resource."""
        return self.session.resource(service)


# Usage
aws = AWSSession(region='eu-west-1')
ec2 = aws.client('ec2')
s3 = aws.resource('s3')
```

### 1.2 EC2 Operations

**From workspace** `env-config/library/module_utils/common_aws.py`:

```python
import boto3
from typing import Optional


def get_ec2_client(region: str = None) -> boto3.client:
    """Get EC2 client for specified region."""
    return boto3.client('ec2', region_name=region)


def describe_instances(
    filters: list = None,
    instance_ids: list = None,
    region: str = None
) -> list:
    """
    Describe EC2 instances with optional filters.
    
    Args:
        filters: List of filter dicts [{'Name': 'tag:Environment', 'Values': ['prod']}]
        instance_ids: List of specific instance IDs
        region: AWS region
    
    Returns:
        List of instance dictionaries
    """
    ec2 = get_ec2_client(region)
    
    kwargs = {}
    if filters:
        kwargs['Filters'] = filters
    if instance_ids:
        kwargs['InstanceIds'] = instance_ids
    
    instances = []
    paginator = ec2.get_paginator('describe_instances')
    
    for page in paginator.paginate(**kwargs):
        for reservation in page['Reservations']:
            instances.extend(reservation['Instances'])
    
    return instances


def get_instance_by_name(name: str, region: str = None) -> Optional[dict]:
    """Get instance by Name tag."""
    instances = describe_instances(
        filters=[{'Name': 'tag:Name', 'Values': [name]}],
        region=region
    )
    return instances[0] if instances else None


def start_instances(instance_ids: list, region: str = None) -> dict:
    """Start EC2 instances."""
    ec2 = get_ec2_client(region)
    return ec2.start_instances(InstanceIds=instance_ids)


def stop_instances(instance_ids: list, region: str = None) -> dict:
    """Stop EC2 instances."""
    ec2 = get_ec2_client(region)
    return ec2.stop_instances(InstanceIds=instance_ids)


def wait_for_instance_state(
    instance_ids: list,
    state: str,
    region: str = None,
    timeout: int = 300
) -> bool:
    """
    Wait for instances to reach desired state.
    
    Args:
        instance_ids: List of instance IDs
        state: Target state ('running', 'stopped', 'terminated')
        region: AWS region
        timeout: Max wait time in seconds
    """
    ec2 = get_ec2_client(region)
    
    waiter_map = {
        'running': 'instance_running',
        'stopped': 'instance_stopped',
        'terminated': 'instance_terminated',
    }
    
    waiter_name = waiter_map.get(state)
    if not waiter_name:
        raise ValueError(f"Unknown state: {state}")
    
    waiter = ec2.get_waiter(waiter_name)
    waiter.wait(
        InstanceIds=instance_ids,
        WaiterConfig={'Delay': 15, 'MaxAttempts': timeout // 15}
    )
    return True
```

### 1.3 RDS Operations

**From workspace** `env-config/library/aws/aws_rds.py`:

```python
import boto3
from typing import Optional
from botocore.exceptions import ClientError


class RDSManager:
    """Manage RDS instances."""
    
    def __init__(self, region: str = None):
        self.client = boto3.client('rds', region_name=region)
    
    def describe_instance(self, db_identifier: str) -> Optional[dict]:
        """Get RDS instance details."""
        try:
            response = self.client.describe_db_instances(
                DBInstanceIdentifier=db_identifier
            )
            instances = response.get('DBInstances', [])
            return instances[0] if instances else None
        except ClientError as e:
            if e.response['Error']['Code'] == 'DBInstanceNotFound':
                return None
            raise
    
    def get_instance_status(self, db_identifier: str) -> Optional[str]:
        """Get current status of RDS instance."""
        instance = self.describe_instance(db_identifier)
        return instance['DBInstanceStatus'] if instance else None
    
    def start_instance(self, db_identifier: str) -> dict:
        """Start a stopped RDS instance."""
        return self.client.start_db_instance(
            DBInstanceIdentifier=db_identifier
        )
    
    def stop_instance(self, db_identifier: str) -> dict:
        """Stop a running RDS instance."""
        return self.client.stop_db_instance(
            DBInstanceIdentifier=db_identifier
        )
    
    def modify_instance(
        self,
        db_identifier: str,
        instance_class: str = None,
        allocated_storage: int = None,
        apply_immediately: bool = False
    ) -> dict:
        """
        Modify RDS instance settings.
        
        Args:
            db_identifier: RDS instance identifier
            instance_class: New instance class (e.g., 'db.t3.medium')
            allocated_storage: New storage size in GB
            apply_immediately: Apply changes now vs. maintenance window
        """
        kwargs = {
            'DBInstanceIdentifier': db_identifier,
            'ApplyImmediately': apply_immediately
        }
        
        if instance_class:
            kwargs['DBInstanceClass'] = instance_class
        if allocated_storage:
            kwargs['AllocatedStorage'] = allocated_storage
        
        return self.client.modify_db_instance(**kwargs)
    
    def wait_for_available(self, db_identifier: str, timeout: int = 600):
        """Wait for RDS instance to be available."""
        waiter = self.client.get_waiter('db_instance_available')
        waiter.wait(
            DBInstanceIdentifier=db_identifier,
            WaiterConfig={'Delay': 30, 'MaxAttempts': timeout // 30}
        )
    
    def create_snapshot(self, db_identifier: str, snapshot_id: str) -> dict:
        """Create a manual snapshot."""
        return self.client.create_db_snapshot(
            DBSnapshotIdentifier=snapshot_id,
            DBInstanceIdentifier=db_identifier
        )


# Usage
rds = RDSManager(region='eu-central-1')

# Check status
status = rds.get_instance_status('my-database')
print(f"RDS status: {status}")

# Stop for cost savings
if status == 'available':
    rds.stop_instance('my-database')
```

### 1.4 EKS Operations

**From workspace** `env-config/library/aws/aws_eks.py`:

```python
import boto3
from typing import Optional, List


class EKSManager:
    """Manage EKS clusters."""
    
    def __init__(self, region: str = None):
        self.client = boto3.client('eks', region_name=region)
        self.region = region
    
    def describe_cluster(self, cluster_name: str) -> Optional[dict]:
        """Get EKS cluster details."""
        try:
            response = self.client.describe_cluster(name=cluster_name)
            return response.get('cluster')
        except self.client.exceptions.ResourceNotFoundException:
            return None
    
    def list_clusters(self) -> List[str]:
        """List all EKS clusters in region."""
        clusters = []
        paginator = self.client.get_paginator('list_clusters')
        for page in paginator.paginate():
            clusters.extend(page['clusters'])
        return clusters
    
    def list_nodegroups(self, cluster_name: str) -> List[str]:
        """List nodegroups for a cluster."""
        response = self.client.list_nodegroups(clusterName=cluster_name)
        return response.get('nodegroups', [])
    
    def describe_nodegroup(self, cluster_name: str, nodegroup_name: str) -> dict:
        """Get nodegroup details."""
        response = self.client.describe_nodegroup(
            clusterName=cluster_name,
            nodegroupName=nodegroup_name
        )
        return response.get('nodegroup')
    
    def scale_nodegroup(
        self,
        cluster_name: str,
        nodegroup_name: str,
        desired_size: int,
        min_size: int = None,
        max_size: int = None
    ) -> dict:
        """Scale an EKS nodegroup."""
        scaling_config = {'desiredSize': desired_size}
        if min_size is not None:
            scaling_config['minSize'] = min_size
        if max_size is not None:
            scaling_config['maxSize'] = max_size
        
        return self.client.update_nodegroup_config(
            clusterName=cluster_name,
            nodegroupName=nodegroup_name,
            scalingConfig=scaling_config
        )
    
    def get_cluster_endpoint(self, cluster_name: str) -> Optional[str]:
        """Get cluster API endpoint."""
        cluster = self.describe_cluster(cluster_name)
        return cluster['endpoint'] if cluster else None
    
    def get_cluster_ca(self, cluster_name: str) -> Optional[str]:
        """Get cluster CA certificate data."""
        cluster = self.describe_cluster(cluster_name)
        if cluster:
            return cluster['certificateAuthority']['data']
        return None


# Usage
eks = EKSManager(region='eu-central-1')

for cluster in eks.list_clusters():
    details = eks.describe_cluster(cluster)
    print(f"Cluster: {cluster}")
    print(f"  Status: {details['status']}")
    print(f"  Version: {details['version']}")
    print(f"  Endpoint: {details['endpoint']}")
```

### 1.5 S3 Operations

```python
import boto3
from botocore.exceptions import ClientError
from typing import Optional, Iterator
import json


class S3Manager:
    """S3 bucket and object management."""
    
    def __init__(self, region: str = None):
        self.client = boto3.client('s3', region_name=region)
        self.resource = boto3.resource('s3', region_name=region)
    
    def bucket_exists(self, bucket_name: str) -> bool:
        """Check if bucket exists."""
        try:
            self.client.head_bucket(Bucket=bucket_name)
            return True
        except ClientError:
            return False
    
    def list_objects(
        self,
        bucket: str,
        prefix: str = '',
        max_keys: int = None
    ) -> Iterator[dict]:
        """List objects in bucket with optional prefix."""
        paginator = self.client.get_paginator('list_objects_v2')
        
        kwargs = {'Bucket': bucket, 'Prefix': prefix}
        if max_keys:
            kwargs['MaxKeys'] = max_keys
        
        for page in paginator.paginate(**kwargs):
            for obj in page.get('Contents', []):
                yield obj
    
    def get_object_content(self, bucket: str, key: str) -> bytes:
        """Get object content as bytes."""
        response = self.client.get_object(Bucket=bucket, Key=key)
        return response['Body'].read()
    
    def get_json_object(self, bucket: str, key: str) -> dict:
        """Get and parse JSON object."""
        content = self.get_object_content(bucket, key)
        return json.loads(content.decode('utf-8'))
    
    def put_object(
        self,
        bucket: str,
        key: str,
        body: bytes,
        content_type: str = 'application/octet-stream'
    ) -> dict:
        """Upload object to S3."""
        return self.client.put_object(
            Bucket=bucket,
            Key=key,
            Body=body,
            ContentType=content_type
        )
    
    def put_json_object(self, bucket: str, key: str, data: dict) -> dict:
        """Upload JSON object to S3."""
        body = json.dumps(data, indent=2).encode('utf-8')
        return self.put_object(bucket, key, body, 'application/json')
    
    def delete_object(self, bucket: str, key: str) -> dict:
        """Delete object from S3."""
        return self.client.delete_object(Bucket=bucket, Key=key)
    
    def copy_object(
        self,
        source_bucket: str,
        source_key: str,
        dest_bucket: str,
        dest_key: str
    ) -> dict:
        """Copy object between buckets."""
        copy_source = {'Bucket': source_bucket, 'Key': source_key}
        return self.client.copy_object(
            CopySource=copy_source,
            Bucket=dest_bucket,
            Key=dest_key
        )


# Usage
s3 = S3Manager()

# List terraform state files
for obj in s3.list_objects('my-tfstate-bucket', prefix='environments/'):
    print(f"{obj['Key']} - {obj['Size']} bytes")

# Get and modify configuration
config = s3.get_json_object('my-config-bucket', 'config.json')
config['last_updated'] = '2024-01-01'
s3.put_json_object('my-config-bucket', 'config.json', config)
```

### 1.6 Error Handling Patterns

```python
from botocore.exceptions import ClientError, BotoCoreError, WaiterError
import logging

logger = logging.getLogger(__name__)


def safe_aws_operation(func):
    """Decorator for AWS operations with proper error handling."""
    def wrapper(*args, **kwargs):
        try:
            return func(*args, **kwargs)
        except ClientError as e:
            error_code = e.response['Error']['Code']
            error_message = e.response['Error']['Message']
            logger.error(f"AWS ClientError [{error_code}]: {error_message}")
            raise
        except BotoCoreError as e:
            logger.error(f"AWS BotoCoreError: {e}")
            raise
        except WaiterError as e:
            logger.error(f"AWS WaiterError: {e}")
            raise
    return wrapper


class AWSResourceManager:
    """Example of robust AWS resource management."""
    
    def __init__(self, region: str):
        self.ec2 = boto3.client('ec2', region_name=region)
    
    @safe_aws_operation
    def get_vpc_id(self, vpc_name: str) -> Optional[str]:
        """Get VPC ID by name tag."""
        response = self.ec2.describe_vpcs(
            Filters=[{'Name': 'tag:Name', 'Values': [vpc_name]}]
        )
        vpcs = response.get('Vpcs', [])
        return vpcs[0]['VpcId'] if vpcs else None
    
    def ensure_security_group(
        self,
        group_name: str,
        vpc_id: str,
        description: str
    ) -> str:
        """Create security group if it doesn't exist."""
        try:
            # Try to find existing
            response = self.ec2.describe_security_groups(
                Filters=[
                    {'Name': 'group-name', 'Values': [group_name]},
                    {'Name': 'vpc-id', 'Values': [vpc_id]}
                ]
            )
            groups = response.get('SecurityGroups', [])
            if groups:
                return groups[0]['GroupId']
            
            # Create new
            response = self.ec2.create_security_group(
                GroupName=group_name,
                Description=description,
                VpcId=vpc_id
            )
            return response['GroupId']
            
        except ClientError as e:
            if e.response['Error']['Code'] == 'InvalidGroup.Duplicate':
                # Race condition - group was created between check and create
                return self.ensure_security_group(group_name, vpc_id, description)
            raise
```

---

## Week 2: Kubernetes Python Client

### 2.1 Client Setup and Configuration

**From workspace** `env-config/library/module_utils/common_kubernetes.py`:

```python
from kubernetes import client, config
from kubernetes.client.rest import ApiException
from typing import Optional
import os


def get_kubernetes_client(kubeconfig: str = None, context: str = None):
    """
    Initialize Kubernetes client.
    
    Args:
        kubeconfig: Path to kubeconfig file
        context: Kubernetes context to use
    """
    try:
        # Try in-cluster config first (when running in a pod)
        config.load_incluster_config()
    except config.ConfigException:
        # Fall back to kubeconfig file
        config.load_kube_config(
            config_file=kubeconfig,
            context=context
        )
    
    return client.CoreV1Api()


class KubernetesManager:
    """Kubernetes resource manager."""
    
    def __init__(self, kubeconfig: str = None, context: str = None):
        self._load_config(kubeconfig, context)
        self._core_v1 = None
        self._apps_v1 = None
        self._custom_objects = None
    
    def _load_config(self, kubeconfig: str, context: str):
        """Load Kubernetes configuration."""
        try:
            config.load_incluster_config()
        except config.ConfigException:
            config.load_kube_config(
                config_file=kubeconfig,
                context=context
            )
    
    @property
    def core_v1(self) -> client.CoreV1Api:
        """Core V1 API client."""
        if self._core_v1 is None:
            self._core_v1 = client.CoreV1Api()
        return self._core_v1
    
    @property
    def apps_v1(self) -> client.AppsV1Api:
        """Apps V1 API client."""
        if self._apps_v1 is None:
            self._apps_v1 = client.AppsV1Api()
        return self._apps_v1
    
    @property
    def custom_objects(self) -> client.CustomObjectsApi:
        """Custom Objects API client."""
        if self._custom_objects is None:
            self._custom_objects = client.CustomObjectsApi()
        return self._custom_objects
```

### 2.2 Namespace Operations

```python
from kubernetes import client
from kubernetes.client.rest import ApiException


class NamespaceManager:
    """Manage Kubernetes namespaces."""
    
    def __init__(self, api: client.CoreV1Api):
        self.api = api
    
    def list_namespaces(self, label_selector: str = None) -> list:
        """List all namespaces."""
        kwargs = {}
        if label_selector:
            kwargs['label_selector'] = label_selector
        
        response = self.api.list_namespace(**kwargs)
        return [ns.metadata.name for ns in response.items]
    
    def namespace_exists(self, name: str) -> bool:
        """Check if namespace exists."""
        try:
            self.api.read_namespace(name)
            return True
        except ApiException as e:
            if e.status == 404:
                return False
            raise
    
    def create_namespace(
        self,
        name: str,
        labels: dict = None,
        annotations: dict = None
    ) -> client.V1Namespace:
        """Create a namespace."""
        namespace = client.V1Namespace(
            metadata=client.V1ObjectMeta(
                name=name,
                labels=labels or {},
                annotations=annotations or {}
            )
        )
        return self.api.create_namespace(body=namespace)
    
    def ensure_namespace(
        self,
        name: str,
        labels: dict = None,
        annotations: dict = None
    ) -> client.V1Namespace:
        """Create namespace if it doesn't exist."""
        if self.namespace_exists(name):
            # Update labels/annotations if provided
            if labels or annotations:
                return self.patch_namespace(name, labels, annotations)
            return self.api.read_namespace(name)
        return self.create_namespace(name, labels, annotations)
    
    def patch_namespace(
        self,
        name: str,
        labels: dict = None,
        annotations: dict = None
    ) -> client.V1Namespace:
        """Patch namespace metadata."""
        body = {'metadata': {}}
        if labels:
            body['metadata']['labels'] = labels
        if annotations:
            body['metadata']['annotations'] = annotations
        
        return self.api.patch_namespace(name, body)
    
    def delete_namespace(self, name: str, wait: bool = False):
        """Delete a namespace."""
        self.api.delete_namespace(name)
        
        if wait:
            import time
            while self.namespace_exists(name):
                time.sleep(2)
```

### 2.3 Pod Operations

```python
from kubernetes import client, watch
from kubernetes.client.rest import ApiException
from typing import List, Optional, Iterator
import time


class PodManager:
    """Manage Kubernetes pods."""
    
    def __init__(self, api: client.CoreV1Api):
        self.api = api
    
    def list_pods(
        self,
        namespace: str = 'default',
        label_selector: str = None,
        field_selector: str = None
    ) -> List[client.V1Pod]:
        """List pods in namespace."""
        kwargs = {'namespace': namespace}
        if label_selector:
            kwargs['label_selector'] = label_selector
        if field_selector:
            kwargs['field_selector'] = field_selector
        
        response = self.api.list_namespaced_pod(**kwargs)
        return response.items
    
    def get_pod(self, name: str, namespace: str = 'default') -> Optional[client.V1Pod]:
        """Get a specific pod."""
        try:
            return self.api.read_namespaced_pod(name, namespace)
        except ApiException as e:
            if e.status == 404:
                return None
            raise
    
    def get_pod_status(self, name: str, namespace: str = 'default') -> Optional[str]:
        """Get pod phase (Pending, Running, Succeeded, Failed, Unknown)."""
        pod = self.get_pod(name, namespace)
        return pod.status.phase if pod else None
    
    def wait_for_pod_ready(
        self,
        name: str,
        namespace: str = 'default',
        timeout: int = 300
    ) -> bool:
        """Wait for pod to be ready."""
        start_time = time.time()
        
        while time.time() - start_time < timeout:
            pod = self.get_pod(name, namespace)
            if pod and pod.status.phase == 'Running':
                # Check container readiness
                if pod.status.container_statuses:
                    all_ready = all(
                        c.ready for c in pod.status.container_statuses
                    )
                    if all_ready:
                        return True
            time.sleep(2)
        
        return False
    
    def get_pod_logs(
        self,
        name: str,
        namespace: str = 'default',
        container: str = None,
        tail_lines: int = None,
        since_seconds: int = None
    ) -> str:
        """Get pod logs."""
        kwargs = {}
        if container:
            kwargs['container'] = container
        if tail_lines:
            kwargs['tail_lines'] = tail_lines
        if since_seconds:
            kwargs['since_seconds'] = since_seconds
        
        return self.api.read_namespaced_pod_log(name, namespace, **kwargs)
    
    def stream_pod_logs(
        self,
        name: str,
        namespace: str = 'default',
        container: str = None
    ) -> Iterator[str]:
        """Stream pod logs."""
        kwargs = {'follow': True, '_preload_content': False}
        if container:
            kwargs['container'] = container
        
        response = self.api.read_namespaced_pod_log(name, namespace, **kwargs)
        for line in response:
            yield line.decode('utf-8')
    
    def exec_command(
        self,
        name: str,
        namespace: str,
        command: List[str],
        container: str = None
    ) -> str:
        """Execute command in pod."""
        from kubernetes.stream import stream
        
        kwargs = {
            'command': command,
            'stderr': True,
            'stdin': False,
            'stdout': True,
            'tty': False,
        }
        if container:
            kwargs['container'] = container
        
        response = stream(
            self.api.connect_get_namespaced_pod_exec,
            name,
            namespace,
            **kwargs
        )
        return response


# Usage
k8s = KubernetesManager()
pod_mgr = PodManager(k8s.core_v1)

# List all running pods
running_pods = pod_mgr.list_pods(
    namespace='istio-system',
    field_selector='status.phase=Running'
)

for pod in running_pods:
    print(f"{pod.metadata.name}: {pod.status.phase}")

# Get logs
logs = pod_mgr.get_pod_logs('istiod-abc123', 'istio-system', tail_lines=100)
```

### 2.4 Deployment Operations

```python
from kubernetes import client
from kubernetes.client.rest import ApiException
from typing import Optional


class DeploymentManager:
    """Manage Kubernetes deployments."""
    
    def __init__(self, api: client.AppsV1Api):
        self.api = api
    
    def get_deployment(
        self,
        name: str,
        namespace: str = 'default'
    ) -> Optional[client.V1Deployment]:
        """Get deployment by name."""
        try:
            return self.api.read_namespaced_deployment(name, namespace)
        except ApiException as e:
            if e.status == 404:
                return None
            raise
    
    def list_deployments(
        self,
        namespace: str = 'default',
        label_selector: str = None
    ) -> list:
        """List deployments in namespace."""
        kwargs = {}
        if label_selector:
            kwargs['label_selector'] = label_selector
        
        response = self.api.list_namespaced_deployment(namespace, **kwargs)
        return response.items
    
    def scale_deployment(
        self,
        name: str,
        namespace: str,
        replicas: int
    ) -> client.V1Deployment:
        """Scale deployment to desired replicas."""
        body = {'spec': {'replicas': replicas}}
        return self.api.patch_namespaced_deployment(name, namespace, body)
    
    def restart_deployment(self, name: str, namespace: str):
        """Trigger rolling restart of deployment."""
        from datetime import datetime, timezone
        
        # Patch with restartedAt annotation to trigger rollout
        now = datetime.now(timezone.utc).isoformat()
        body = {
            'spec': {
                'template': {
                    'metadata': {
                        'annotations': {
                            'kubectl.kubernetes.io/restartedAt': now
                        }
                    }
                }
            }
        }
        return self.api.patch_namespaced_deployment(name, namespace, body)
    
    def wait_for_rollout(
        self,
        name: str,
        namespace: str,
        timeout: int = 300
    ) -> bool:
        """Wait for deployment rollout to complete."""
        import time
        start = time.time()
        
        while time.time() - start < timeout:
            deployment = self.get_deployment(name, namespace)
            if deployment:
                status = deployment.status
                spec_replicas = deployment.spec.replicas or 1
                
                # Check if rollout is complete
                if (status.updated_replicas == spec_replicas and
                    status.ready_replicas == spec_replicas and
                    status.available_replicas == spec_replicas):
                    return True
            
            time.sleep(5)
        
        return False
    
    def get_deployment_status(self, name: str, namespace: str) -> dict:
        """Get deployment status summary."""
        deployment = self.get_deployment(name, namespace)
        if not deployment:
            return {'exists': False}
        
        status = deployment.status
        return {
            'exists': True,
            'replicas': deployment.spec.replicas,
            'ready': status.ready_replicas or 0,
            'available': status.available_replicas or 0,
            'updated': status.updated_replicas or 0,
            'conditions': [
                {'type': c.type, 'status': c.status, 'reason': c.reason}
                for c in (status.conditions or [])
            ]
        }
```

### 2.5 Custom Resource Operations

```python
from kubernetes import client
from kubernetes.client.rest import ApiException
from typing import Optional, List


class CustomResourceManager:
    """Manage Kubernetes Custom Resources."""
    
    def __init__(self, api: client.CustomObjectsApi):
        self.api = api
    
    def get_custom_resource(
        self,
        group: str,
        version: str,
        namespace: str,
        plural: str,
        name: str
    ) -> Optional[dict]:
        """Get a namespaced custom resource."""
        try:
            return self.api.get_namespaced_custom_object(
                group=group,
                version=version,
                namespace=namespace,
                plural=plural,
                name=name
            )
        except ApiException as e:
            if e.status == 404:
                return None
            raise
    
    def list_custom_resources(
        self,
        group: str,
        version: str,
        namespace: str,
        plural: str,
        label_selector: str = None
    ) -> List[dict]:
        """List custom resources in namespace."""
        kwargs = {}
        if label_selector:
            kwargs['label_selector'] = label_selector
        
        response = self.api.list_namespaced_custom_object(
            group=group,
            version=version,
            namespace=namespace,
            plural=plural,
            **kwargs
        )
        return response.get('items', [])
    
    def create_custom_resource(
        self,
        group: str,
        version: str,
        namespace: str,
        plural: str,
        body: dict
    ) -> dict:
        """Create a custom resource."""
        return self.api.create_namespaced_custom_object(
            group=group,
            version=version,
            namespace=namespace,
            plural=plural,
            body=body
        )
    
    def patch_custom_resource(
        self,
        group: str,
        version: str,
        namespace: str,
        plural: str,
        name: str,
        body: dict
    ) -> dict:
        """Patch a custom resource."""
        return self.api.patch_namespaced_custom_object(
            group=group,
            version=version,
            namespace=namespace,
            plural=plural,
            name=name,
            body=body
        )
    
    def delete_custom_resource(
        self,
        group: str,
        version: str,
        namespace: str,
        plural: str,
        name: str
    ):
        """Delete a custom resource."""
        return self.api.delete_namespaced_custom_object(
            group=group,
            version=version,
            namespace=namespace,
            plural=plural,
            name=name
        )


# Example: Managing Istio VirtualServices
class VirtualServiceManager:
    """Manage Istio VirtualService resources."""
    
    GROUP = 'networking.istio.io'
    VERSION = 'v1beta1'
    PLURAL = 'virtualservices'
    
    def __init__(self, cr_manager: CustomResourceManager):
        self.cr = cr_manager
    
    def get(self, name: str, namespace: str) -> Optional[dict]:
        return self.cr.get_custom_resource(
            self.GROUP, self.VERSION, namespace, self.PLURAL, name
        )
    
    def list(self, namespace: str) -> List[dict]:
        return self.cr.list_custom_resources(
            self.GROUP, self.VERSION, namespace, self.PLURAL
        )
    
    def create(self, namespace: str, name: str, hosts: list, http_routes: list) -> dict:
        body = {
            'apiVersion': f'{self.GROUP}/{self.VERSION}',
            'kind': 'VirtualService',
            'metadata': {'name': name, 'namespace': namespace},
            'spec': {
                'hosts': hosts,
                'http': http_routes
            }
        }
        return self.cr.create_custom_resource(
            self.GROUP, self.VERSION, namespace, self.PLURAL, body
        )
```

---

## Week 3: Helm Automation with Python

### 3.1 Helm API Wrapper

**From workspace** `sbcp-platform-utils/sbcp_platform_utils/helm/helm_api.py`:

```python
import subprocess
import json
from typing import Optional, List, Dict
from pathlib import Path


class HelmApi:
    """Python wrapper for Helm CLI operations."""
    
    def __init__(
        self,
        namespace: str = 'default',
        kubeconfig: str = None,
        kube_context: str = None,
        debug: bool = False
    ):
        self.namespace = namespace
        self.kubeconfig = kubeconfig
        self.kube_context = kube_context
        self.debug = debug
    
    def _build_command(self, *args, **kwargs) -> List[str]:
        """Build helm command with common flags."""
        cmd = ['helm']
        cmd.extend(args)
        
        # Add namespace
        if '--namespace' not in args and '-n' not in args:
            cmd.extend(['--namespace', self.namespace])
        
        # Add kubeconfig
        if self.kubeconfig:
            cmd.extend(['--kubeconfig', self.kubeconfig])
        
        # Add context
        if self.kube_context:
            cmd.extend(['--kube-context', self.kube_context])
        
        # Add debug
        if self.debug:
            cmd.append('--debug')
        
        return cmd
    
    def _run(self, *args, **kwargs) -> subprocess.CompletedProcess:
        """Execute helm command."""
        cmd = self._build_command(*args)
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=kwargs.get('timeout', 300)
        )
        
        if result.returncode != 0:
            raise HelmError(
                f"Helm command failed: {' '.join(cmd)}\n"
                f"stderr: {result.stderr}"
            )
        
        return result
    
    def _run_json(self, *args, **kwargs) -> dict:
        """Execute helm command and parse JSON output."""
        args = list(args) + ['--output', 'json']
        result = self._run(*args, **kwargs)
        return json.loads(result.stdout) if result.stdout else {}
    
    def list_releases(self, all_namespaces: bool = False) -> List[dict]:
        """List Helm releases."""
        args = ['list']
        if all_namespaces:
            args.append('--all-namespaces')
        return self._run_json(*args)
    
    def get_release(self, name: str) -> Optional[dict]:
        """Get release details."""
        try:
            releases = self._run_json('list', '--filter', f'^{name}$')
            return releases[0] if releases else None
        except HelmError:
            return None
    
    def release_exists(self, name: str) -> bool:
        """Check if release exists."""
        return self.get_release(name) is not None
    
    def install(
        self,
        name: str,
        chart: str,
        values_files: List[str] = None,
        set_values: Dict[str, str] = None,
        version: str = None,
        wait: bool = True,
        timeout: int = 300,
        create_namespace: bool = False,
        atomic: bool = False
    ) -> dict:
        """
        Install a Helm chart.
        
        Args:
            name: Release name
            chart: Chart reference (repo/chart or path)
            values_files: List of values file paths
            set_values: Dict of key=value overrides
            version: Chart version
            wait: Wait for resources to be ready
            timeout: Timeout in seconds
            create_namespace: Create namespace if not exists
            atomic: Rollback on failure
        """
        args = ['install', name, chart]
        
        if version:
            args.extend(['--version', version])
        
        for vf in (values_files or []):
            args.extend(['--values', vf])
        
        for key, value in (set_values or {}).items():
            args.extend(['--set', f'{key}={value}'])
        
        if wait:
            args.append('--wait')
            args.extend(['--timeout', f'{timeout}s'])
        
        if create_namespace:
            args.append('--create-namespace')
        
        if atomic:
            args.append('--atomic')
        
        return self._run_json(*args, timeout=timeout + 60)
    
    def upgrade(
        self,
        name: str,
        chart: str,
        values_files: List[str] = None,
        set_values: Dict[str, str] = None,
        version: str = None,
        wait: bool = True,
        timeout: int = 300,
        install: bool = True,
        atomic: bool = False,
        reuse_values: bool = False
    ) -> dict:
        """Upgrade a Helm release (optionally install if not exists)."""
        args = ['upgrade', name, chart]
        
        if install:
            args.append('--install')
        
        if version:
            args.extend(['--version', version])
        
        for vf in (values_files or []):
            args.extend(['--values', vf])
        
        for key, value in (set_values or {}).items():
            args.extend(['--set', f'{key}={value}'])
        
        if wait:
            args.append('--wait')
            args.extend(['--timeout', f'{timeout}s'])
        
        if atomic:
            args.append('--atomic')
        
        if reuse_values:
            args.append('--reuse-values')
        
        return self._run_json(*args, timeout=timeout + 60)
    
    def uninstall(self, name: str, wait: bool = True) -> dict:
        """Uninstall a Helm release."""
        args = ['uninstall', name]
        if wait:
            args.append('--wait')
        
        result = self._run(*args)
        return {'status': 'uninstalled', 'name': name}
    
    def get_values(self, name: str, all_values: bool = False) -> dict:
        """Get values for a release."""
        args = ['get', 'values', name]
        if all_values:
            args.append('--all')
        return self._run_json(*args)
    
    def get_manifest(self, name: str) -> str:
        """Get rendered manifest for a release."""
        result = self._run('get', 'manifest', name)
        return result.stdout
    
    def template(
        self,
        name: str,
        chart: str,
        values_files: List[str] = None,
        set_values: Dict[str, str] = None,
        version: str = None
    ) -> str:
        """Render chart templates locally."""
        args = ['template', name, chart]
        
        if version:
            args.extend(['--version', version])
        
        for vf in (values_files or []):
            args.extend(['--values', vf])
        
        for key, value in (set_values or {}).items():
            args.extend(['--set', f'{key}={value}'])
        
        result = self._run(*args)
        return result.stdout
    
    def repo_add(self, name: str, url: str) -> dict:
        """Add a Helm repository."""
        self._run('repo', 'add', name, url)
        return {'name': name, 'url': url}
    
    def repo_update(self):
        """Update Helm repositories."""
        self._run('repo', 'update')


class HelmError(Exception):
    """Helm operation error."""
    pass


# Usage
helm = HelmApi(namespace='istio-system')

# Install Istio
helm.install(
    name='istio-base',
    chart='istio/base',
    version='1.20.0',
    wait=True,
    create_namespace=True
)

# Upgrade with values file
helm.upgrade(
    name='istiod',
    chart='istio/istiod',
    values_files=['values-production.yaml'],
    set_values={'pilot.resources.requests.cpu': '500m'},
    atomic=True
)

# Check release
release = helm.get_release('istiod')
print(f"Release status: {release['status']}")
```

### 3.2 Using the `sh` Library

The workspace uses the `sh` library for cleaner subprocess management:

```python
import sh
from typing import Optional


class HelmSh:
    """Helm wrapper using sh library."""
    
    def __init__(self, namespace: str = 'default'):
        self.namespace = namespace
        # Create helm command with default flags
        self.helm = sh.helm.bake(
            namespace=namespace,
            _timeout=300,
            _err_to_out=True
        )
    
    def list_releases(self) -> str:
        """List releases."""
        return self.helm.list('-o', 'json')
    
    def install(
        self,
        name: str,
        chart: str,
        values_file: str = None,
        wait: bool = True
    ):
        """Install chart."""
        args = [name, chart]
        kwargs = {}
        
        if values_file:
            kwargs['values'] = values_file
        if wait:
            kwargs['wait'] = True
        
        return self.helm.install(*args, **kwargs)
    
    def upgrade(self, name: str, chart: str, **kwargs):
        """Upgrade release."""
        return self.helm.upgrade(name, chart, install=True, **kwargs)
    
    def uninstall(self, name: str):
        """Uninstall release."""
        return self.helm.uninstall(name)


# sh library patterns
import sh

# Basic command execution
result = sh.ls('-la')
print(result)

# With error handling
try:
    sh.kubectl('get', 'pods', '-n', 'nonexistent')
except sh.ErrorReturnCode as e:
    print(f"Command failed: {e.stderr}")

# Background execution
process = sh.kubectl('logs', '-f', 'my-pod', _bg=True)
# ... do other things ...
process.wait()

# Piping
result = sh.kubectl('get', 'pods', '-o', 'json') | sh.jq('.items[].metadata.name')

# Iteration over output lines
for line in sh.kubectl('get', 'pods', '--no-headers', _iter=True):
    print(f"Pod: {line.strip()}")

# Timeout
try:
    sh.kubectl('wait', '--for=condition=ready', 'pod/my-pod', _timeout=60)
except sh.TimeoutException:
    print("Timed out waiting for pod")
```

---

## Week 4: GitLab API Integration

### 4.1 GitLab Client Setup

**From workspace** `env-config/library/module_utils/common_gitlab.py`:

```python
import gitlab
from typing import Optional, List
import os


def get_gitlab_client(
    url: str = None,
    token: str = None
) -> gitlab.Gitlab:
    """
    Initialize GitLab client.
    
    Args:
        url: GitLab URL (default: from GITLAB_URL env)
        token: Private token (default: from GITLAB_TOKEN env)
    """
    url = url or os.environ.get('GITLAB_URL', 'https://gitlab.com')
    token = token or os.environ.get('GITLAB_TOKEN')
    
    if not token:
        raise ValueError("GitLab token required (set GITLAB_TOKEN)")
    
    return gitlab.Gitlab(url, private_token=token)


class GitLabManager:
    """GitLab API manager."""
    
    def __init__(self, url: str = None, token: str = None):
        self.gl = get_gitlab_client(url, token)
        self._projects_cache = {}
    
    def get_project(self, project_id: str) -> gitlab.v4.objects.Project:
        """Get project by ID or path."""
        if project_id not in self._projects_cache:
            self._projects_cache[project_id] = self.gl.projects.get(project_id)
        return self._projects_cache[project_id]
    
    def search_projects(self, query: str) -> List[gitlab.v4.objects.Project]:
        """Search for projects."""
        return self.gl.projects.list(search=query, all=True)
```

### 4.2 Project Variable Management

```python
class ProjectVariableManager:
    """Manage GitLab project CI/CD variables."""
    
    def __init__(self, gl_manager: GitLabManager):
        self.gl = gl_manager
    
    def list_variables(self, project_id: str) -> List[dict]:
        """List all variables for a project."""
        project = self.gl.get_project(project_id)
        return [
            {
                'key': v.key,
                'value': v.value,
                'protected': v.protected,
                'masked': v.masked,
                'environment_scope': v.environment_scope
            }
            for v in project.variables.list(all=True)
        ]
    
    def get_variable(
        self,
        project_id: str,
        key: str,
        environment_scope: str = '*'
    ) -> Optional[dict]:
        """Get a specific variable."""
        project = self.gl.get_project(project_id)
        try:
            # GitLab API requires filter for environment scope
            var = project.variables.get(key, filter={'environment_scope': environment_scope})
            return {
                'key': var.key,
                'value': var.value,
                'protected': var.protected,
                'masked': var.masked,
                'environment_scope': var.environment_scope
            }
        except gitlab.exceptions.GitlabGetError:
            return None
    
    def set_variable(
        self,
        project_id: str,
        key: str,
        value: str,
        protected: bool = False,
        masked: bool = False,
        environment_scope: str = '*'
    ) -> dict:
        """Create or update a variable."""
        project = self.gl.get_project(project_id)
        
        try:
            # Try to get existing variable
            var = project.variables.get(key, filter={'environment_scope': environment_scope})
            # Update
            var.value = value
            var.protected = protected
            var.masked = masked
            var.save()
        except gitlab.exceptions.GitlabGetError:
            # Create new
            var = project.variables.create({
                'key': key,
                'value': value,
                'protected': protected,
                'masked': masked,
                'environment_scope': environment_scope
            })
        
        return {'key': var.key, 'value': var.value}
    
    def delete_variable(
        self,
        project_id: str,
        key: str,
        environment_scope: str = '*'
    ) -> bool:
        """Delete a variable."""
        project = self.gl.get_project(project_id)
        try:
            var = project.variables.get(key, filter={'environment_scope': environment_scope})
            var.delete()
            return True
        except gitlab.exceptions.GitlabGetError:
            return False
```

### 4.3 Merge Request Management

```python
from typing import List, Optional
from datetime import datetime


class MergeRequestManager:
    """Manage GitLab merge requests."""
    
    def __init__(self, gl_manager: GitLabManager):
        self.gl = gl_manager
    
    def list_merge_requests(
        self,
        project_id: str,
        state: str = 'opened',
        labels: List[str] = None,
        target_branch: str = None
    ) -> List[dict]:
        """List merge requests for a project."""
        project = self.gl.get_project(project_id)
        
        kwargs = {'state': state, 'all': True}
        if labels:
            kwargs['labels'] = labels
        if target_branch:
            kwargs['target_branch'] = target_branch
        
        mrs = project.mergerequests.list(**kwargs)
        return [self._mr_to_dict(mr) for mr in mrs]
    
    def _mr_to_dict(self, mr) -> dict:
        """Convert MR object to dictionary."""
        return {
            'iid': mr.iid,
            'title': mr.title,
            'state': mr.state,
            'source_branch': mr.source_branch,
            'target_branch': mr.target_branch,
            'author': mr.author['username'],
            'created_at': mr.created_at,
            'updated_at': mr.updated_at,
            'web_url': mr.web_url,
            'labels': mr.labels,
            'merge_status': mr.merge_status
        }
    
    def create_merge_request(
        self,
        project_id: str,
        source_branch: str,
        target_branch: str,
        title: str,
        description: str = '',
        labels: List[str] = None,
        remove_source_branch: bool = True,
        squash: bool = True
    ) -> dict:
        """Create a new merge request."""
        project = self.gl.get_project(project_id)
        
        mr = project.mergerequests.create({
            'source_branch': source_branch,
            'target_branch': target_branch,
            'title': title,
            'description': description,
            'labels': labels or [],
            'remove_source_branch': remove_source_branch,
            'squash': squash
        })
        
        return self._mr_to_dict(mr)
    
    def merge(
        self,
        project_id: str,
        mr_iid: int,
        merge_commit_message: str = None,
        squash: bool = True,
        remove_source_branch: bool = True
    ) -> dict:
        """Merge a merge request."""
        project = self.gl.get_project(project_id)
        mr = project.mergerequests.get(mr_iid)
        
        kwargs = {
            'squash': squash,
            'should_remove_source_branch': remove_source_branch
        }
        if merge_commit_message:
            kwargs['merge_commit_message'] = merge_commit_message
        
        mr.merge(**kwargs)
        
        # Refresh and return
        mr = project.mergerequests.get(mr_iid)
        return self._mr_to_dict(mr)
    
    def add_comment(
        self,
        project_id: str,
        mr_iid: int,
        body: str
    ) -> dict:
        """Add a comment to a merge request."""
        project = self.gl.get_project(project_id)
        mr = project.mergerequests.get(mr_iid)
        
        note = mr.notes.create({'body': body})
        return {
            'id': note.id,
            'body': note.body,
            'author': note.author['username'],
            'created_at': note.created_at
        }


# Usage
gl = GitLabManager()
mr_mgr = MergeRequestManager(gl)

# Create MR
mr = mr_mgr.create_merge_request(
    project_id='my-group/my-project',
    source_branch='feature/update-config',
    target_branch='main',
    title='Update configuration for production',
    description='## Changes\n- Updated database settings\n- Added new feature flags',
    labels=['config', 'production']
)

print(f"Created MR: {mr['web_url']}")

# Merge after approval
mr_mgr.merge('my-group/my-project', mr['iid'])
```

### 4.4 Pipeline Management

```python
class PipelineManager:
    """Manage GitLab CI/CD pipelines."""
    
    def __init__(self, gl_manager: GitLabManager):
        self.gl = gl_manager
    
    def list_pipelines(
        self,
        project_id: str,
        ref: str = None,
        status: str = None,
        per_page: int = 20
    ) -> List[dict]:
        """List pipelines for a project."""
        project = self.gl.get_project(project_id)
        
        kwargs = {'per_page': per_page}
        if ref:
            kwargs['ref'] = ref
        if status:
            kwargs['status'] = status
        
        pipelines = project.pipelines.list(**kwargs)
        return [
            {
                'id': p.id,
                'ref': p.ref,
                'status': p.status,
                'created_at': p.created_at,
                'updated_at': p.updated_at,
                'web_url': p.web_url
            }
            for p in pipelines
        ]
    
    def get_pipeline(self, project_id: str, pipeline_id: int) -> dict:
        """Get pipeline details."""
        project = self.gl.get_project(project_id)
        pipeline = project.pipelines.get(pipeline_id)
        
        return {
            'id': pipeline.id,
            'ref': pipeline.ref,
            'status': pipeline.status,
            'created_at': pipeline.created_at,
            'finished_at': pipeline.finished_at,
            'duration': pipeline.duration,
            'web_url': pipeline.web_url,
            'user': pipeline.user['username']
        }
    
    def trigger_pipeline(
        self,
        project_id: str,
        ref: str,
        variables: dict = None
    ) -> dict:
        """Trigger a new pipeline."""
        project = self.gl.get_project(project_id)
        
        kwargs = {'ref': ref}
        if variables:
            kwargs['variables'] = [
                {'key': k, 'value': v} for k, v in variables.items()
            ]
        
        pipeline = project.pipelines.create(kwargs)
        return {
            'id': pipeline.id,
            'ref': pipeline.ref,
            'status': pipeline.status,
            'web_url': pipeline.web_url
        }
    
    def cancel_pipeline(self, project_id: str, pipeline_id: int) -> dict:
        """Cancel a running pipeline."""
        project = self.gl.get_project(project_id)
        pipeline = project.pipelines.get(pipeline_id)
        pipeline.cancel()
        
        pipeline = project.pipelines.get(pipeline_id)
        return {'id': pipeline.id, 'status': pipeline.status}
    
    def retry_pipeline(self, project_id: str, pipeline_id: int) -> dict:
        """Retry a failed pipeline."""
        project = self.gl.get_project(project_id)
        pipeline = project.pipelines.get(pipeline_id)
        pipeline.retry()
        
        pipeline = project.pipelines.get(pipeline_id)
        return {'id': pipeline.id, 'status': pipeline.status}
    
    def wait_for_pipeline(
        self,
        project_id: str,
        pipeline_id: int,
        timeout: int = 1800,
        poll_interval: int = 30
    ) -> dict:
        """Wait for pipeline to complete."""
        import time
        
        start = time.time()
        terminal_states = {'success', 'failed', 'canceled', 'skipped'}
        
        while time.time() - start < timeout:
            pipeline = self.get_pipeline(project_id, pipeline_id)
            
            if pipeline['status'] in terminal_states:
                return pipeline
            
            time.sleep(poll_interval)
        
        raise TimeoutError(f"Pipeline {pipeline_id} did not complete in {timeout}s")


# Usage
pl_mgr = PipelineManager(gl)

# Trigger deployment pipeline
pipeline = pl_mgr.trigger_pipeline(
    project_id='infrastructure/terraform',
    ref='main',
    variables={
        'ENVIRONMENT': 'staging',
        'AUTO_APPLY': 'true'
    }
)

print(f"Triggered pipeline: {pipeline['web_url']}")

# Wait for completion
result = pl_mgr.wait_for_pipeline(
    project_id='infrastructure/terraform',
    pipeline_id=pipeline['id'],
    timeout=3600
)

if result['status'] == 'success':
    print("Pipeline succeeded!")
else:
    print(f"Pipeline {result['status']}")
```

---

## Week 5: Subprocess Management with `sh`

### 5.1 Basic sh Usage

The `sh` library provides a more Pythonic way to call shell commands:

```python
import sh
from sh import ErrorReturnCode, TimeoutException


# Basic commands
print(sh.ls('-la'))
print(sh.pwd())
print(sh.whoami())

# Commands with arguments
sh.mkdir('-p', 'path/to/dir')
sh.rm('-rf', 'old_directory')

# Capture output
output = sh.cat('/etc/hostname')
hostname = output.strip()

# Commands with hyphens - use underscore
sh.git_status = sh.git.bake('status')  # git-status becomes git.status

# Or use sh.Command for arbitrary commands
helm = sh.Command('helm')
kubectl = sh.Command('kubectl')
```

### 5.2 Error Handling

```python
import sh
from sh import ErrorReturnCode, ErrorReturnCode_1, TimeoutException


def safe_command(cmd, *args, **kwargs):
    """Execute command with error handling."""
    try:
        return cmd(*args, **kwargs)
    except ErrorReturnCode as e:
        print(f"Command failed with exit code {e.exit_code}")
        print(f"stdout: {e.stdout}")
        print(f"stderr: {e.stderr}")
        raise


# Specific exit codes
try:
    sh.grep('pattern', 'nonexistent_file')
except ErrorReturnCode_1:
    # grep returns 1 when no match found
    print("No matches found")
except ErrorReturnCode as e:
    # Other errors (file not found, etc.)
    print(f"Error: {e.stderr}")


# Timeout handling
try:
    sh.sleep(100, _timeout=5)
except TimeoutException:
    print("Command timed out")


# Ignore specific exit codes
result = sh.grep('maybe', 'file.txt', _ok_code=[0, 1])
# Won't raise exception on exit code 0 or 1
```

### 5.3 Baking Commands

Create reusable command templates:

```python
import sh


# Bake common options into commands
kubectl = sh.kubectl.bake(
    '--kubeconfig', '/path/to/kubeconfig',
    '--context', 'my-cluster',
    _timeout=120
)

# Now all kubectl calls use these options
pods = kubectl('get', 'pods', '-n', 'default')
services = kubectl('get', 'services', '-o', 'json')


# Bake for specific namespace
kubectl_istio = kubectl.bake('-n', 'istio-system')
istio_pods = kubectl_istio('get', 'pods')


# Bake Helm with registry
helm = sh.helm.bake(
    '--registry-config', '/path/to/registry.json'
)


# Chain baking
def get_kubectl(namespace: str, context: str = None):
    """Get kubectl baked for specific namespace."""
    cmd = sh.kubectl.bake('-n', namespace)
    if context:
        cmd = cmd.bake('--context', context)
    return cmd


kubectl_prod = get_kubectl('production', 'prod-cluster')
```

### 5.4 Advanced Patterns

```python
import sh
import json


# Piping commands
result = sh.kubectl('get', 'pods', '-o', 'json') | sh.jq('.items[].metadata.name')

# Iteration over output
for line in sh.kubectl('get', 'pods', '--no-headers', _iter=True):
    name, ready, status, restarts, age = line.split()
    print(f"Pod {name} is {status}")


# Background execution
process = sh.kubectl('logs', '-f', 'my-pod', _bg=True, _out='pod.log')
# ... do other things ...
process.wait()


# Callback for streaming output
def process_line(line):
    print(f"LOG: {line.strip()}")

sh.kubectl('logs', '-f', 'my-pod', _out=process_line, _bg=True)


# Running in specific directory
sh.git('status', _cwd='/path/to/repo')


# Environment variables
sh.terraform('apply', _env={'TF_VAR_region': 'eu-west-1'})


# Combined with JSON parsing
def kubectl_json(resource: str, namespace: str = 'default') -> dict:
    """Get Kubernetes resource as JSON."""
    output = sh.kubectl('get', resource, '-n', namespace, '-o', 'json')
    return json.loads(str(output))


pods = kubectl_json('pods', 'istio-system')
for pod in pods['items']:
    print(pod['metadata']['name'])
```

### 5.5 Workspace Pattern: Command Wrapper

**From workspace** style pattern:

```python
import sh
from typing import Optional, List
import logging

logger = logging.getLogger(__name__)


class KubectlWrapper:
    """Wrapper for kubectl commands with logging and error handling."""
    
    def __init__(
        self,
        kubeconfig: str = None,
        context: str = None,
        namespace: str = 'default'
    ):
        self.namespace = namespace
        
        # Build base command
        base_args = []
        if kubeconfig:
            base_args.extend(['--kubeconfig', kubeconfig])
        if context:
            base_args.extend(['--context', context])
        
        self._kubectl = sh.kubectl.bake(*base_args, _timeout=300)
    
    def _run(self, *args, namespace: str = None, **kwargs):
        """Run kubectl command with logging."""
        ns = namespace or self.namespace
        cmd_args = ['-n', ns] + list(args)
        
        logger.debug(f"kubectl {' '.join(cmd_args)}")
        
        try:
            return self._kubectl(*cmd_args, **kwargs)
        except sh.ErrorReturnCode as e:
            logger.error(f"kubectl failed: {e.stderr}")
            raise
    
    def get(self, resource: str, name: str = None, output: str = None) -> str:
        """Get resource(s)."""
        args = ['get', resource]
        if name:
            args.append(name)
        if output:
            args.extend(['-o', output])
        
        return str(self._run(*args))
    
    def get_json(self, resource: str, name: str = None) -> dict:
        """Get resource as JSON."""
        import json
        output = self.get(resource, name, output='json')
        return json.loads(output)
    
    def apply(self, file_or_content: str, is_file: bool = True) -> str:
        """Apply manifest."""
        if is_file:
            return str(self._run('apply', '-f', file_or_content))
        else:
            # Apply from stdin
            return str(self._kubectl('apply', '-f', '-', _in=file_or_content))
    
    def delete(self, resource: str, name: str = None, file: str = None) -> str:
        """Delete resource."""
        args = ['delete']
        if file:
            args.extend(['-f', file])
        else:
            args.extend([resource, name])
        
        return str(self._run(*args))
    
    def wait(
        self,
        resource: str,
        condition: str,
        timeout: int = 300
    ) -> bool:
        """Wait for condition on resource."""
        try:
            self._run(
                'wait', resource,
                f'--for={condition}',
                f'--timeout={timeout}s'
            )
            return True
        except sh.ErrorReturnCode:
            return False
    
    def exec(
        self,
        pod: str,
        command: List[str],
        container: str = None
    ) -> str:
        """Execute command in pod."""
        args = ['exec', pod]
        if container:
            args.extend(['-c', container])
        args.append('--')
        args.extend(command)
        
        return str(self._run(*args))


# Usage
kubectl = KubectlWrapper(
    kubeconfig='~/.kube/config',
    context='my-cluster',
    namespace='default'
)

# Get pods as JSON
pods = kubectl.get_json('pods')

# Apply manifest
kubectl.apply('deployment.yaml')

# Wait for rollout
kubectl.wait('deployment/nginx', 'condition=Available')

# Exec into pod
result = kubectl.exec('nginx-abc123', ['cat', '/etc/nginx/nginx.conf'])
```

---

## Week 6: Integration Patterns

### 6.1 Combining AWS + Kubernetes

```python
import boto3
from kubernetes import client, config
import base64
import tempfile


class EKSKubernetesClient:
    """Kubernetes client for EKS clusters using AWS credentials."""
    
    def __init__(self, cluster_name: str, region: str = None):
        self.cluster_name = cluster_name
        self.region = region or 'eu-central-1'
        self._eks = boto3.client('eks', region_name=self.region)
        self._k8s_client = None
    
    def _get_cluster_info(self) -> dict:
        """Get EKS cluster details."""
        response = self._eks.describe_cluster(name=self.cluster_name)
        return response['cluster']
    
    def _get_token(self) -> str:
        """Get authentication token for EKS."""
        from awscli.customizations.eks.get_token import STSClientFactory, TokenGenerator
        
        sts = boto3.client('sts', region_name=self.region)
        token_generator = TokenGenerator(sts)
        return token_generator.get_token(self.cluster_name)
    
    def get_client(self) -> client.CoreV1Api:
        """Get configured Kubernetes client."""
        if self._k8s_client is not None:
            return self._k8s_client
        
        cluster = self._get_cluster_info()
        
        # Create configuration
        configuration = client.Configuration()
        configuration.host = cluster['endpoint']
        
        # Set CA certificate
        ca_data = base64.b64decode(cluster['certificateAuthority']['data'])
        with tempfile.NamedTemporaryFile(delete=False, suffix='.crt') as ca_file:
            ca_file.write(ca_data)
            configuration.ssl_ca_cert = ca_file.name
        
        # Set token
        token = self._get_token()
        configuration.api_key = {'authorization': f'Bearer {token}'}
        
        # Create client
        api_client = client.ApiClient(configuration)
        self._k8s_client = client.CoreV1Api(api_client)
        
        return self._k8s_client
    
    def list_pods(self, namespace: str = 'default') -> list:
        """List pods in namespace."""
        api = self.get_client()
        pods = api.list_namespaced_pod(namespace)
        return [p.metadata.name for p in pods.items]


# Usage
eks_client = EKSKubernetesClient('my-cluster', 'eu-west-1')
pods = eks_client.list_pods('istio-system')
```

### 6.2 GitLab + Helm Deployment

```python
class DeploymentOrchestrator:
    """Orchestrate deployments via GitLab and Helm."""
    
    def __init__(
        self,
        gitlab_manager: GitLabManager,
        helm_api: HelmApi
    ):
        self.gl = gitlab_manager
        self.helm = helm_api
    
    def deploy_from_mr(
        self,
        project_id: str,
        mr_iid: int,
        environment: str = 'staging'
    ) -> dict:
        """Deploy changes from a merge request."""
        mr_mgr = MergeRequestManager(self.gl)
        mr = mr_mgr.get_merge_request(project_id, mr_iid)
        
        # Get values file from MR branch
        project = self.gl.get_project(project_id)
        values_content = project.files.get(
            f'environments/{environment}/values.yaml',
            ref=mr['source_branch']
        ).decode()
        
        # Write to temp file and deploy
        import tempfile
        with tempfile.NamedTemporaryFile(mode='w', suffix='.yaml', delete=False) as f:
            f.write(values_content)
            values_file = f.name
        
        # Deploy
        result = self.helm.upgrade(
            name=f'app-{environment}',
            chart='./charts/app',
            values_files=[values_file],
            wait=True
        )
        
        # Comment on MR
        mr_mgr.add_comment(
            project_id,
            mr_iid,
            f"✅ Deployed to {environment}\n"
            f"Release: {result.get('name')}\n"
            f"Status: {result.get('status')}"
        )
        
        return result
```

### 6.3 Full Pipeline Example

```python
class PlatformDeployer:
    """Full platform deployment orchestrator."""
    
    def __init__(self, config: dict):
        self.config = config
        
        # Initialize clients
        self.aws = AWSSession(region=config['aws_region'])
        self.k8s = KubernetesManager(
            kubeconfig=config.get('kubeconfig'),
            context=config.get('context')
        )
        self.helm = HelmApi(namespace=config.get('namespace', 'default'))
        self.gl = GitLabManager(
            url=config.get('gitlab_url'),
            token=config.get('gitlab_token')
        )
    
    def deploy_component(
        self,
        component_name: str,
        version: str,
        values: dict = None
    ) -> dict:
        """Deploy a platform component."""
        import logging
        logger = logging.getLogger(__name__)
        
        logger.info(f"Deploying {component_name} v{version}")
        
        # 1. Check prerequisites
        self._check_prerequisites(component_name)
        
        # 2. Prepare values
        final_values = self._prepare_values(component_name, version, values)
        
        # 3. Deploy via Helm
        result = self.helm.upgrade(
            name=component_name,
            chart=f'platform/{component_name}',
            version=version,
            set_values=final_values,
            wait=True,
            atomic=True
        )
        
        # 4. Verify deployment
        self._verify_deployment(component_name)
        
        logger.info(f"Successfully deployed {component_name}")
        return result
    
    def _check_prerequisites(self, component_name: str):
        """Check deployment prerequisites."""
        # Check namespace exists
        ns_mgr = NamespaceManager(self.k8s.core_v1)
        namespace = self.config.get('namespace', 'default')
        
        if not ns_mgr.namespace_exists(namespace):
            ns_mgr.create_namespace(
                namespace,
                labels={'managed-by': 'platform-deployer'}
            )
    
    def _prepare_values(
        self,
        component: str,
        version: str,
        override_values: dict = None
    ) -> dict:
        """Prepare Helm values."""
        # Base values from config
        values = {
            'image.tag': version,
            'environment': self.config.get('environment', 'dev'),
            'region': self.config.get('aws_region')
        }
        
        # Component-specific values
        component_config = self.config.get('components', {}).get(component, {})
        values.update(component_config)
        
        # Override values
        if override_values:
            values.update(override_values)
        
        return values
    
    def _verify_deployment(self, component_name: str):
        """Verify deployment is healthy."""
        deploy_mgr = DeploymentManager(self.k8s.apps_v1)
        namespace = self.config.get('namespace', 'default')
        
        # Wait for rollout
        success = deploy_mgr.wait_for_rollout(
            component_name,
            namespace,
            timeout=300
        )
        
        if not success:
            raise DeploymentError(f"Deployment {component_name} failed to become ready")


class DeploymentError(Exception):
    """Deployment failure."""
    pass
```

---

## Practice Exercises

### Exercise 1: AWS Resource Manager
Create a class that manages multiple AWS resources:
- List all EC2 instances with specific tags
- Start/stop instances by tag
- Create snapshots of EBS volumes
- Include proper error handling and logging

### Exercise 2: Kubernetes Deployment Monitor
Create a deployment monitor that:
- Watches deployments across multiple namespaces
- Reports on rollout status
- Alerts on failed deployments
- Stores metrics in a dict for reporting

### Exercise 3: GitLab Pipeline Trigger
Create a pipeline orchestrator that:
- Triggers pipelines for multiple projects
- Waits for all to complete
- Collects and reports results
- Handles failures gracefully

### Exercise 4: Full Stack Deployer
Combine everything into a deployer that:
- Checks AWS resources (EKS cluster, RDS)
- Verifies Kubernetes connectivity
- Deploys Helm charts with proper values
- Creates GitLab MR with deployment status

---

## Key Takeaways

1. **Boto3** - Use paginators, waiters, and proper error handling for AWS operations
2. **Kubernetes client** - Understand API groups (CoreV1, AppsV1, CustomObjects)
3. **Helm API** - Wrap CLI for consistent, testable deployments
4. **GitLab API** - Manage CI/CD programmatically for automation
5. **sh library** - Cleaner subprocess management with baking and piping
6. **Integration** - Combine libraries for end-to-end automation

---

**Next:** [Phase 5: Advanced Python & Testing](./phase-5-advanced.md) - Ansible modules, pytest mastery, mocking strategies, CLI development


---

# 🎓 BEGINNER / INTERMEDIATE / ADVANCED EXAMPLES

The following sections provide three levels of examples for each topic covered in Phase 4. This allows you to progressively deepen your understanding without searching the internet.

---

## AWS Boto3 - Three Level Examples

### 🟢 Beginner Level - Basic AWS Operations

```python
# WHAT IS BOTO3?
# Boto3 is the AWS SDK for Python - lets you interact with AWS services

import boto3

# CREATE A SESSION (uses default credentials from ~/.aws/credentials)
session = boto3.Session()

# Or specify profile
session = boto3.Session(profile_name='my-profile')

# Or specify region
session = boto3.Session(region_name='us-east-1')

# CREATE A CLIENT (low-level, service-specific)
s3_client = boto3.client('s3')
ec2_client = boto3.client('ec2')
eks_client = boto3.client('eks')

# CREATE A RESOURCE (high-level, object-oriented)
s3_resource = boto3.resource('s3')

# BASIC S3 OPERATIONS

# List all buckets
response = s3_client.list_buckets()
for bucket in response['Buckets']:
    print(f"Bucket: {bucket['Name']}")

# Upload a file
s3_client.upload_file(
    Filename='local-file.txt',
    Bucket='my-bucket',
    Key='remote/path/file.txt'
)

# Download a file
s3_client.download_file(
    Bucket='my-bucket',
    Key='remote/path/file.txt',
    Filename='downloaded-file.txt'
)

# Read object content
response = s3_client.get_object(Bucket='my-bucket', Key='config.json')
content = response['Body'].read().decode('utf-8')
print(content)

# BASIC EC2 OPERATIONS

# List all running instances
response = ec2_client.describe_instances(
    Filters=[
        {'Name': 'instance-state-name', 'Values': ['running']}
    ]
)

for reservation in response['Reservations']:
    for instance in reservation['Instances']:
        print(f"Instance: {instance['InstanceId']}")
        print(f"  Type: {instance['InstanceType']}")
        print(f"  State: {instance['State']['Name']}")

# Stop an instance
ec2_client.stop_instances(InstanceIds=['i-1234567890abcdef0'])

# Start an instance
ec2_client.start_instances(InstanceIds=['i-1234567890abcdef0'])

# ERROR HANDLING
from botocore.exceptions import ClientError

try:
    s3_client.get_object(Bucket='my-bucket', Key='missing-file.txt')
except ClientError as e:
    error_code = e.response['Error']['Code']
    if error_code == 'NoSuchKey':
        print("File not found!")
    else:
        raise
```

### 🟡 Intermediate Level - Sessions, Pagination, and Advanced Patterns

```python
import boto3
from botocore.exceptions import ClientError, WaiterError
from typing import List, Dict, Any, Iterator
import json

# SESSION MANAGEMENT

class AWSSession:
    """Manage AWS session with profile/region support."""
    
    def __init__(
        self,
        region: str = None,
        profile: str = None
    ):
        self.session = boto3.Session(
            region_name=region,
            profile_name=profile
        )
    
    def client(self, service: str):
        """Get a service client."""
        return self.session.client(service)
    
    def resource(self, service: str):
        """Get a service resource."""
        return self.session.resource(service)

# PAGINATION - Handle large result sets

def list_all_instances(ec2_client) -> List[Dict]:
    """List ALL instances using pagination."""
    instances = []
    
    # Create paginator
    paginator = ec2_client.get_paginator('describe_instances')
    
    # Iterate through pages
    for page in paginator.paginate():
        for reservation in page['Reservations']:
            for instance in reservation['Instances']:
                instances.append(instance)
    
    return instances

def list_all_objects(s3_client, bucket: str, prefix: str = '') -> Iterator[Dict]:
    """Generator that yields all objects in a bucket."""
    paginator = s3_client.get_paginator('list_objects_v2')
    
    for page in paginator.paginate(Bucket=bucket, Prefix=prefix):
        for obj in page.get('Contents', []):
            yield obj

# WAITERS - Wait for operations to complete

def wait_for_instance_running(ec2_client, instance_id: str, timeout: int = 300):
    """Wait for instance to be running."""
    waiter = ec2_client.get_waiter('instance_running')
    
    try:
        waiter.wait(
            InstanceIds=[instance_id],
            WaiterConfig={
                'Delay': 15,       # Check every 15 seconds
                'MaxAttempts': timeout // 15
            }
        )
        print(f"Instance {instance_id} is now running")
    except WaiterError as e:
        print(f"Timeout waiting for instance: {e}")
        raise

def wait_for_rds_available(rds_client, db_identifier: str):
    """Wait for RDS instance to be available."""
    waiter = rds_client.get_waiter('db_instance_available')
    waiter.wait(DBInstanceIdentifier=db_identifier)

# EKS OPERATIONS

def get_eks_cluster_info(eks_client, cluster_name: str) -> Dict:
    """Get EKS cluster details."""
    response = eks_client.describe_cluster(name=cluster_name)
    cluster = response['cluster']
    
    return {
        'name': cluster['name'],
        'endpoint': cluster['endpoint'],
        'ca_data': cluster['certificateAuthority']['data'],
        'version': cluster['version'],
        'status': cluster['status'],
        'arn': cluster['arn'],
    }

def list_eks_nodegroups(eks_client, cluster_name: str) -> List[Dict]:
    """List all nodegroups in a cluster."""
    nodegroups = []
    
    # List nodegroup names
    response = eks_client.list_nodegroups(clusterName=cluster_name)
    
    # Get details for each
    for ng_name in response['nodegroups']:
        ng_response = eks_client.describe_nodegroup(
            clusterName=cluster_name,
            nodegroupName=ng_name
        )
        nodegroups.append(ng_response['nodegroup'])
    
    return nodegroups

# S3 ADVANCED OPERATIONS

def upload_json(s3_client, bucket: str, key: str, data: Dict):
    """Upload JSON data to S3."""
    s3_client.put_object(
        Bucket=bucket,
        Key=key,
        Body=json.dumps(data, indent=2),
        ContentType='application/json'
    )

def download_json(s3_client, bucket: str, key: str) -> Dict:
    """Download and parse JSON from S3."""
    response = s3_client.get_object(Bucket=bucket, Key=key)
    content = response['Body'].read().decode('utf-8')
    return json.loads(content)

def copy_object(s3_client, src_bucket: str, src_key: str, 
                dst_bucket: str, dst_key: str):
    """Copy object between locations."""
    s3_client.copy_object(
        CopySource={'Bucket': src_bucket, 'Key': src_key},
        Bucket=dst_bucket,
        Key=dst_key
    )

# TAGGING PATTERNS

def get_instance_name(instance: Dict) -> str:
    """Get instance name from tags."""
    for tag in instance.get('Tags', []):
        if tag['Key'] == 'Name':
            return tag['Value']
    return instance['InstanceId']

def filter_by_tag(ec2_client, tag_key: str, tag_value: str) -> List[Dict]:
    """Filter instances by tag."""
    response = ec2_client.describe_instances(
        Filters=[
            {'Name': f'tag:{tag_key}', 'Values': [tag_value]}
        ]
    )
    
    instances = []
    for reservation in response['Reservations']:
        instances.extend(reservation['Instances'])
    return instances
```

### 🔴 Advanced Level - Production AWS Patterns

```python
import boto3
from botocore.exceptions import ClientError, BotoCoreError
from botocore.config import Config
from typing import Dict, Any, Optional, List, TypeVar, Generic
from dataclasses import dataclass, field
from abc import ABC, abstractmethod
import logging
import time
from functools import wraps
from contextlib import contextmanager

logger = logging.getLogger(__name__)

T = TypeVar('T')

# RETRY DECORATOR WITH EXPONENTIAL BACKOFF

def retry_with_backoff(
    max_retries: int = 3,
    base_delay: float = 1.0,
    max_delay: float = 30.0,
    exceptions: tuple = (ClientError,)
):
    """Decorator for retrying AWS operations with exponential backoff."""
    def decorator(func):
        @wraps(func)
        def wrapper(*args, **kwargs):
            last_exception = None
            for attempt in range(max_retries):
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    last_exception = e
                    
                    # Check if retryable
                    if isinstance(e, ClientError):
                        error_code = e.response['Error']['Code']
                        if error_code not in ('Throttling', 'RequestLimitExceeded', 'ServiceUnavailable'):
                            raise
                    
                    if attempt < max_retries - 1:
                        delay = min(base_delay * (2 ** attempt), max_delay)
                        logger.warning(f"Retry {attempt + 1}/{max_retries} after {delay}s: {e}")
                        time.sleep(delay)
            
            raise last_exception
        return wrapper
    return decorator

# AWS CLIENT WRAPPER WITH AUTO-RETRY

class AWSClient:
    """Production AWS client with built-in retry and error handling."""
    
    def __init__(
        self,
        service: str,
        region: str = None,
        profile: str = None,
        max_retries: int = 3
    ):
        # Configure retry behavior
        config = Config(
            retries={
                'max_attempts': max_retries,
                'mode': 'adaptive'  # or 'standard'
            },
            connect_timeout=5,
            read_timeout=30
        )
        
        self.session = boto3.Session(
            region_name=region,
            profile_name=profile
        )
        self.client = self.session.client(service, config=config)
        self.service = service
    
    def __getattr__(self, name):
        """Proxy method calls to the underlying client."""
        return getattr(self.client, name)

# S3 OPERATIONS CLASS

@dataclass
class S3Object:
    """Represents an S3 object."""
    bucket: str
    key: str
    size: int = 0
    last_modified: Optional[str] = None
    etag: Optional[str] = None

class S3Operations:
    """High-level S3 operations."""
    
    def __init__(self, client: AWSClient):
        self._client = client
    
    @retry_with_backoff(max_retries=3)
    def upload_file(
        self,
        local_path: str,
        bucket: str,
        key: str,
        metadata: Dict[str, str] = None
    ) -> S3Object:
        """Upload file with metadata."""
        extra_args = {}
        if metadata:
            extra_args['Metadata'] = metadata
        
        self._client.upload_file(
            Filename=local_path,
            Bucket=bucket,
            Key=key,
            ExtraArgs=extra_args
        )
        
        # Get object info
        response = self._client.head_object(Bucket=bucket, Key=key)
        return S3Object(
            bucket=bucket,
            key=key,
            size=response['ContentLength'],
            etag=response['ETag']
        )
    
    def list_objects(
        self,
        bucket: str,
        prefix: str = '',
        max_keys: int = None
    ) -> List[S3Object]:
        """List objects with optional limit."""
        objects = []
        paginator = self._client.get_paginator('list_objects_v2')
        
        config = {'Bucket': bucket, 'Prefix': prefix}
        if max_keys:
            config['MaxKeys'] = max_keys
        
        for page in paginator.paginate(**config):
            for obj in page.get('Contents', []):
                objects.append(S3Object(
                    bucket=bucket,
                    key=obj['Key'],
                    size=obj['Size'],
                    last_modified=str(obj['LastModified']),
                    etag=obj['ETag']
                ))
                
                if max_keys and len(objects) >= max_keys:
                    return objects
        
        return objects
    
    @contextmanager
    def temporary_download(self, bucket: str, key: str):
        """Context manager for temporary file download."""
        import tempfile
        import os
        
        with tempfile.NamedTemporaryFile(delete=False) as tmp:
            tmp_path = tmp.name
        
        try:
            self._client.download_file(bucket, key, tmp_path)
            yield tmp_path
        finally:
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)

# EKS KUBECONFIG GENERATOR

class EKSKubeconfigGenerator:
    """Generate kubeconfig for EKS cluster."""
    
    def __init__(self, eks_client, sts_client):
        self._eks = eks_client
        self._sts = sts_client
    
    def generate(self, cluster_name: str) -> Dict[str, Any]:
        """Generate kubeconfig dict."""
        cluster = self._eks.describe_cluster(name=cluster_name)['cluster']
        
        return {
            'apiVersion': 'v1',
            'kind': 'Config',
            'clusters': [{
                'name': cluster_name,
                'cluster': {
                    'server': cluster['endpoint'],
                    'certificate-authority-data': cluster['certificateAuthority']['data']
                }
            }],
            'contexts': [{
                'name': cluster_name,
                'context': {
                    'cluster': cluster_name,
                    'user': cluster_name
                }
            }],
            'current-context': cluster_name,
            'users': [{
                'name': cluster_name,
                'user': {
                    'exec': {
                        'apiVersion': 'client.authentication.k8s.io/v1beta1',
                        'command': 'aws',
                        'args': [
                            'eks', 'get-token',
                            '--cluster-name', cluster_name
                        ]
                    }
                }
            }]
        }

# EC2 INSTANCE MANAGER

@dataclass
class EC2Instance:
    """EC2 instance representation."""
    instance_id: str
    name: str
    state: str
    instance_type: str
    private_ip: Optional[str] = None
    public_ip: Optional[str] = None
    tags: Dict[str, str] = field(default_factory=dict)

class EC2Manager:
    """Manage EC2 instances."""
    
    def __init__(self, client: AWSClient):
        self._client = client
    
    def _parse_instance(self, data: Dict) -> EC2Instance:
        """Parse EC2 instance data."""
        tags = {t['Key']: t['Value'] for t in data.get('Tags', [])}
        
        return EC2Instance(
            instance_id=data['InstanceId'],
            name=tags.get('Name', data['InstanceId']),
            state=data['State']['Name'],
            instance_type=data['InstanceType'],
            private_ip=data.get('PrivateIpAddress'),
            public_ip=data.get('PublicIpAddress'),
            tags=tags
        )
    
    def list_instances(
        self,
        filters: Dict[str, List[str]] = None
    ) -> List[EC2Instance]:
        """List instances with optional filters."""
        aws_filters = []
        if filters:
            for key, values in filters.items():
                aws_filters.append({'Name': key, 'Values': values})
        
        instances = []
        paginator = self._client.get_paginator('describe_instances')
        
        for page in paginator.paginate(Filters=aws_filters):
            for reservation in page['Reservations']:
                for instance in reservation['Instances']:
                    instances.append(self._parse_instance(instance))
        
        return instances
    
    @retry_with_backoff()
    def start_instance(self, instance_id: str, wait: bool = True) -> EC2Instance:
        """Start an instance."""
        self._client.start_instances(InstanceIds=[instance_id])
        
        if wait:
            waiter = self._client.get_waiter('instance_running')
            waiter.wait(InstanceIds=[instance_id])
        
        response = self._client.describe_instances(InstanceIds=[instance_id])
        return self._parse_instance(response['Reservations'][0]['Instances'][0])
    
    @retry_with_backoff()
    def stop_instance(self, instance_id: str, wait: bool = True) -> EC2Instance:
        """Stop an instance."""
        self._client.stop_instances(InstanceIds=[instance_id])
        
        if wait:
            waiter = self._client.get_waiter('instance_stopped')
            waiter.wait(InstanceIds=[instance_id])
        
        response = self._client.describe_instances(InstanceIds=[instance_id])
        return self._parse_instance(response['Reservations'][0]['Instances'][0])

# USAGE
# client = AWSClient('ec2', region='us-east-1')
# manager = EC2Manager(client)
# 
# instances = manager.list_instances({'tag:Environment': ['production']})
# for inst in instances:
#     print(f"{inst.name}: {inst.state}")
```

---

## Kubernetes Python Client - Three Level Examples

### 🟢 Beginner Level - Basic Kubernetes Operations

```python
from kubernetes import client, config

# LOAD CONFIGURATION

# Option 1: Load from default kubeconfig (~/.kube/config)
config.load_kube_config()

# Option 2: Load from specific file
config.load_kube_config(config_file='/path/to/kubeconfig')

# Option 3: Load in-cluster config (when running inside K8s)
# config.load_incluster_config()

# CREATE API CLIENTS
v1 = client.CoreV1Api()           # Pods, Services, ConfigMaps, Secrets
apps_v1 = client.AppsV1Api()      # Deployments, StatefulSets, DaemonSets

# LIST PODS
pods = v1.list_namespaced_pod(namespace='default')
for pod in pods.items:
    print(f"Pod: {pod.metadata.name}")
    print(f"  Status: {pod.status.phase}")
    print(f"  IP: {pod.status.pod_ip}")

# LIST ALL PODS IN ALL NAMESPACES
all_pods = v1.list_pod_for_all_namespaces()
for pod in all_pods.items:
    print(f"{pod.metadata.namespace}/{pod.metadata.name}: {pod.status.phase}")

# GET A SPECIFIC POD
try:
    pod = v1.read_namespaced_pod(name='nginx', namespace='default')
    print(f"Found pod: {pod.metadata.name}")
except client.ApiException as e:
    if e.status == 404:
        print("Pod not found")
    else:
        raise

# LIST NAMESPACES
namespaces = v1.list_namespace()
for ns in namespaces.items:
    print(f"Namespace: {ns.metadata.name}")

# LIST DEPLOYMENTS
deployments = apps_v1.list_namespaced_deployment(namespace='default')
for dep in deployments.items:
    print(f"Deployment: {dep.metadata.name}")
    print(f"  Replicas: {dep.status.ready_replicas}/{dep.spec.replicas}")

# GET POD LOGS
logs = v1.read_namespaced_pod_log(
    name='nginx',
    namespace='default',
    tail_lines=100
)
print(logs)
```

### 🟡 Intermediate Level - CRUD Operations and Watching

```python
from kubernetes import client, config, watch
from kubernetes.client.rest import ApiException
from typing import Dict, List, Optional
import yaml

config.load_kube_config()

v1 = client.CoreV1Api()
apps_v1 = client.AppsV1Api()

# CREATE A NAMESPACE
def create_namespace(name: str, labels: Dict[str, str] = None) -> bool:
    """Create a namespace."""
    body = client.V1Namespace(
        metadata=client.V1ObjectMeta(
            name=name,
            labels=labels or {}
        )
    )
    
    try:
        v1.create_namespace(body)
        print(f"Created namespace: {name}")
        return True
    except ApiException as e:
        if e.status == 409:  # Already exists
            print(f"Namespace {name} already exists")
            return True
        raise

# CREATE A CONFIGMAP
def create_configmap(
    name: str,
    namespace: str,
    data: Dict[str, str]
) -> bool:
    """Create a ConfigMap."""
    body = client.V1ConfigMap(
        metadata=client.V1ObjectMeta(name=name),
        data=data
    )
    
    try:
        v1.create_namespaced_config_map(
            namespace=namespace,
            body=body
        )
        return True
    except ApiException as e:
        if e.status == 409:
            # Update if exists
            v1.patch_namespaced_config_map(
                name=name,
                namespace=namespace,
                body=body
            )
            return True
        raise

# CREATE A DEPLOYMENT FROM YAML
def create_deployment_from_yaml(yaml_content: str, namespace: str):
    """Create deployment from YAML string."""
    body = yaml.safe_load(yaml_content)
    
    try:
        apps_v1.create_namespaced_deployment(
            namespace=namespace,
            body=body
        )
        print(f"Created deployment: {body['metadata']['name']}")
    except ApiException as e:
        if e.status == 409:
            # Patch if exists
            apps_v1.patch_namespaced_deployment(
                name=body['metadata']['name'],
                namespace=namespace,
                body=body
            )
            print(f"Updated deployment: {body['metadata']['name']}")

# SCALE A DEPLOYMENT
def scale_deployment(name: str, namespace: str, replicas: int):
    """Scale a deployment."""
    body = {"spec": {"replicas": replicas}}
    
    apps_v1.patch_namespaced_deployment_scale(
        name=name,
        namespace=namespace,
        body=body
    )
    print(f"Scaled {name} to {replicas} replicas")

# WATCH FOR POD EVENTS
def watch_pods(namespace: str, timeout: int = 60):
    """Watch for pod events in a namespace."""
    w = watch.Watch()
    
    for event in w.stream(
        v1.list_namespaced_pod,
        namespace=namespace,
        timeout_seconds=timeout
    ):
        event_type = event['type']
        pod = event['object']
        print(f"{event_type}: {pod.metadata.name} - {pod.status.phase}")

# DELETE WITH GRACE PERIOD
def delete_pod(name: str, namespace: str, grace_period: int = 30):
    """Delete a pod with grace period."""
    body = client.V1DeleteOptions(
        grace_period_seconds=grace_period,
        propagation_policy='Foreground'
    )
    
    v1.delete_namespaced_pod(
        name=name,
        namespace=namespace,
        body=body
    )

# LABEL SELECTOR
def get_pods_by_label(namespace: str, label_selector: str) -> List[str]:
    """Get pods matching label selector."""
    # label_selector examples: "app=nginx", "env=prod,tier=frontend"
    pods = v1.list_namespaced_pod(
        namespace=namespace,
        label_selector=label_selector
    )
    return [pod.metadata.name for pod in pods.items]

# FIELD SELECTOR
def get_running_pods(namespace: str) -> List[str]:
    """Get only running pods."""
    pods = v1.list_namespaced_pod(
        namespace=namespace,
        field_selector='status.phase=Running'
    )
    return [pod.metadata.name for pod in pods.items]

# POD EXEC
from kubernetes.stream import stream

def exec_in_pod(
    name: str,
    namespace: str,
    command: List[str],
    container: str = None
) -> str:
    """Execute command in a pod."""
    kwargs = {
        'name': name,
        'namespace': namespace,
        'command': command,
        'stderr': True,
        'stdin': False,
        'stdout': True,
        'tty': False
    }
    if container:
        kwargs['container'] = container
    
    response = stream(v1.connect_get_namespaced_pod_exec, **kwargs)
    return response
```

### 🔴 Advanced Level - Production Kubernetes Patterns

```python
from kubernetes import client, config, watch
from kubernetes.client.rest import ApiException
from typing import Dict, List, Optional, Any, Callable
from dataclasses import dataclass, field
from abc import ABC, abstractmethod
import threading
import time
import logging

logger = logging.getLogger(__name__)

# KUBERNETES CLIENT MANAGER

class KubernetesClient:
    """Production Kubernetes client with multi-cluster support."""
    
    _instances: Dict[str, 'KubernetesClient'] = {}
    
    def __init__(self, context: str = None, config_file: str = None):
        self.context = context
        self.config_file = config_file
        self._load_config()
        self._init_clients()
    
    def _load_config(self):
        """Load kubeconfig."""
        try:
            if self.config_file:
                config.load_kube_config(
                    config_file=self.config_file,
                    context=self.context
                )
            else:
                try:
                    config.load_incluster_config()
                except config.ConfigException:
                    config.load_kube_config(context=self.context)
        except Exception as e:
            logger.error(f"Failed to load kubeconfig: {e}")
            raise
    
    def _init_clients(self):
        """Initialize API clients."""
        self.core_v1 = client.CoreV1Api()
        self.apps_v1 = client.AppsV1Api()
        self.networking_v1 = client.NetworkingV1Api()
        self.batch_v1 = client.BatchV1Api()
        self.custom_objects = client.CustomObjectsApi()
    
    @classmethod
    def get_instance(cls, context: str = None) -> 'KubernetesClient':
        """Get or create client instance."""
        key = context or 'default'
        if key not in cls._instances:
            cls._instances[key] = cls(context=context)
        return cls._instances[key]

# RESOURCE WATCHER

@dataclass
class WatchEvent:
    """Kubernetes watch event."""
    event_type: str  # ADDED, MODIFIED, DELETED
    resource: Any
    namespace: str
    name: str

class ResourceWatcher:
    """Watch Kubernetes resources for changes."""
    
    def __init__(self, k8s_client: KubernetesClient):
        self._client = k8s_client
        self._watchers: Dict[str, threading.Thread] = {}
        self._stop_events: Dict[str, threading.Event] = {}
    
    def watch_deployments(
        self,
        namespace: str,
        callback: Callable[[WatchEvent], None],
        label_selector: str = None
    ):
        """Watch deployments in a namespace."""
        key = f"deployments-{namespace}"
        
        if key in self._watchers and self._watchers[key].is_alive():
            logger.warning(f"Already watching {key}")
            return
        
        self._stop_events[key] = threading.Event()
        
        def _watch():
            w = watch.Watch()
            while not self._stop_events[key].is_set():
                try:
                    for event in w.stream(
                        self._client.apps_v1.list_namespaced_deployment,
                        namespace=namespace,
                        label_selector=label_selector,
                        timeout_seconds=60
                    ):
                        if self._stop_events[key].is_set():
                            break
                        
                        obj = event['object']
                        watch_event = WatchEvent(
                            event_type=event['type'],
                            resource=obj,
                            namespace=obj.metadata.namespace,
                            name=obj.metadata.name
                        )
                        callback(watch_event)
                except Exception as e:
                    logger.error(f"Watch error: {e}")
                    time.sleep(5)
        
        thread = threading.Thread(target=_watch, daemon=True)
        thread.start()
        self._watchers[key] = thread
    
    def stop_all(self):
        """Stop all watchers."""
        for event in self._stop_events.values():
            event.set()

# DEPLOYMENT MANAGER

@dataclass
class DeploymentStatus:
    """Deployment status."""
    name: str
    namespace: str
    replicas: int
    ready_replicas: int
    available_replicas: int
    is_ready: bool
    conditions: List[Dict[str, str]] = field(default_factory=list)

class DeploymentManager:
    """Manage Kubernetes deployments."""
    
    def __init__(self, k8s_client: KubernetesClient):
        self._client = k8s_client
    
    def get_status(self, name: str, namespace: str) -> DeploymentStatus:
        """Get deployment status."""
        dep = self._client.apps_v1.read_namespaced_deployment(
            name=name,
            namespace=namespace
        )
        
        status = dep.status
        return DeploymentStatus(
            name=name,
            namespace=namespace,
            replicas=dep.spec.replicas or 0,
            ready_replicas=status.ready_replicas or 0,
            available_replicas=status.available_replicas or 0,
            is_ready=(status.ready_replicas or 0) == (dep.spec.replicas or 0),
            conditions=[
                {'type': c.type, 'status': c.status, 'reason': c.reason}
                for c in (status.conditions or [])
            ]
        )
    
    def wait_for_ready(
        self,
        name: str,
        namespace: str,
        timeout: int = 300
    ) -> bool:
        """Wait for deployment to be ready."""
        start_time = time.time()
        
        while time.time() - start_time < timeout:
            status = self.get_status(name, namespace)
            
            if status.is_ready:
                logger.info(f"Deployment {name} is ready")
                return True
            
            logger.info(
                f"Waiting for {name}: {status.ready_replicas}/{status.replicas}"
            )
            time.sleep(5)
        
        logger.error(f"Timeout waiting for deployment {name}")
        return False
    
    def rolling_restart(self, name: str, namespace: str):
        """Trigger a rolling restart."""
        import datetime
        
        # Patch with annotation to trigger restart
        patch = {
            'spec': {
                'template': {
                    'metadata': {
                        'annotations': {
                            'kubectl.kubernetes.io/restartedAt': 
                                datetime.datetime.now().isoformat()
                        }
                    }
                }
            }
        }
        
        self._client.apps_v1.patch_namespaced_deployment(
            name=name,
            namespace=namespace,
            body=patch
        )
        logger.info(f"Triggered rolling restart for {name}")

# CUSTOM RESOURCE MANAGER

class CustomResourceManager:
    """Manage Custom Resources."""
    
    def __init__(self, k8s_client: KubernetesClient):
        self._client = k8s_client
    
    def get(
        self,
        group: str,
        version: str,
        plural: str,
        name: str,
        namespace: str = None
    ) -> Dict[str, Any]:
        """Get a custom resource."""
        if namespace:
            return self._client.custom_objects.get_namespaced_custom_object(
                group=group,
                version=version,
                namespace=namespace,
                plural=plural,
                name=name
            )
        else:
            return self._client.custom_objects.get_cluster_custom_object(
                group=group,
                version=version,
                plural=plural,
                name=name
            )
    
    def create_or_update(
        self,
        group: str,
        version: str,
        plural: str,
        body: Dict[str, Any],
        namespace: str = None
    ) -> Dict[str, Any]:
        """Create or update a custom resource."""
        name = body['metadata']['name']
        
        try:
            if namespace:
                return self._client.custom_objects.create_namespaced_custom_object(
                    group=group,
                    version=version,
                    namespace=namespace,
                    plural=plural,
                    body=body
                )
            else:
                return self._client.custom_objects.create_cluster_custom_object(
                    group=group,
                    version=version,
                    plural=plural,
                    body=body
                )
        except ApiException as e:
            if e.status == 409:  # Conflict - already exists
                if namespace:
                    return self._client.custom_objects.patch_namespaced_custom_object(
                        group=group,
                        version=version,
                        namespace=namespace,
                        plural=plural,
                        name=name,
                        body=body
                    )
                else:
                    return self._client.custom_objects.patch_cluster_custom_object(
                        group=group,
                        version=version,
                        plural=plural,
                        name=name,
                        body=body
                    )
            raise

# NAMESPACE MANAGER WITH CLEANUP

class NamespaceManager:
    """Manage namespaces with safe cleanup."""
    
    PROTECTED_NAMESPACES = {
        'default', 'kube-system', 'kube-public', 'kube-node-lease'
    }
    
    def __init__(self, k8s_client: KubernetesClient):
        self._client = k8s_client
    
    def delete_namespace(
        self,
        name: str,
        force: bool = False,
        timeout: int = 300
    ) -> bool:
        """Delete namespace with safety checks."""
        if name in self.PROTECTED_NAMESPACES and not force:
            raise ValueError(f"Cannot delete protected namespace: {name}")
        
        try:
            self._client.core_v1.delete_namespace(name=name)
        except ApiException as e:
            if e.status == 404:
                return True  # Already deleted
            raise
        
        # Wait for deletion
        start_time = time.time()
        while time.time() - start_time < timeout:
            try:
                self._client.core_v1.read_namespace(name=name)
                time.sleep(5)
            except ApiException as e:
                if e.status == 404:
                    return True
                raise
        
        return False
```

---

# 🏁 Phase 4 Summary

You now have three levels of examples for Cloud & DevOps topics:

| Topic | Beginner | Intermediate | Advanced |
|-------|----------|--------------|----------|
| Boto3 Basics | Clients, S3, EC2 | Pagination, waiters | Retry, managers |
| AWS Services | List, get operations | CRUD, filtering | Production wrappers |
| Kubernetes Client | Load config, list pods | CRUD, watch, exec | Multi-cluster, managers |
| K8s Resources | Pods, namespaces | Deployments, ConfigMaps | Custom resources |

**Next:** Continue to [Phase 5 - Advanced Python](./phase-5-advanced.md) for testing, mocking, and CLI development!
