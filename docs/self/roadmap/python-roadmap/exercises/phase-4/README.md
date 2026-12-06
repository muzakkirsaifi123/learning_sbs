# Phase 4 Exercises: Cloud & DevOps Integration

[⬅️ Back to Phase 4](../../phase-4-cloud-devops.md) | [📚 Main Roadmap](../../README.md)

Complete these exercises after studying each week's topics. Each exercise has a collapsible solution - try to solve it yourself first!

---

## Week 1-2 Exercises: AWS with Boto3

### Exercise 4.1: AWS Session Management {#exercise-41-aws-session-management}

**Objective**: Create a reusable AWS session manager with caching and role assumption.

```python
import boto3
import os
from typing import Optional, Any

class AWSSessionManager:
    """
    Manage AWS sessions with region and profile support.
    
    Features:
    - Create sessions with specific region/profile
    - Cache clients for reuse
    - Support for assuming roles
    - Environment variable fallback
    """
    
    def __init__(self, region: str = None, profile: str = None):
        """
        Initialize session.
        Region order: parameter > AWS_REGION env > default (eu-central-1)
        """
        pass
    
    def get_client(self, service: str):
        """Get client for service (cached)."""
        pass
    
    def get_resource(self, service: str):
        """Get resource for service (cached)."""
        pass
    
    def assume_role(self, role_arn: str, session_name: str = "AssumedSession"):
        """Return new AWSSessionManager with assumed role credentials."""
        pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import boto3
import os
from typing import Optional, Any, Dict


class AWSSessionManager:
    """
    Manage AWS sessions with region and profile support.
    
    Features:
    - Create sessions with specific region/profile
    - Cache clients for reuse
    - Support for assuming roles
    - Environment variable fallback
    """
    
    DEFAULT_REGION = "eu-central-1"
    
    def __init__(
        self,
        region: str = None,
        profile: str = None,
        credentials: Dict[str, str] = None
    ):
        """
        Initialize session.
        
        Args:
            region: AWS region (falls back to AWS_REGION env, then default)
            profile: AWS profile name (falls back to AWS_PROFILE env)
            credentials: Dict with aws_access_key_id, aws_secret_access_key,
                        aws_session_token (for assumed roles)
        """
        # Determine region
        self.region = region or os.getenv("AWS_REGION", self.DEFAULT_REGION)
        
        # Determine profile
        self.profile = profile or os.getenv("AWS_PROFILE")
        
        # Create session
        if credentials:
            # Use explicit credentials (from role assumption)
            self._session = boto3.Session(
                region_name=self.region,
                aws_access_key_id=credentials.get("aws_access_key_id"),
                aws_secret_access_key=credentials.get("aws_secret_access_key"),
                aws_session_token=credentials.get("aws_session_token"),
            )
        elif self.profile:
            # Use named profile
            self._session = boto3.Session(
                region_name=self.region,
                profile_name=self.profile,
            )
        else:
            # Use default credential chain
            self._session = boto3.Session(region_name=self.region)
        
        # Caches for clients and resources
        self._clients: Dict[str, Any] = {}
        self._resources: Dict[str, Any] = {}
    
    @property
    def session(self) -> boto3.Session:
        """Get the underlying boto3 Session."""
        return self._session
    
    def get_client(self, service: str) -> Any:
        """
        Get client for AWS service (cached).
        
        Args:
            service: AWS service name (e.g., "ec2", "s3", "sts")
        
        Returns:
            boto3 service client
        """
        if service not in self._clients:
            self._clients[service] = self._session.client(service)
        return self._clients[service]
    
    def get_resource(self, service: str) -> Any:
        """
        Get resource for AWS service (cached).
        
        Args:
            service: AWS service name (e.g., "s3", "ec2", "dynamodb")
        
        Returns:
            boto3 service resource
        """
        if service not in self._resources:
            self._resources[service] = self._session.resource(service)
        return self._resources[service]
    
    def assume_role(
        self,
        role_arn: str,
        session_name: str = "AssumedSession",
        duration_seconds: int = 3600
    ) -> "AWSSessionManager":
        """
        Assume an IAM role and return new session manager.
        
        Args:
            role_arn: ARN of role to assume
            session_name: Name for the assumed session
            duration_seconds: Session duration (default: 1 hour)
        
        Returns:
            New AWSSessionManager with assumed role credentials
        """
        sts_client = self.get_client("sts")
        
        response = sts_client.assume_role(
            RoleArn=role_arn,
            RoleSessionName=session_name,
            DurationSeconds=duration_seconds,
        )
        
        credentials = response["Credentials"]
        
        return AWSSessionManager(
            region=self.region,
            credentials={
                "aws_access_key_id": credentials["AccessKeyId"],
                "aws_secret_access_key": credentials["SecretAccessKey"],
                "aws_session_token": credentials["SessionToken"],
            }
        )
    
    def get_account_id(self) -> str:
        """Get current AWS account ID."""
        sts = self.get_client("sts")
        return sts.get_caller_identity()["Account"]
    
    def get_caller_identity(self) -> Dict[str, str]:
        """Get full caller identity."""
        sts = self.get_client("sts")
        return sts.get_caller_identity()
    
    def clear_cache(self):
        """Clear cached clients and resources."""
        self._clients.clear()
        self._resources.clear()
    
    def __repr__(self) -> str:
        return f"AWSSessionManager(region={self.region!r}, profile={self.profile!r})"


# Test
if __name__ == "__main__":
    # Basic usage
    aws = AWSSessionManager(region="eu-west-1")
    print(f"Session: {aws}")
    
    # Get clients (cached)
    ec2 = aws.get_client("ec2")
    s3 = aws.get_client("s3")
    
    # Same instance returned
    ec2_again = aws.get_client("ec2")
    print(f"Same EC2 client: {ec2 is ec2_again}")  # True
    
    # Get resource
    s3_resource = aws.get_resource("s3")
    
    # Get identity
    try:
        identity = aws.get_caller_identity()
        print(f"Account: {identity['Account']}")
        print(f"User ARN: {identity['Arn']}")
    except Exception as e:
        print(f"Could not get identity (need AWS credentials): {e}")
```

