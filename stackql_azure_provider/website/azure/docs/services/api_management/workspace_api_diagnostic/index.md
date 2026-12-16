--- 
title: workspace_api_diagnostic
hide_title: false
hide_table_of_contents: false
keywords:
  - workspace_api_diagnostic
  - api_management
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the workspace_api_diagnostic resource in the azure api_management service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>workspace_api_diagnostic</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="workspace_api_diagnostic" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.api_management.workspace_api_diagnostic" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list_by_workspace', value: 'list_by_workspace' }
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
    <td><CopyableCode code="alwaysLog" /></td>
    <td><code>string</code></td>
    <td>Specifies for what type of messages sampling settings should not apply. "allErrors" (allErrors)</td>
</tr>
<tr>
    <td><CopyableCode code="backend" /></td>
    <td><code>object</code></td>
    <td>Diagnostic settings for incoming/outgoing HTTP messages to the Backend.</td>
</tr>
<tr>
    <td><CopyableCode code="frontend" /></td>
    <td><code>object</code></td>
    <td>Diagnostic settings for incoming/outgoing HTTP messages to the Gateway.</td>
</tr>
<tr>
    <td><CopyableCode code="httpCorrelationProtocol" /></td>
    <td><code>string</code></td>
    <td>Sets correlation protocol to use for Application Insights diagnostics. Known values are: "None", "Legacy", and "W3C". (None, Legacy, W3C)</td>
</tr>
<tr>
    <td><CopyableCode code="largeLanguageModel" /></td>
    <td><code>object</code></td>
    <td>Large Language Models diagnostic settings.</td>
</tr>
<tr>
    <td><CopyableCode code="logClientIp" /></td>
    <td><code>boolean</code></td>
    <td>Log the ClientIP. Default is false.</td>
</tr>
<tr>
    <td><CopyableCode code="loggerId" /></td>
    <td><code>string</code></td>
    <td>Resource Id of a target logger. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="metrics" /></td>
    <td><code>boolean</code></td>
    <td>Emit custom metrics via emit-metric policy. Applicable only to Application Insights diagnostic settings.</td>
</tr>
<tr>
    <td><CopyableCode code="operationNameFormat" /></td>
    <td><code>string</code></td>
    <td>The format of the Operation Name for Application Insights telemetries. Default is Name. Known values are: "Name" and "Url". (Name, Url)</td>
</tr>
<tr>
    <td><CopyableCode code="sampling" /></td>
    <td><code>object</code></td>
    <td>Sampling settings for Diagnostic.</td>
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
    <td><CopyableCode code="verbosity" /></td>
    <td><code>string</code></td>
    <td>The verbosity level applied to traces emitted by trace policies. Known values are: "verbose", "information", and "error". (verbose, information, error)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list_by_workspace">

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
    <td><CopyableCode code="alwaysLog" /></td>
    <td><code>string</code></td>
    <td>Specifies for what type of messages sampling settings should not apply. "allErrors" (allErrors)</td>
</tr>
<tr>
    <td><CopyableCode code="backend" /></td>
    <td><code>object</code></td>
    <td>Diagnostic settings for incoming/outgoing HTTP messages to the Backend.</td>
</tr>
<tr>
    <td><CopyableCode code="frontend" /></td>
    <td><code>object</code></td>
    <td>Diagnostic settings for incoming/outgoing HTTP messages to the Gateway.</td>
</tr>
<tr>
    <td><CopyableCode code="httpCorrelationProtocol" /></td>
    <td><code>string</code></td>
    <td>Sets correlation protocol to use for Application Insights diagnostics. Known values are: "None", "Legacy", and "W3C". (None, Legacy, W3C)</td>
</tr>
<tr>
    <td><CopyableCode code="largeLanguageModel" /></td>
    <td><code>object</code></td>
    <td>Large Language Models diagnostic settings.</td>
