--- 
title: azure_dev_ops_project
hide_title: false
hide_table_of_contents: false
keywords:
  - azure_dev_ops_project
  - security_devops
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the azure_dev_ops_project resource in the azure security_devops service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>azure_dev_ops_project</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="azure_dev_ops_project" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.security_devops.azure_dev_ops_project" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Fully qualified resource ID for the resource. Ex - /subscriptions/&#123;subscriptionId&#125;/resourceGroups/&#123;resourceGroupName&#125;/providers/&#123;resourceProviderNamespace&#125;/&#123;resourceType&#125;/&#123;resourceName&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="autoDiscovery" /></td>
    <td><code>string</code></td>
    <td>Known values are: "Disabled" and "Enabled".</td>
</tr>
<tr>
    <td><CopyableCode code="orgName" /></td>
    <td><code>string</code></td>
    <td>Gets or sets AzureDevOps org Name.</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Gets or sets AzureDevOps Project Id.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>Known values are: "Succeeded", "Failed", and "Canceled".</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>Azure Resource Manager metadata containing createdBy and modifiedBy information.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts".</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td>Fully qualified resource ID for the resource. Ex - /subscriptions/&#123;subscriptionId&#125;/resourceGroups/&#123;resourceGroupName&#125;/providers/&#123;resourceProviderNamespace&#125;/&#123;resourceType&#125;/&#123;resourceName&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="autoDiscovery" /></td>
    <td><code>string</code></td>
    <td>Known values are: "Disabled" and "Enabled".</td>
</tr>
<tr>
    <td><CopyableCode code="orgName" /></td>
    <td><code>string</code></td>
    <td>Gets or sets AzureDevOps org Name.</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Gets or sets AzureDevOps Project Id.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>Known values are: "Succeeded", "Failed", and "Canceled".</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>Azure Resource Manager metadata containing createdBy and modifiedBy information.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts".</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-azure_dev_ops_connector_name"><code>azure_dev_ops_connector_name</code></a>, <a href="#parameter-azure_dev_ops_org_name"><code>azure_dev_ops_org_name</code></a>, <a href="#parameter-azure_dev_ops_project_name"><code>azure_dev_ops_project_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Returns a monitored AzureDevOps Project resource for a given ID. Returns a monitored AzureDevOps Project resource for a given ID.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-azure_dev_ops_connector_name"><code>azure_dev_ops_connector_name</code></a>, <a href="#parameter-azure_dev_ops_org_name"><code>azure_dev_ops_org_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>list.</td>
</tr>
<tr>
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-azure_dev_ops_connector_name"><code>azure_dev_ops_connector_name</code></a>, <a href="#parameter-azure_dev_ops_org_name"><code>azure_dev_ops_org_name</code></a>, <a href="#parameter-azure_dev_ops_project_name"><code>azure_dev_ops_project_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Creates or updates an Azure DevOps Project. Creates or updates an Azure DevOps Project.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-azure_dev_ops_connector_name"><code>azure_dev_ops_connector_name</code></a>, <a href="#parameter-azure_dev_ops_org_name"><code>azure_dev_ops_org_name</code></a>, <a href="#parameter-azure_dev_ops_project_name"><code>azure_dev_ops_project_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Update monitored AzureDevOps Project details. Update monitored AzureDevOps Project details.</td>
</tr>
<tr>
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-azure_dev_ops_connector_name"><code>azure_dev_ops_connector_name</code></a>, <a href="#parameter-azure_dev_ops_org_name"><code>azure_dev_ops_org_name</code></a>, <a href="#parameter-azure_dev_ops_project_name"><code>azure_dev_ops_project_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Creates or updates an Azure DevOps Project. Creates or updates an Azure DevOps Project.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-azure_dev_ops_connector_name">
    <td><CopyableCode code="azure_dev_ops_connector_name" /></td>
    <td><code>string</code></td>
    <td>Name of the AzureDevOps Connector. Required.</td>
</tr>
<tr id="parameter-azure_dev_ops_org_name">
    <td><CopyableCode code="azure_dev_ops_org_name" /></td>
    <td><code>string</code></td>
    <td>Name of the AzureDevOps Org. Required.</td>
</tr>
<tr id="parameter-azure_dev_ops_project_name">
    <td><CopyableCode code="azure_dev_ops_project_name" /></td>
    <td><code>string</code></td>
    <td>Name of the AzureDevOps Project. Required.</td>