**Key Points**:
- Region priority: parameter > environment variable > default
- Cache clients to avoid recreating them
- Support both profile-based and credential-based authentication
- Role assumption returns a new session manager
- Always handle the case where credentials aren't configured

</details>

---

### Exercise 4.2: EC2 Instance Manager {#exercise-42-ec2-instance-manager}

**Objective**: Create utilities for managing EC2 instances with filtering and state management.

```python
class EC2Manager:
    """
    Manage EC2 instances.
    
    Methods:
    - list_instances(filters: dict = None) -> list
    - find_by_name(name: str) -> list
    - find_by_tag(tag_key: str, tag_value: str) -> list
    - start_instances(instance_ids: list) -> dict
    - stop_instances(instance_ids: list) -> dict
    - get_instance_status_summary() -> dict
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from typing import Dict, List, Optional, Any
import time


class EC2Manager:
    """Manage EC2 instances."""
    
    def __init__(self, aws: 'AWSSessionManager'):
        """
        Initialize with AWS session.
        
        Args:
            aws: AWSSessionManager instance
        """
        self.ec2 = aws.get_client("ec2")
        self.ec2_resource = aws.get_resource("ec2")
    
    def list_instances(
        self,
        filters: Dict[str, List[str]] = None,
        states: List[str] = None
    ) -> List[Dict[str, Any]]:
        """
        List EC2 instances with optional filters.
        
        Args:
            filters: Dict of filter name to values
                     e.g., {"tag:Environment": ["prod"]}
            states: List of states to filter by
                    e.g., ["running", "stopped"]
        
        Returns:
            List of instance dictionaries
        """
        # Build filter list
        filter_list = []
        
        if filters:
            for name, values in filters.items():
                filter_list.append({
                    "Name": name,
                    "Values": values if isinstance(values, list) else [values]
                })
        
        if states:
            filter_list.append({
                "Name": "instance-state-name",
                "Values": states
            })
        
        # Use paginator for large results
        paginator = self.ec2.get_paginator("describe_instances")
        
        instances = []
        page_iterator = paginator.paginate(
            Filters=filter_list if filter_list else []
        )
        
        for page in page_iterator:
            for reservation in page["Reservations"]:
                for instance in reservation["Instances"]:
                    instances.append(self._parse_instance(instance))
        
        return instances
    
    def _parse_instance(self, instance: dict) -> Dict[str, Any]:
        """Parse raw instance data into cleaner dict."""
        # Extract name from tags
        name = ""
        tags = {}
        for tag in instance.get("Tags", []):
            tags[tag["Key"]] = tag["Value"]
            if tag["Key"] == "Name":
                name = tag["Value"]
        
        return {
            "instance_id": instance["InstanceId"],
            "name": name,
            "state": instance["State"]["Name"],
            "type": instance["InstanceType"],
            "private_ip": instance.get("PrivateIpAddress"),
            "public_ip": instance.get("PublicIpAddress"),
            "launch_time": instance["LaunchTime"],
            "tags": tags,
        }
    
    def find_by_name(self, name: str) -> List[Dict[str, Any]]:
        """Find instances by Name tag."""
        return self.list_instances(filters={"tag:Name": [name]})
    
    def find_by_tag(self, tag_key: str, tag_value: str) -> List[Dict[str, Any]]:
        """Find instances by tag key/value."""
        return self.list_instances(filters={f"tag:{tag_key}": [tag_value]})
    
    def get_instance(self, instance_id: str) -> Optional[Dict[str, Any]]:
        """Get single instance by ID."""
        try:
            response = self.ec2.describe_instances(InstanceIds=[instance_id])
            if response["Reservations"]:
                instance = response["Reservations"][0]["Instances"][0]
                return self._parse_instance(instance)
        except self.ec2.exceptions.ClientError:
            pass
        return None
    
    def start_instances(self, instance_ids: List[str]) -> Dict[str, Any]:
        """
        Start EC2 instances.
        
        Returns:
            Dict with starting instance info
        """
        response = self.ec2.start_instances(InstanceIds=instance_ids)
        return {
            "starting_instances": [
                {
                    "instance_id": i["InstanceId"],
                    "previous_state": i["PreviousState"]["Name"],
                    "current_state": i["CurrentState"]["Name"],
                }
                for i in response["StartingInstances"]
            ]
        }
    
    def stop_instances(
        self,
        instance_ids: List[str],
        force: bool = False
    ) -> Dict[str, Any]:
        """
        Stop EC2 instances.
        
        Args:
            instance_ids: List of instance IDs
            force: Force stop (may lose data)
        
        Returns:
            Dict with stopping instance info
        """
        response = self.ec2.stop_instances(
            InstanceIds=instance_ids,
            Force=force
        )
        return {
            "stopping_instances": [
                {
                    "instance_id": i["InstanceId"],
                    "previous_state": i["PreviousState"]["Name"],
                    "current_state": i["CurrentState"]["Name"],
                }
                for i in response["StoppingInstances"]
            ]
        }
    
    def wait_for_state(
        self,
        instance_ids: List[str],
        state: str,
        timeout: int = 300
    ) -> bool:
        """
        Wait for instances to reach specified state.
        
        Args:
            instance_ids: Instances to wait for
            state: Target state ("running", "stopped", "terminated")
            timeout: Max seconds to wait
        
        Returns:
            True if all reached state, False on timeout
        """
        waiter_map = {
            "running": "instance_running",
            "stopped": "instance_stopped",
            "terminated": "instance_terminated",
        }
        
        if state not in waiter_map:
            raise ValueError(f"Invalid state: {state}")
        
        waiter = self.ec2.get_waiter(waiter_map[state])
        
        try:
            waiter.wait(
                InstanceIds=instance_ids,
                WaiterConfig={
                    "Delay": 15,
                    "MaxAttempts": timeout // 15
                }
            )
            return True
        except Exception:
            return False
    
    def get_instance_status_summary(self) -> Dict[str, int]:
        """Get count of instances by state."""
        all_instances = self.list_instances()
        
        summary = {}
        for instance in all_instances:
            state = instance["state"]
            summary[state] = summary.get(state, 0) + 1
        
        return summary


# Test
if __name__ == "__main__":
    # This would need actual AWS credentials to run
    aws = AWSSessionManager(region="eu-central-1")
    ec2_manager = EC2Manager(aws)
    
    # List all running instances
    running = ec2_manager.list_instances(states=["running"])
    print(f"Running instances: {len(running)}")
    
    # Find by tag
    prod_instances = ec2_manager.find_by_tag("Environment", "production")
    print(f"Production instances: {len(prod_instances)}")
    
    # Status summary
    summary = ec2_manager.get_instance_status_summary()
    print(f"Instance summary: {summary}")
```