</tr>
<tr>
    <td><CopyableCode code="logClientIp" /></td>
    <td><code>boolean</code></td>
    <td>Log the ClientIP. Default is false.</td>
</tr>
<tr>
    <td><CopyableCode code="loggerId" /></td>
    <td><code>string</code></td>
    <td>Resource Id of a target logger. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="metrics" /></td>
    <td><code>boolean</code></td>
    <td>Emit custom metrics via emit-metric policy. Applicable only to Application Insights diagnostic settings.</td>
</tr>
<tr>
    <td><CopyableCode code="operationNameFormat" /></td>
    <td><code>string</code></td>
    <td>The format of the Operation Name for Application Insights telemetries. Default is Name. Known values are: "Name" and "Url". (Name, Url)</td>
</tr>
<tr>
    <td><CopyableCode code="sampling" /></td>
    <td><code>object</code></td>
    <td>Sampling settings for Diagnostic.</td>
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
    <td><CopyableCode code="verbosity" /></td>
    <td><code>string</code></td>
    <td>The verbosity level applied to traces emitted by trace policies. Known values are: "verbose", "information", and "error". (verbose, information, error)</td>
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
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-service_name"><code>service_name</code></a>, <a href="#parameter-workspace_id"><code>workspace_id</code></a>, <a href="#parameter-api_id"><code>api_id</code></a>, <a href="#parameter-diagnostic_id"><code>diagnostic_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Gets the details of the Diagnostic for an API specified by its identifier.</td>
</tr>
<tr>
    <td><a href="#list_by_workspace"><CopyableCode code="list_by_workspace" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-service_name"><code>service_name</code></a>, <a href="#parameter-workspace_id"><code>workspace_id</code></a>, <a href="#parameter-api_id"><code>api_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td><a href="#parameter-$filter"><code>$filter</code></a>, <a href="#parameter-$top"><code>$top</code></a>, <a href="#parameter-$skip"><code>$skip</code></a></td>
    <td>Lists all diagnostics of an API.</td>
</tr>
<tr>
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-service_name"><code>service_name</code></a>, <a href="#parameter-workspace_id"><code>workspace_id</code></a>, <a href="#parameter-api_id"><code>api_id</code></a>, <a href="#parameter-diagnostic_id"><code>diagnostic_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Creates a new Diagnostic for an API or updates an existing one.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-service_name"><code>service_name</code></a>, <a href="#parameter-workspace_id"><code>workspace_id</code></a>, <a href="#parameter-api_id"><code>api_id</code></a>, <a href="#parameter-diagnostic_id"><code>diagnostic_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Updates the details of the Diagnostic for an API specified by its identifier.</td>
</tr>
<tr>
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-service_name"><code>service_name</code></a>, <a href="#parameter-workspace_id"><code>workspace_id</code></a>, <a href="#parameter-api_id"><code>api_id</code></a>, <a href="#parameter-diagnostic_id"><code>diagnostic_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Creates a new Diagnostic for an API or updates an existing one.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-service_name"><code>service_name</code></a>, <a href="#parameter-workspace_id"><code>workspace_id</code></a>, <a href="#parameter-api_id"><code>api_id</code></a>, <a href="#parameter-diagnostic_id"><code>diagnostic_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Deletes the specified Diagnostic from an API.</td>
</tr>
<tr>
    <td><a href="#get_entity_tag"><CopyableCode code="get_entity_tag" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-service_name"><code>service_name</code></a>, <a href="#parameter-workspace_id"><code>workspace_id</code></a>, <a href="#parameter-api_id"><code>api_id</code></a>, <a href="#parameter-diagnostic_id"><code>diagnostic_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Gets the entity state (Etag) version of the Diagnostic for an API specified by its identifier.</td>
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
<tr id="parameter-api_id">
    <td><CopyableCode code="api_id" /></td>
    <td><code>string</code></td>
    <td>API identifier. Must be unique in the current API Management service instance. Required.</td>
