--- 
title: inventory
hide_title: false
hide_table_of_contents: false
keywords:
  - inventory
  - hybrid_connectivity
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the inventory resource in the azure hybrid_connectivity service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>inventory</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="inventory" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.hybrid_connectivity.inventory" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list_by_solution_configuration', value: 'list_by_solution_configuration' }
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
    <td><CopyableCode code="azureResourceId" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the mapped azure resource id.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudNativeResourceId" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the cloud native resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudNativeType" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the cloud native resource type. "ec2" (ec2)</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>The resource provisioning state. Known values are: "Succeeded", "Failed", and "Canceled". (Succeeded, Failed, Canceled)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the status of the inventory. Known values are: "New", "InProgress", "Completed", and "Failed". (New, InProgress, Completed, Failed)</td>
</tr>
<tr>
    <td><CopyableCode code="statusDetails" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the status details.</td>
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
<TabItem value="list_by_solution_configuration">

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
    <td><CopyableCode code="azureResourceId" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the mapped azure resource id.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudNativeResourceId" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the cloud native resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="cloudNativeType" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the cloud native resource type. "ec2" (ec2)</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>The resource provisioning state. Known values are: "Succeeded", "Failed", and "Canceled". (Succeeded, Failed, Canceled)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the status of the inventory. Known values are: "New", "InProgress", "Completed", and "Failed". (New, InProgress, Completed, Failed)</td>
</tr>
<tr>
    <td><CopyableCode code="statusDetails" /></td>
    <td><code>string</code></td>
    <td>Gets or sets the status details.</td>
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
    <td><a href="#parameter-resource_uri"><code>resource_uri</code></a>, <a href="#parameter-solution_configuration"><code>solution_configuration</code></a>, <a href="#parameter-inventory_id"><code>inventory_id</code></a></td>
    <td></td>
    <td>Get a InventoryResource.</td>
</tr>
<tr>
    <td><a href="#list_by_solution_configuration"><CopyableCode code="list_by_solution_configuration" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource_uri"><code>resource_uri</code></a>, <a href="#parameter-solution_configuration"><code>solution_configuration</code></a></td>
    <td></td>
    <td>List InventoryResource resources by SolutionConfiguration.</td>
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
<tr id="parameter-inventory_id">
    <td><CopyableCode code="inventory_id" /></td>
    <td><code>string</code></td>
    <td>Inventory resource. Required.</td>
</tr>
<tr id="parameter-resource_uri">
    <td><CopyableCode code="resource_uri" /></td>
    <td><code>string</code></td>
    <td>The fully qualified Azure Resource manager identifier of the resource. Required.</td>
</tr>
<tr id="parameter-solution_configuration">
    <td><CopyableCode code="solution_configuration" /></td>
    <td><code>string</code></td>
    <td>Represent Solution Configuration Resource. Required.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list_by_solution_configuration', value: 'list_by_solution_configuration' }
    ]}
>
<TabItem value="get">

Get a InventoryResource.

```sql
SELECT
id,
name,
azureResourceId,
cloudNativeResourceId,
cloudNativeType,
provisioningState,
status,
statusDetails,
systemData,
type
FROM azure.hybrid_connectivity.inventory
WHERE resource_uri = '{{ resource_uri }}' -- required
AND solution_configuration = '{{ solution_configuration }}' -- required
AND inventory_id = '{{ inventory_id }}' -- required
;
```
</TabItem>
<TabItem value="list_by_solution_configuration">

List InventoryResource resources by SolutionConfiguration.

```sql
SELECT
id,
name,
azureResourceId,
cloudNativeResourceId,
cloudNativeType,
provisioningState,
status,
statusDetails,
systemData,
type
FROM azure.hybrid_connectivity.inventory
WHERE resource_uri = '{{ resource_uri }}' -- required
AND solution_configuration = '{{ solution_configuration }}' -- required
;
```
</TabItem>
</Tabs>