**Key Points**:
- Use paginators for `describe_instances` to handle large fleets
- Parse raw API response into cleaner dictionaries
- Support multiple filter patterns (name, tag, state)
- Use waiters for state transitions
- Handle the case where instance doesn't exist

</details>

---

### Exercise 4.3: S3 Operations {#exercise-43-s3-operations}

**Objective**: Create S3 utilities with pagination and JSON support.

```python
class S3Manager:
    """
    Manage S3 buckets and objects.
    
    Methods:
    - list_objects(bucket: str, prefix: str = "") -> generator
    - get_json(bucket: str, key: str) -> dict
    - put_json(bucket: str, key: str, data: dict)
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import json
from typing import Dict, Any, Generator, Optional
from pathlib import Path


class S3Manager:
    """Manage S3 buckets and objects."""
    
    def __init__(self, aws: 'AWSSessionManager'):
        """Initialize with AWS session."""
        self.s3 = aws.get_client("s3")
        self.s3_resource = aws.get_resource("s3")
    
    def list_buckets(self) -> list:
        """List all buckets."""
        response = self.s3.list_buckets()
        return [
            {
                "name": b["Name"],
                "creation_date": b["CreationDate"],
            }
            for b in response["Buckets"]
        ]
    
    def bucket_exists(self, bucket: str) -> bool:
        """Check if bucket exists."""
        try:
            self.s3.head_bucket(Bucket=bucket)
            return True
        except self.s3.exceptions.ClientError:
            return False
    
    def list_objects(
        self,
        bucket: str,
        prefix: str = "",
        max_keys: int = None
    ) -> Generator[Dict[str, Any], None, None]:
        """
        List objects in bucket (generator for memory efficiency).
        
        Args:
            bucket: Bucket name
            prefix: Key prefix to filter by
            max_keys: Maximum objects to return (None = all)
        
        Yields:
            Dict with key, size, last_modified, storage_class
        """
        paginator = self.s3.get_paginator("list_objects_v2")
        
        total = 0
        for page in paginator.paginate(Bucket=bucket, Prefix=prefix):
            for obj in page.get("Contents", []):
                yield {
                    "key": obj["Key"],
                    "size": obj["Size"],
                    "last_modified": obj["LastModified"],
                    "storage_class": obj.get("StorageClass", "STANDARD"),
                }
                
                total += 1
                if max_keys and total >= max_keys:
                    return
    
    def get_object(self, bucket: str, key: str) -> bytes:
        """Get object content as bytes."""
        response = self.s3.get_object(Bucket=bucket, Key=key)
        return response["Body"].read()
    
    def get_text(self, bucket: str, key: str, encoding: str = "utf-8") -> str:
        """Get object content as text."""
        return self.get_object(bucket, key).decode(encoding)
    
    def get_json(self, bucket: str, key: str) -> Dict[str, Any]:
        """Get object content as JSON."""
        content = self.get_text(bucket, key)
        return json.loads(content)
    
    def put_object(
        self,
        bucket: str,
        key: str,
        body: bytes,
        content_type: str = None
    ) -> Dict[str, Any]:
        """Put object content."""
        kwargs = {
            "Bucket": bucket,
            "Key": key,
            "Body": body,
        }
        if content_type:
            kwargs["ContentType"] = content_type
        
        return self.s3.put_object(**kwargs)
    
    def put_text(
        self,
        bucket: str,
        key: str,
        text: str,
        encoding: str = "utf-8"
    ) -> Dict[str, Any]:
        """Put text content."""
        return self.put_object(
            bucket, key,
            body=text.encode(encoding),
            content_type=f"text/plain; charset={encoding}"
        )
    
    def put_json(
        self,
        bucket: str,
        key: str,
        data: Dict[str, Any],
        indent: int = None
    ) -> Dict[str, Any]:
        """Put JSON content."""
        content = json.dumps(data, indent=indent, default=str)
        return self.put_object(
            bucket, key,
            body=content.encode("utf-8"),
            content_type="application/json"
        )
    
    def delete_object(self, bucket: str, key: str) -> bool:
        """Delete object."""
        self.s3.delete_object(Bucket=bucket, Key=key)
        return True
    
    def copy_object(
        self,
        source_bucket: str,
        source_key: str,
        dest_bucket: str,
        dest_key: str
    ) -> Dict[str, Any]:
        """Copy object between buckets/keys."""
        return self.s3.copy_object(
            CopySource={"Bucket": source_bucket, "Key": source_key},
            Bucket=dest_bucket,
            Key=dest_key,
        )
    
    def download_file(self, bucket: str, key: str, local_path: str) -> None:
        """Download object to local file."""
        path = Path(local_path)
        path.parent.mkdir(parents=True, exist_ok=True)
        self.s3.download_file(bucket, key, str(path))
    
    def upload_file(
        self,
        local_path: str,
        bucket: str,
        key: str,
        content_type: str = None
    ) -> None:
        """Upload local file to S3."""
        extra_args = {}
        if content_type:
            extra_args["ContentType"] = content_type
        
        self.s3.upload_file(
            str(local_path),
            bucket,
            key,
            ExtraArgs=extra_args if extra_args else None
        )
    
    def object_exists(self, bucket: str, key: str) -> bool:
        """Check if object exists."""
        try:
            self.s3.head_object(Bucket=bucket, Key=key)
            return True
        except self.s3.exceptions.ClientError:
            return False


# Test
if __name__ == "__main__":
    aws = AWSSessionManager(region="eu-central-1")
    s3 = S3Manager(aws)
    
    # List buckets
    buckets = s3.list_buckets()
    print(f"Buckets: {[b['name'] for b in buckets]}")
    
    # Upload JSON config
    config = {"version": "1.0", "enabled": True}
    s3.put_json("my-bucket", "config/app.json", config, indent=2)
    
    # Read it back
    loaded = s3.get_json("my-bucket", "config/app.json")
    print(f"Loaded config: {loaded}")
    
    # List objects with prefix
    for obj in s3.list_objects("my-bucket", prefix="config/", max_keys=10):
        print(f"  {obj['key']} ({obj['size']} bytes)")
```