</tr>
<tr id="parameter-diagnostic_id">
    <td><CopyableCode code="diagnostic_id" /></td>
    <td><code>string</code></td>
    <td>Diagnostic identifier. Must be unique in the current API Management service instance. Required.</td>
</tr>
<tr id="parameter-resource_group_name">
    <td><CopyableCode code="resource_group_name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource group. The name is case insensitive. Required.</td>
</tr>
<tr id="parameter-service_name">
    <td><CopyableCode code="service_name" /></td>
    <td><code>string</code></td>
    <td>The name of the API Management service. Required.</td>
</tr>
<tr id="parameter-subscription_id">
    <td><CopyableCode code="subscription_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workspace_id">
    <td><CopyableCode code="workspace_id" /></td>
    <td><code>string</code></td>
    <td>Workspace identifier. Must be unique in the current API Management service instance. Required.</td>
</tr>
<tr id="parameter-$filter">
    <td><CopyableCode code="$filter" /></td>
    <td><code>string</code></td>
    <td>| Field | Usage | Supported operators | Supported functions ||-------------|-------------|-------------|-------------|| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |. Default value is None.</td>
</tr>
<tr id="parameter-$skip">
    <td><CopyableCode code="$skip" /></td>
    <td><code>integer</code></td>
    <td>Number of records to skip. Default value is None.</td>
</tr>
<tr id="parameter-$top">
    <td><CopyableCode code="$top" /></td>
    <td><code>integer</code></td>
    <td>Number of records to return. Default value is None.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list_by_workspace', value: 'list_by_workspace' }
    ]}
>
<TabItem value="get">

Gets the details of the Diagnostic for an API specified by its identifier.

```sql
SELECT
id,
name,
alwaysLog,
backend,
frontend,
httpCorrelationProtocol,
largeLanguageModel,
logClientIp,
loggerId,
metrics,
operationNameFormat,
sampling,
systemData,
type,
verbosity
FROM azure.api_management.workspace_api_diagnostic
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND service_name = '{{ service_name }}' -- required
AND workspace_id = '{{ workspace_id }}' -- required
AND api_id = '{{ api_id }}' -- required
AND diagnostic_id = '{{ diagnostic_id }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
<TabItem value="list_by_workspace">

Lists all diagnostics of an API.

```sql
SELECT
id,
name,
alwaysLog,
backend,
frontend,
httpCorrelationProtocol,
largeLanguageModel,
logClientIp,
loggerId,
metrics,
operationNameFormat,
sampling,
systemData,
type,
verbosity
FROM azure.api_management.workspace_api_diagnostic
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND service_name = '{{ service_name }}' -- required
AND workspace_id = '{{ workspace_id }}' -- required
AND api_id = '{{ api_id }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
AND $filter = '{{ $filter }}'
AND $top = '{{ $top }}'
AND $skip = '{{ $skip }}'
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

Creates a new Diagnostic for an API or updates an existing one.

