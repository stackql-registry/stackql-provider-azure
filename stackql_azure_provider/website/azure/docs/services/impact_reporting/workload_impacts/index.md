--- 
title: workload_impacts
hide_title: false
hide_table_of_contents: false
keywords:
  - workload_impacts
  - impact_reporting
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workload_impacts resource in the azure impact_reporting service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workload_impacts</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workload_impacts" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.impact_reporting.workload_impacts" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list_by_subscription', value: 'list_by_subscription' }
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
    <td><CopyableCode code="additionalProperties" /></td>
    <td><code>object</code></td>
    <td>Additional fields related to impact, applicable fields per resource type are list under /impactCategories API.</td>
</tr>
<tr>
    <td><CopyableCode code="armCorrelationIds" /></td>
    <td><code>array</code></td>
    <td>The ARM correlation ids, this is important field for control plane related impacts.</td>
</tr>
<tr>
    <td><CopyableCode code="clientIncidentDetails" /></td>
    <td><code>object</code></td>
    <td>Client incident details ex: incidentId , incident source.</td>
</tr>
<tr>
    <td><CopyableCode code="confidenceLevel" /></td>
    <td><code>string</code></td>
    <td>Degree of confidence on the impact being a platform issue. Known values are: "Low", "Medium", and "High". (Low, Medium, High)</td>
</tr>
<tr>
    <td><CopyableCode code="connectivity" /></td>
    <td><code>object</code></td>
    <td>Details about connectivity issue. Applicable when root resource causing the issue is not identified. For example, when a VM is impacted due to a network issue, the impacted resource is identified as the VM, but the root cause is the network. In such cases, the connectivity field will have the details about the network issue.</td>
</tr>
<tr>
    <td><CopyableCode code="endDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which impact has ended.</td>
</tr>
<tr>
    <td><CopyableCode code="errorDetails" /></td>
    <td><code>object</code></td>
    <td>ARM error code and error message associated with the impact.</td>
</tr>
<tr>
    <td><CopyableCode code="impactCategory" /></td>
    <td><code>string</code></td>
    <td>Category of the impact, details can found from /impactCategories API. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="impactDescription" /></td>
    <td><code>string</code></td>
    <td>A detailed description of the impact.</td>
</tr>
<tr>
    <td><CopyableCode code="impactGroupId" /></td>
    <td><code>string</code></td>
    <td>Use this field to group impacts.</td>
</tr>
<tr>
    <td><CopyableCode code="impactUniqueId" /></td>
    <td><code>string</code></td>
    <td>Unique ID of the impact (UUID).</td>
</tr>
<tr>
    <td><CopyableCode code="impactedResourceId" /></td>
    <td><code>string</code></td>
    <td>Azure resource id of the impacted resource. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="performance" /></td>
    <td><code>array</code></td>
    <td>Details about performance issue. Applicable for performance impacts.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>Resource provisioning state. Known values are: "Succeeded", "Failed", and "Canceled". (Succeeded, Failed, Canceled)</td>
</tr>
<tr>
    <td><CopyableCode code="reportedTimeUtc" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which impact is reported.</td>
</tr>
<tr>
    <td><CopyableCode code="startDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which impact was observed. Required.</td>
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
<tr>
    <td><CopyableCode code="workload" /></td>
    <td><code>object</code></td>
    <td>Information about the impacted workload.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list_by_subscription">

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
    <td><CopyableCode code="additionalProperties" /></td>
    <td><code>object</code></td>
    <td>Additional fields related to impact, applicable fields per resource type are list under /impactCategories API.</td>
</tr>
<tr>
    <td><CopyableCode code="armCorrelationIds" /></td>
    <td><code>array</code></td>
    <td>The ARM correlation ids, this is important field for control plane related impacts.</td>
</tr>
<tr>
    <td><CopyableCode code="clientIncidentDetails" /></td>
    <td><code>object</code></td>
    <td>Client incident details ex: incidentId , incident source.</td>
</tr>
<tr>
    <td><CopyableCode code="confidenceLevel" /></td>
    <td><code>string</code></td>
    <td>Degree of confidence on the impact being a platform issue. Known values are: "Low", "Medium", and "High". (Low, Medium, High)</td>
</tr>
<tr>
    <td><CopyableCode code="connectivity" /></td>
    <td><code>object</code></td>
    <td>Details about connectivity issue. Applicable when root resource causing the issue is not identified. For example, when a VM is impacted due to a network issue, the impacted resource is identified as the VM, but the root cause is the network. In such cases, the connectivity field will have the details about the network issue.</td>
</tr>
<tr>
    <td><CopyableCode code="endDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which impact has ended.</td>
</tr>
<tr>
    <td><CopyableCode code="errorDetails" /></td>
    <td><code>object</code></td>
    <td>ARM error code and error message associated with the impact.</td>
</tr>
<tr>
    <td><CopyableCode code="impactCategory" /></td>
    <td><code>string</code></td>
    <td>Category of the impact, details can found from /impactCategories API. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="impactDescription" /></td>
    <td><code>string</code></td>
    <td>A detailed description of the impact.</td>
</tr>
<tr>
    <td><CopyableCode code="impactGroupId" /></td>
    <td><code>string</code></td>
    <td>Use this field to group impacts.</td>