**Key Points**:
- Use generators for listing to handle large buckets efficiently
- Provide convenience methods for JSON/text content
- Use `head_object` for existence checks (doesn't download content)
- Handle content types appropriately
- Create parent directories when downloading

</details>

---

## Week 3 Exercises: Kubernetes Python Client

### Exercise 4.4: Kubernetes Client Wrapper {#exercise-44-kubernetes-client}

**Objective**: Create a flexible Kubernetes client with auto-configuration.

```python
from kubernetes import client, config

class KubernetesClient:
    """
    Kubernetes client with flexible configuration.
    
    Features:
    - Auto-detect in-cluster vs kubeconfig
    - Support multiple contexts
    - Lazy-load API clients
    """
    pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
from kubernetes import client, config
from kubernetes.client.rest import ApiException
from typing import Optional, Any
import os


class KubernetesClient:
    """
    Kubernetes client with flexible configuration.
    
    Auto-detects environment (in-cluster vs local) and provides
    lazy-loaded API clients.
    """
    
    def __init__(
        self,
        kubeconfig: str = None,
        context: str = None,
        in_cluster: bool = None
    ):
        """
        Initialize Kubernetes client.
        
        Args:
            kubeconfig: Path to kubeconfig file (default: ~/.kube/config)
            context: Kubeconfig context to use
            in_cluster: Force in-cluster config (None = auto-detect)
        """
        self.kubeconfig = kubeconfig
        self.context = context
        self._configuration = None
        
        # Auto-detect or use specified config method
        if in_cluster is True or (in_cluster is None and self._is_in_cluster()):
            self._load_in_cluster()
        else:
            self._load_kubeconfig()
        
        # Lazy-loaded API clients
        self._core_v1: Optional[client.CoreV1Api] = None
        self._apps_v1: Optional[client.AppsV1Api] = None
        self._batch_v1: Optional[client.BatchV1Api] = None
        self._networking_v1: Optional[client.NetworkingV1Api] = None
        self._custom_objects: Optional[client.CustomObjectsApi] = None
    
    def _is_in_cluster(self) -> bool:
        """Check if running inside a Kubernetes cluster."""
        return os.path.exists("/var/run/secrets/kubernetes.io/serviceaccount/token")
    
    def _load_in_cluster(self):
        """Load in-cluster configuration."""
        config.load_incluster_config()
        print("Loaded in-cluster Kubernetes config")
    
    def _load_kubeconfig(self):
        """Load kubeconfig file."""
        config.load_kube_config(
            config_file=self.kubeconfig,
            context=self.context
        )
        print(f"Loaded kubeconfig (context: {self.context or 'default'})")
    
    @property
    def core_v1(self) -> client.CoreV1Api:
        """Core API (pods, services, configmaps, secrets, namespaces)."""
        if self._core_v1 is None:
            self._core_v1 = client.CoreV1Api()
        return self._core_v1
    
    @property
    def apps_v1(self) -> client.AppsV1Api:
        """Apps API (deployments, statefulsets, daemonsets)."""
        if self._apps_v1 is None:
            self._apps_v1 = client.AppsV1Api()
        return self._apps_v1
    
    @property
    def batch_v1(self) -> client.BatchV1Api:
        """Batch API (jobs, cronjobs)."""
        if self._batch_v1 is None:
            self._batch_v1 = client.BatchV1Api()
        return self._batch_v1
    
    @property
    def networking_v1(self) -> client.NetworkingV1Api:
        """Networking API (ingresses, network policies)."""
        if self._networking_v1 is None:
            self._networking_v1 = client.NetworkingV1Api()
        return self._networking_v1
    
    @property
    def custom_objects(self) -> client.CustomObjectsApi:
        """Custom objects API (CRDs)."""
        if self._custom_objects is None:
            self._custom_objects = client.CustomObjectsApi()
        return self._custom_objects
    
    def get_current_namespace(self) -> str:
        """
        Get current namespace.
        
        Returns:
            Namespace from in-cluster config or 'default'
        """
        # Check for in-cluster namespace file
        ns_path = "/var/run/secrets/kubernetes.io/serviceaccount/namespace"
        if os.path.exists(ns_path):
            with open(ns_path, "r") as f:
                return f.read().strip()
        return "default"


# Test
if __name__ == "__main__":
    try:
        k8s = KubernetesClient()
        
        # List namespaces
        namespaces = k8s.core_v1.list_namespace()
        print(f"Namespaces: {[ns.metadata.name for ns in namespaces.items]}")
        
        # List pods in default namespace
        pods = k8s.core_v1.list_namespaced_pod("default")
        print(f"Pods in default: {[p.metadata.name for p in pods.items]}")
        
    except Exception as e:
        print(f"Could not connect to Kubernetes: {e}")
```

**Key Points**:
- Auto-detect in-cluster vs kubeconfig environment
- Lazy-load API clients to avoid unnecessary initialization
- Support multiple contexts for multi-cluster setups
- Handle the namespace for in-cluster workloads

</details>

---

## Week 4-5 Exercises: Helm and GitLab

### Exercise 4.5: Helm CLI Wrapper {#exercise-45-helm-cli-wrapper}

**Objective**: Create a Python wrapper for Helm CLI operations.

```python
import subprocess
import json

class HelmClient:
    """Python wrapper for Helm CLI."""
    
    def list_releases(self, namespace: str = None) -> list:
        pass
    
    def install(self, name: str, chart: str, namespace: str, values: dict = None) -> dict:
        pass
```

<details>
<summary>✅ Click to see solution</summary>

```python
import subprocess
import json
import tempfile
from pathlib import Path
from typing import Dict, List, Any, Optional
from ruamel.yaml import YAML
from io import StringIO


class HelmClient:
    """
    Python wrapper for Helm CLI.
    
    Wraps helm commands with proper error handling and JSON parsing.
    """
    
    def __init__(
        self,
        kubeconfig: str = None,
        kube_context: str = None,
        debug: bool = False
    ):
        """
        Initialize Helm client.
        
        Args:
            kubeconfig: Path to kubeconfig file
            kube_context: Kubernetes context to use
            debug: Enable debug output
        """
        self.kubeconfig = kubeconfig
        self.kube_context = kube_context
        self.debug = debug
        self._yaml = YAML()
        self._yaml.default_flow_style = False
    
    def _build_command(self, *args: str) -> List[str]:
        """Build helm command with common flags."""
        cmd = ["helm"]
        
        if self.kubeconfig:
            cmd.extend(["--kubeconfig", self.kubeconfig])
        
        if self.kube_context:
            cmd.extend(["--kube-context", self.kube_context])
        
        if self.debug:
            cmd.append("--debug")
        
        cmd.extend(args)
        return cmd
    
    def _run(
        self,
        *args: str,
        timeout: int = 300,
        check: bool = True
    ) -> subprocess.CompletedProcess:
        """Run helm command."""
        cmd = self._build_command(*args)
        
        if self.debug:
            print(f"Running: {' '.join(cmd)}")
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=timeout,
        )
        
        if check and result.returncode != 0:
            raise HelmError(
                command=" ".join(args),
                returncode=result.returncode,
                stderr=result.stderr
            )
        
        return result
    
    def _run_json(self, *args: str, **kwargs) -> Any:
        """Run command and parse JSON output."""
        result = self._run(*args, "-o", "json", **kwargs)
        if result.stdout.strip():
            return json.loads(result.stdout)
        return None
    
    def list_releases(
        self,
        namespace: str = None,
        all_namespaces: bool = False,
        filter: str = None
    ) -> List[Dict[str, Any]]:
        """
        List Helm releases.
        
        Args:
            namespace: Filter by namespace
            all_namespaces: List across all namespaces
            filter: Filter by release name pattern
        
        Returns:
            List of release dictionaries
        """
        args = ["list"]
        
        if all_namespaces:
            args.append("--all-namespaces")
        elif namespace:
            args.extend(["--namespace", namespace])
        
        if filter:
            args.extend(["--filter", filter])
        
        releases = self._run_json(*args)
        return releases or []
    
    def get_release(self, name: str, namespace: str) -> Optional[Dict[str, Any]]:
        """Get release details."""
        args = ["status", name, "--namespace", namespace]
        try:
            return self._run_json(*args)
        except HelmError:
            return None
    
    def install(
        self,
        name: str,
        chart: str,
        namespace: str,
        values: Dict[str, Any] = None,
        values_file: str = None,
        version: str = None,
        wait: bool = True,
        timeout: str = "10m",
        create_namespace: bool = True
    ) -> Dict[str, Any]:
        """
        Install Helm chart.
        
        Args:
            name: Release name
            chart: Chart reference (e.g., "bitnami/nginx")
            namespace: Target namespace
            values: Values dict to override
            values_file: Path to values file
            version: Chart version
            wait: Wait for resources to be ready
            timeout: Timeout for wait
            create_namespace: Create namespace if not exists
        
        Returns:
            Release information
        """
        args = ["install", name, chart, "--namespace", namespace]
        
        if version:
            args.extend(["--version", version])
        
        if wait:
            args.extend(["--wait", "--timeout", timeout])
        
        if create_namespace:
            args.append("--create-namespace")
        
        if values_file:
            args.extend(["--values", values_file])
        
        # Write values to temp file if provided
        temp_values = None
        if values:
            temp_values = tempfile.NamedTemporaryFile(
                mode="w", suffix=".yaml", delete=False
            )
            self._yaml.dump(values, temp_values)
            temp_values.close()
            args.extend(["--values", temp_values.name])
        
        try:
            return self._run_json(*args)
        finally:
            if temp_values:
                Path(temp_values.name).unlink()
    
    def upgrade(
        self,
        name: str,
        chart: str,
        namespace: str,
        values: Dict[str, Any] = None,
        install: bool = True,
        **kwargs
    ) -> Dict[str, Any]:
        """
        Upgrade Helm release.
        
        Args:
            name: Release name
            chart: Chart reference
            namespace: Target namespace
            values: Values to override
            install: Install if not exists
            **kwargs: Additional args (version, wait, timeout)
        
        Returns:
            Release information
        """
        args = ["upgrade", name, chart, "--namespace", namespace]
        
        if install:
            args.append("--install")
        
        # Add common flags
        for key, value in kwargs.items():
            if value is True:
                args.append(f"--{key.replace('_', '-')}")
            elif value:
                args.extend([f"--{key.replace('_', '-')}", str(value)])
        
        # Handle values
        temp_values = None
        if values:
            temp_values = tempfile.NamedTemporaryFile(
                mode="w", suffix=".yaml", delete=False
            )
            self._yaml.dump(values, temp_values)
            temp_values.close()
            args.extend(["--values", temp_values.name])
        
        try:
            return self._run_json(*args)
        finally:
            if temp_values:
                Path(temp_values.name).unlink()
    
    def uninstall(self, name: str, namespace: str, wait: bool = True) -> bool:
        """Uninstall Helm release."""
        args = ["uninstall", name, "--namespace", namespace]
        
        if wait:
            args.append("--wait")
        
        self._run(*args)
        return True
    
    def get_values(
        self,
        name: str,
        namespace: str,
        all: bool = False
    ) -> Dict[str, Any]:
        """Get release values."""
        args = ["get", "values", name, "--namespace", namespace]
        
        if all:
            args.append("--all")
        
        result = self._run(*args, "-o", "yaml")
        return self._yaml.load(StringIO(result.stdout))


class HelmError(Exception):
    """Helm command error."""
    
    def __init__(self, command: str, returncode: int, stderr: str):
        self.command = command
        self.returncode = returncode
        self.stderr = stderr
        super().__init__(f"Helm '{command}' failed ({returncode}): {stderr}")


# Test
if __name__ == "__main__":
    helm = HelmClient(debug=True)
    
    # List releases
    releases = helm.list_releases(all_namespaces=True)
    print(f"Releases: {[r['name'] for r in releases]}")
    
    # Install example (would need actual chart)
    # helm.install(
    #     name="nginx",
    #     chart="bitnami/nginx",
    #     namespace="web",
    #     values={"replicaCount": 2}
    # )
```

**Key Points**:
- Wrap CLI to get structured Python objects
- Use temp files for values (avoid shell injection)
- Handle JSON output parsing
- Support common Helm options
- Clean up temp files in finally block

</details>

---

## Navigation

| Previous | Home | Next |
|----------|------|------|
| [Phase 3 Exercises](../phase-3/README.md) | [Main Roadmap](../../README.md) | [Phase 5 Exercises](../phase-5/README.md) |

---

[⬆️ Back to Top](#phase-4-exercises-cloud--devops-integration)
