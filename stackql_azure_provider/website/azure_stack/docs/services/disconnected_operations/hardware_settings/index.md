--- 
title: hardware_settings
hide_title: false
hide_table_of_contents: false
keywords:
  - hardware_settings
  - disconnected_operations
  - azure_stack
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the hardware_settings resource in the azure_stack disconnected_operations service using SQL"
custom_edit_url: null
image: /img/stackql-azure_stack-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>hardware_settings</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="hardware_settings" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure_stack.disconnected_operations.hardware_settings" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list_by_parent', value: 'list_by_parent' }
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
    <td><CopyableCode code="deviceId" /></td>
    <td><code>string</code></td>
    <td>The unique Id of the device. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="diskSpaceInGb" /></td>
    <td><code>integer</code></td>
    <td>The disk space in GB. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="hardwareSku" /></td>
    <td><code>string</code></td>
    <td>The hardware SKU. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="memoryInGb" /></td>
    <td><code>integer</code></td>
    <td>The memory in GB. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="nodes" /></td>
    <td><code>integer</code></td>
    <td>The number of nodes. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="oem" /></td>
    <td><code>string</code></td>
    <td>The OEM. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>The resource provisioning state. Known values are: "Succeeded", "Failed", and "Canceled". (Succeeded, Failed, Canceled)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionBuilderExtension" /></td>
    <td><code>string</code></td>
    <td>The solution builder extension at registration. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>Azure Resource Manager metadata containing createdBy and modifiedBy information.</td>
</tr>
<tr>
    <td><CopyableCode code="totalCores" /></td>
    <td><code>integer</code></td>
    <td>The total number of cores. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts".</td>
</tr>
<tr>
    <td><CopyableCode code="versionAtRegistration" /></td>
    <td><code>string</code></td>
    <td>The active version at registration. Required.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list_by_parent">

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
    <td><CopyableCode code="deviceId" /></td>
    <td><code>string</code></td>
    <td>The unique Id of the device. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="diskSpaceInGb" /></td>
    <td><code>integer</code></td>
    <td>The disk space in GB. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="hardwareSku" /></td>
    <td><code>string</code></td>
    <td>The hardware SKU. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="memoryInGb" /></td>
    <td><code>integer</code></td>
    <td>The memory in GB. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="nodes" /></td>
    <td><code>integer</code></td>
    <td>The number of nodes. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="oem" /></td>
    <td><code>string</code></td>
    <td>The OEM. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>The resource provisioning state. Known values are: "Succeeded", "Failed", and "Canceled". (Succeeded, Failed, Canceled)</td>
</tr>
<tr>
    <td><CopyableCode code="solutionBuilderExtension" /></td>
    <td><code>string</code></td>
    <td>The solution builder extension at registration. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>Azure Resource Manager metadata containing createdBy and modifiedBy information.</td>
</tr>
<tr>
    <td><CopyableCode code="totalCores" /></td>
    <td><code>integer</code></td>
    <td>The total number of cores. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts".</td>
</tr>
<tr>
    <td><CopyableCode code="versionAtRegistration" /></td>
    <td><code>string</code></td>
    <td>The active version at registration. Required.</td>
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
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-hardware_setting_name"><code>hardware_setting_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Get the hardware settings resource.</td>
</tr>
<tr>
    <td><a href="#list_by_parent"><CopyableCode code="list_by_parent" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>List by parent.</td>
</tr>
<tr>
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-hardware_setting_name"><code>hardware_setting_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Create or update hardware settings.</td>
</tr>
<tr>
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-hardware_setting_name"><code>hardware_setting_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Create or update hardware settings.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-name"><code>name</code></a>, <a href="#parameter-hardware_setting_name"><code>hardware_setting_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Delete hardware settings.</td>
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
<tr id="parameter-hardware_setting_name">
    <td><CopyableCode code="hardware_setting_name" /></td>
    <td><code>string</code></td>
    <td>The name of the HardwareSetting. Required.</td>
</tr>
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the resource. Required.</td>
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
        { label: 'list_by_parent', value: 'list_by_parent' }
    ]}
>
<TabItem value="get">

Get the hardware settings resource.

```sql
SELECT
id,
name,
deviceId,
diskSpaceInGb,
hardwareSku,
memoryInGb,
nodes,
oem,
provisioningState,
solutionBuilderExtension,
systemData,
totalCores,
type,
versionAtRegistration
FROM azure_stack.disconnected_operations.hardware_settings
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND name = '{{ name }}' -- required
AND hardware_setting_name = '{{ hardware_setting_name }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
<TabItem value="list_by_parent">

List by parent.

```sql
SELECT
id,
name,
deviceId,
diskSpaceInGb,
hardwareSku,
memoryInGb,
nodes,
oem,
provisioningState,
solutionBuilderExtension,
systemData,
totalCores,
type,
versionAtRegistration
FROM azure_stack.disconnected_operations.hardware_settings
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND name = '{{ name }}' -- required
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

Create or update hardware settings.

```sql
INSERT INTO azure_stack.disconnected_operations.hardware_settings (
properties,
resource_group_name,
name,
hardware_setting_name,
subscription_id
)
SELECT 
'{{ properties }}',
'{{ resource_group_name }}',
'{{ name }}',
'{{ hardware_setting_name }}',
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
- name: hardware_settings
  props:
    - name: resource_group_name
      value: "{{ resource_group_name }}"
      description: Required parameter for the hardware_settings resource.
    - name: name
      value: "{{ name }}"
      description: Required parameter for the hardware_settings resource.
    - name: hardware_setting_name
      value: "{{ hardware_setting_name }}"
      description: Required parameter for the hardware_settings resource.
    - name: subscription_id
      value: "{{ subscription_id }}"
      description: Required parameter for the hardware_settings resource.
    - name: properties
      description: |
        The resource-specific properties for this resource.
      value:
        provisioningState: "{{ provisioningState }}"
        totalCores: {{ totalCores }}
        diskSpaceInGb: {{ diskSpaceInGb }}
        memoryInGb: {{ memoryInGb }}
        oem: "{{ oem }}"
        hardwareSku: "{{ hardwareSku }}"
        nodes: {{ nodes }}
        versionAtRegistration: "{{ versionAtRegistration }}"
        solutionBuilderExtension: "{{ solutionBuilderExtension }}"
        deviceId: "{{ deviceId }}"
`}</CodeBlock>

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

Create or update hardware settings.

```sql
REPLACE azure_stack.disconnected_operations.hardware_settings
SET 
properties = '{{ properties }}'
WHERE 
resource_group_name = '{{ resource_group_name }}' --required
AND name = '{{ name }}' --required
AND hardware_setting_name = '{{ hardware_setting_name }}' --required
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


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Delete hardware settings.

```sql
DELETE FROM azure_stack.disconnected_operations.hardware_settings
WHERE resource_group_name = '{{ resource_group_name }}' --required
AND name = '{{ name }}' --required
AND hardware_setting_name = '{{ hardware_setting_name }}' --required
AND subscription_id = '{{ subscription_id }}' --required
;
```
</TabItem>
</Tabs>