</tr>
<tr>
    <td><CopyableCode code="impactUniqueId" /></td>
    <td><code>string</code></td>
    <td>Unique ID of the impact (UUID).</td>
</tr>
<tr>
    <td><CopyableCode code="impactedResourceId" /></td>
    <td><code>string</code></td>
    <td>Azure resource id of the impacted resource. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="performance" /></td>
    <td><code>array</code></td>
    <td>Details about performance issue. Applicable for performance impacts.</td>
</tr>
<tr>
    <td><CopyableCode code="provisioningState" /></td>
    <td><code>string</code></td>
    <td>Resource provisioning state. Known values are: "Succeeded", "Failed", and "Canceled". (Succeeded, Failed, Canceled)</td>
</tr>
<tr>
    <td><CopyableCode code="reportedTimeUtc" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which impact is reported.</td>
</tr>
<tr>
    <td><CopyableCode code="startDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Time at which impact was observed. Required.</td>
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
<tr>
    <td><CopyableCode code="workload" /></td>
    <td><code>object</code></td>
    <td>Information about the impacted workload.</td>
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
    <td><a href="#parameter-workload_impact_name"><code>workload_impact_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Get a WorkloadImpact.</td>
</tr>
<tr>
    <td><a href="#list_by_subscription"><CopyableCode code="list_by_subscription" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>List WorkloadImpact resources by subscription ID.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-workload_impact_name"><code>workload_impact_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Create a WorkloadImpact.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-workload_impact_name"><code>workload_impact_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Delete a WorkloadImpact.</td>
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
<tr id="parameter-subscription_id">
    <td><CopyableCode code="subscription_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workload_impact_name">
    <td><CopyableCode code="workload_impact_name" /></td>
    <td><code>string</code></td>
    <td>workloadImpact resource. Required.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list_by_subscription', value: 'list_by_subscription' }
    ]}
>
<TabItem value="get">

Get a WorkloadImpact.

```sql
SELECT
id,
name,
additionalProperties,
armCorrelationIds,
clientIncidentDetails,
confidenceLevel,
connectivity,
endDateTime,
errorDetails,
impactCategory,
impactDescription,
impactGroupId,
impactUniqueId,
impactedResourceId,
performance,
provisioningState,
reportedTimeUtc,
startDateTime,
systemData,
type,
workload
FROM azure.impact_reporting.workload_impacts
WHERE workload_impact_name = '{{ workload_impact_name }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
<TabItem value="list_by_subscription">

List WorkloadImpact resources by subscription ID.

```sql
SELECT
id,
name,
additionalProperties,
armCorrelationIds,
clientIncidentDetails,
confidenceLevel,
connectivity,
endDateTime,
errorDetails,
impactCategory,
impactDescription,
impactGroupId,
impactUniqueId,
impactedResourceId,
performance,
provisioningState,
reportedTimeUtc,
startDateTime,
systemData,
type,
workload
FROM azure.impact_reporting.workload_impacts
WHERE subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a WorkloadImpact.

```sql
INSERT INTO azure.impact_reporting.workload_impacts (
properties,
workload_impact_name,
subscription_id
)
SELECT 
'{{ properties }}',
'{{ workload_impact_name }}',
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
- name: workload_impacts
  props:
    - name: workload_impact_name
      value: "{{ workload_impact_name }}"
      description: Required parameter for the workload_impacts resource.
    - name: subscription_id
      value: "{{ subscription_id }}"
      description: Required parameter for the workload_impacts resource.
    - name: properties
      description: |
        The resource-specific properties for this resource.
      value:
        provisioningState: "{{ provisioningState }}"
        startDateTime: "{{ startDateTime }}"
        endDateTime: "{{ endDateTime }}"
        impactedResourceId: "{{ impactedResourceId }}"
        impactUniqueId: "{{ impactUniqueId }}"
        reportedTimeUtc: "{{ reportedTimeUtc }}"
        impactCategory: "{{ impactCategory }}"
        impactDescription: "{{ impactDescription }}"
        armCorrelationIds:
          - "{{ armCorrelationIds }}"
        performance:
          - metricName: "{{ metricName }}"
            expected: {{ expected }}
            actual: {{ actual }}
            expectedValueRange:
              min: {{ min }}
              max: {{ max }}
            unit: "{{ unit }}"
        connectivity:
          protocol: "{{ protocol }}"
          port: {{ port }}
          source:
            azureResourceId: "{{ azureResourceId }}"
          target:
            azureResourceId: "{{ azureResourceId }}"
        additionalProperties: "{{ additionalProperties }}"
        errorDetails:
          errorCode: "{{ errorCode }}"
          errorMessage: "{{ errorMessage }}"
        workload:
          context: "{{ context }}"
          toolset: "{{ toolset }}"
        impactGroupId: "{{ impactGroupId }}"
        confidenceLevel: "{{ confidenceLevel }}"
        clientIncidentDetails:
          clientIncidentId: "{{ clientIncidentId }}"
          clientIncidentSource: "{{ clientIncidentSource }}"
`}</CodeBlock>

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

Delete a WorkloadImpact.

```sql
DELETE FROM azure.impact_reporting.workload_impacts
WHERE workload_impact_name = '{{ workload_impact_name }}' --required
AND subscription_id = '{{ subscription_id }}' --required
;
```
</TabItem>
</Tabs>