```sql
INSERT INTO azure.api_management.workspace_api_diagnostic (
properties,
resource_group_name,
service_name,
workspace_id,
api_id,
diagnostic_id,
subscription_id
)
SELECT 
'{{ properties }}',
'{{ resource_group_name }}',
'{{ service_name }}',
'{{ workspace_id }}',
'{{ api_id }}',
'{{ diagnostic_id }}',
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
- name: workspace_api_diagnostic
  props:
    - name: resource_group_name
      value: "{{ resource_group_name }}"
      description: Required parameter for the workspace_api_diagnostic resource.
    - name: service_name
      value: "{{ service_name }}"
      description: Required parameter for the workspace_api_diagnostic resource.
    - name: workspace_id
      value: "{{ workspace_id }}"
      description: Required parameter for the workspace_api_diagnostic resource.
    - name: api_id
      value: "{{ api_id }}"
      description: Required parameter for the workspace_api_diagnostic resource.
    - name: diagnostic_id
      value: "{{ diagnostic_id }}"
      description: Required parameter for the workspace_api_diagnostic resource.
    - name: subscription_id
      value: "{{ subscription_id }}"
      description: Required parameter for the workspace_api_diagnostic resource.
    - name: properties
      description: |
        Diagnostic entity contract properties.
      value:
        alwaysLog: "{{ alwaysLog }}"
        loggerId: "{{ loggerId }}"
        sampling:
          samplingType: "{{ samplingType }}"
          percentage: {{ percentage }}
        frontend:
          request:
            headers:
              - "{{ headers }}"
            body:
              bytes: {{ bytes }}
            dataMasking:
              queryParams:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
              headers:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
          response:
            headers:
              - "{{ headers }}"
            body:
              bytes: {{ bytes }}
            dataMasking:
              queryParams:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
              headers:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
        backend:
          request:
            headers:
              - "{{ headers }}"
            body:
              bytes: {{ bytes }}
            dataMasking:
              queryParams:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
              headers:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
          response:
            headers:
              - "{{ headers }}"
            body:
              bytes: {{ bytes }}
            dataMasking:
              queryParams:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
              headers:
                - value: "{{ value }}"
                  mode: "{{ mode }}"
        largeLanguageModel:
          logs: "{{ logs }}"
          requests:
            messages: "{{ messages }}"
            maxSizeInBytes: {{ maxSizeInBytes }}
          responses:
            messages: "{{ messages }}"
            maxSizeInBytes: {{ maxSizeInBytes }}
        logClientIp: {{ logClientIp }}
        httpCorrelationProtocol: "{{ httpCorrelationProtocol }}"
        verbosity: "{{ verbosity }}"
        operationNameFormat: "{{ operationNameFormat }}"
        metrics: {{ metrics }}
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

Updates the details of the Diagnostic for an API specified by its identifier.

```sql
UPDATE azure.api_management.workspace_api_diagnostic
SET 
properties = '{{ properties }}'
WHERE 
resource_group_name = '{{ resource_group_name }}' --required
AND service_name = '{{ service_name }}' --required
AND workspace_id = '{{ workspace_id }}' --required
AND api_id = '{{ api_id }}' --required
AND diagnostic_id = '{{ diagnostic_id }}' --required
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

Creates a new Diagnostic for an API or updates an existing one.

```sql
REPLACE azure.api_management.workspace_api_diagnostic
SET 
properties = '{{ properties }}'
WHERE 
resource_group_name = '{{ resource_group_name }}' --required
AND service_name = '{{ service_name }}' --required
AND workspace_id = '{{ workspace_id }}' --required
AND api_id = '{{ api_id }}' --required
AND diagnostic_id = '{{ diagnostic_id }}' --required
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

Deletes the specified Diagnostic from an API.

```sql
DELETE FROM azure.api_management.workspace_api_diagnostic
WHERE resource_group_name = '{{ resource_group_name }}' --required
AND service_name = '{{ service_name }}' --required
AND workspace_id = '{{ workspace_id }}' --required
AND api_id = '{{ api_id }}' --required
AND diagnostic_id = '{{ diagnostic_id }}' --required
AND subscription_id = '{{ subscription_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

<Tabs
    defaultValue="get_entity_tag"
    values={[
        { label: 'get_entity_tag', value: 'get_entity_tag' }
    ]}
>
<TabItem value="get_entity_tag">

Gets the entity state (Etag) version of the Diagnostic for an API specified by its identifier.

```sql
EXEC azure.api_management.workspace_api_diagnostic.get_entity_tag 
@resource_group_name='{{ resource_group_name }}' --required, 
@service_name='{{ service_name }}' --required, 
@workspace_id='{{ workspace_id }}' --required, 
@api_id='{{ api_id }}' --required, 
@diagnostic_id='{{ diagnostic_id }}' --required, 
@subscription_id='{{ subscription_id }}' --required
;
```
</TabItem>
</Tabs>