</tr>
<tr id="parameter-resource_group_name">
    <td><CopyableCode code="resource_group_name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource group. The name is case insensitive. Required.</td>
</tr>
<tr id="parameter-subscription_id">
    <td><CopyableCode code="subscription_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Returns a monitored AzureDevOps Project resource for a given ID. Returns a monitored AzureDevOps Project resource for a given ID.

```sql
SELECT
id,
name,
autoDiscovery,
orgName,
projectId,
provisioningState,
systemData,
type
FROM azure.security_devops.azure_dev_ops_project
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND azure_dev_ops_connector_name = '{{ azure_dev_ops_connector_name }}' -- required
AND azure_dev_ops_org_name = '{{ azure_dev_ops_org_name }}' -- required
AND azure_dev_ops_project_name = '{{ azure_dev_ops_project_name }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

list.

```sql
SELECT
id,
name,
autoDiscovery,
orgName,
projectId,
provisioningState,
systemData,
type
FROM azure.security_devops.azure_dev_ops_project
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND azure_dev_ops_connector_name = '{{ azure_dev_ops_connector_name }}' -- required
AND azure_dev_ops_org_name = '{{ azure_dev_ops_org_name }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create_or_update"
    values={[
        { label: 'create_or_update', value: 'create_or_update' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_or_update">

Creates or updates an Azure DevOps Project. Creates or updates an Azure DevOps Project.

```sql
INSERT INTO azure.security_devops.azure_dev_ops_project (
properties,
resource_group_name,
azure_dev_ops_connector_name,
azure_dev_ops_org_name,
azure_dev_ops_project_name,
subscription_id
)
SELECT 
'{{ properties }}',
'{{ resource_group_name }}',
'{{ azure_dev_ops_connector_name }}',
'{{ azure_dev_ops_org_name }}',
'{{ azure_dev_ops_project_name }}',
'{{ subscription_id }}'
RETURNING
id,
name,
properties,
systemData,
type
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: azure_dev_ops_project
  props:
    - name: resource_group_name
      value: "{{ resource_group_name }}"
      description: Required parameter for the azure_dev_ops_project resource.
    - name: azure_dev_ops_connector_name
      value: "{{ azure_dev_ops_connector_name }}"
      description: Required parameter for the azure_dev_ops_project resource.
    - name: azure_dev_ops_org_name
      value: "{{ azure_dev_ops_org_name }}"
      description: Required parameter for the azure_dev_ops_project resource.
    - name: azure_dev_ops_project_name
      value: "{{ azure_dev_ops_project_name }}"
      description: Required parameter for the azure_dev_ops_project resource.
    - name: subscription_id
      value: "{{ subscription_id }}"
      description: Required parameter for the azure_dev_ops_project resource.
    - name: properties
      description: |
        AzureDevOps Project properties.
      value:
        provisioningState: "{{ provisioningState }}"
        orgName: "{{ orgName }}"
        projectId: "{{ projectId }}"
        autoDiscovery: "{{ autoDiscovery }}"
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Update monitored AzureDevOps Project details. Update monitored AzureDevOps Project details.

```sql
UPDATE azure.security_devops.azure_dev_ops_project
SET 
properties = '{{ properties }}'
WHERE 
resource_group_name = '{{ resource_group_name }}' --required
AND azure_dev_ops_connector_name = '{{ azure_dev_ops_connector_name }}' --required
AND azure_dev_ops_org_name = '{{ azure_dev_ops_org_name }}' --required
AND azure_dev_ops_project_name = '{{ azure_dev_ops_project_name }}' --required
AND subscription_id = '{{ subscription_id }}' --required
RETURNING
id,
name,
properties,
systemData,
type;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="create_or_update"
    values={[
        { label: 'create_or_update', value: 'create_or_update' }
    ]}
>
<TabItem value="create_or_update">

Creates or updates an Azure DevOps Project. Creates or updates an Azure DevOps Project.

```sql
REPLACE azure.security_devops.azure_dev_ops_project
SET 
properties = '{{ properties }}'
WHERE 
resource_group_name = '{{ resource_group_name }}' --required
AND azure_dev_ops_connector_name = '{{ azure_dev_ops_connector_name }}' --required
AND azure_dev_ops_org_name = '{{ azure_dev_ops_org_name }}' --required
AND azure_dev_ops_project_name = '{{ azure_dev_ops_project_name }}' --required
AND subscription_id = '{{ subscription_id }}' --required
RETURNING
id,
name,
properties,
systemData,
type;
```
</TabItem>
</Tabs>
