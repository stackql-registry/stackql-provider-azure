--- 
title: sensors
hide_title: false
hide_table_of_contents: false
keywords:
  - sensors
  - agrifood_farming
  - azure_extras
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the sensors resource in the azure_extras agrifood_farming service using SQL"
custom_edit_url: null
image: /img/stackql-azure_extras-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>sensors</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="sensors" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure_extras.agrifood_farming.sensors" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-sensor_partner_id"><code>sensor_partner_id</code></a>, <a href="#parameter-sensor_id"><code>sensor_id</code></a>, <a href="#parameter-endpoint"><code>endpoint</code></a></td>
    <td></td>
    <td>Create a sensor entity.</td>
</tr>
<tr>
    <td><a href="#create_or_update"><CopyableCode code="create_or_update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-sensor_partner_id"><code>sensor_partner_id</code></a>, <a href="#parameter-sensor_id"><code>sensor_id</code></a>, <a href="#parameter-endpoint"><code>endpoint</code></a></td>
    <td></td>
    <td>Create a sensor entity.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-sensor_partner_id"><code>sensor_partner_id</code></a>, <a href="#parameter-sensor_id"><code>sensor_id</code></a>, <a href="#parameter-endpoint"><code>endpoint</code></a></td>
    <td></td>
    <td>Deletes a sensor entity.</td>
</tr>
<tr>
    <td><a href="#get_raw"><CopyableCode code="get_raw" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-sensor_partner_id"><code>sensor_partner_id</code></a>, <a href="#parameter-sensor_id"><code>sensor_id</code></a>, <a href="#parameter-endpoint"><code>endpoint</code></a></td>
    <td></td>
    <td>Gets a sensor entity.</td>
</tr>
<tr>
    <td><a href="#list_raw"><CopyableCode code="list_raw" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-sensor_partner_id"><code>sensor_partner_id</code></a>, <a href="#parameter-endpoint"><code>endpoint</code></a></td>
    <td><a href="#parameter-minCreatedDateTime"><code>minCreatedDateTime</code></a>, <a href="#parameter-maxCreatedDateTime"><code>maxCreatedDateTime</code></a>, <a href="#parameter-minLastModifiedDateTime"><code>minLastModifiedDateTime</code></a>, <a href="#parameter-maxLastModifiedDateTime"><code>maxLastModifiedDateTime</code></a>, <a href="#parameter-skipToken"><code>skipToken</code></a></td>
    <td>Returns a paginated list of sensor resources.</td>
</tr>
<tr>
    <td><a href="#get_connection_string"><CopyableCode code="get_connection_string" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-sensor_partner_id"><code>sensor_partner_id</code></a>, <a href="#parameter-sensor_id"><code>sensor_id</code></a>, <a href="#parameter-endpoint"><code>endpoint</code></a></td>
    <td></td>
    <td>Gets a sensor connection string.</td>
</tr>
<tr>
    <td><a href="#renew_connection_string"><CopyableCode code="renew_connection_string" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-sensor_partner_id"><code>sensor_partner_id</code></a>, <a href="#parameter-sensor_id"><code>sensor_id</code></a>, <a href="#parameter-endpoint"><code>endpoint</code></a></td>
    <td></td>
    <td>Renews a sensor connection string.</td>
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
<tr id="parameter-endpoint">
    <td><CopyableCode code="endpoint" /></td>
    <td><code>string</code></td>
    <td>The service endpoint host (no scheme). (default: )</td>
</tr>
<tr id="parameter-sensor_id">
    <td><CopyableCode code="sensor_id" /></td>
    <td><code>string</code></td>
    <td>Id of the sensor resource. Required.</td>
</tr>
<tr id="parameter-sensor_partner_id">
    <td><CopyableCode code="sensor_partner_id" /></td>
    <td><code>string</code></td>
    <td>Id of the sensor partner. Required.</td>
</tr>
<tr id="parameter-maxCreatedDateTime">
    <td><CopyableCode code="maxCreatedDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Maximum creation date of resource (inclusive). Default value is None.</td>
</tr>
<tr id="parameter-maxLastModifiedDateTime">
    <td><CopyableCode code="maxLastModifiedDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Maximum last modified date of resource (inclusive). Default value is None.</td>
</tr>
<tr id="parameter-minCreatedDateTime">
    <td><CopyableCode code="minCreatedDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Minimum creation date of resource (inclusive). Default value is None.</td>
</tr>
<tr id="parameter-minLastModifiedDateTime">
    <td><CopyableCode code="minLastModifiedDateTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>Minimum last modified date of resource (inclusive). Default value is None.</td>
</tr>
<tr id="parameter-skipToken">
    <td><CopyableCode code="skipToken" /></td>
    <td><code>string</code></td>
    <td>Skip token for getting next set of results. Default value is None.</td>
</tr>
</tbody>
</table>

## `INSERT` examples

<Tabs
    defaultValue="create_or_update"
    values={[
        { label: 'create_or_update', value: 'create_or_update' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create_or_update">

Create a sensor entity.

```sql
INSERT INTO azure_extras.agrifood_farming.sensors (
sensor_partner_id,
sensor_id,
endpoint
)
SELECT 
'{{ sensor_partner_id }}',
'{{ sensor_id }}',
'{{ endpoint }}'
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: sensors
  props:
    - name: sensor_partner_id
      value: "{{ sensor_partner_id }}"
      description: Required parameter for the sensors resource.
    - name: sensor_id
      value: "{{ sensor_id }}"
      description: Required parameter for the sensors resource.
    - name: endpoint
      value: "{{ endpoint }}"
      description: Required parameter for the sensors resource.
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

Create a sensor entity.

```sql
REPLACE azure_extras.agrifood_farming.sensors
SET 
-- No updatable properties
WHERE 
sensor_partner_id = '{{ sensor_partner_id }}' --required
AND sensor_id = '{{ sensor_id }}' --required
AND endpoint = '{{ endpoint }}' --required;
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

Deletes a sensor entity.

```sql
DELETE FROM azure_extras.agrifood_farming.sensors
WHERE sensor_partner_id = '{{ sensor_partner_id }}' --required
AND sensor_id = '{{ sensor_id }}' --required
AND endpoint = '{{ endpoint }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

<Tabs
    defaultValue="get_raw"
    values={[
        { label: 'get_raw', value: 'get_raw' },
        { label: 'list_raw', value: 'list_raw' },
        { label: 'get_connection_string', value: 'get_connection_string' },
        { label: 'renew_connection_string', value: 'renew_connection_string' }
    ]}
>
<TabItem value="get_raw">

Gets a sensor entity.

```sql
EXEC azure_extras.agrifood_farming.sensors.get_raw 
@sensor_partner_id='{{ sensor_partner_id }}' --required, 
@sensor_id='{{ sensor_id }}' --required, 
@endpoint='{{ endpoint }}' --required
;
```
</TabItem>
<TabItem value="list_raw">

Returns a paginated list of sensor resources.

```sql
EXEC azure_extras.agrifood_farming.sensors.list_raw 
@sensor_partner_id='{{ sensor_partner_id }}' --required, 
@endpoint='{{ endpoint }}' --required, 
@minCreatedDateTime='{{ minCreatedDateTime }}', 
@maxCreatedDateTime='{{ maxCreatedDateTime }}', 
@minLastModifiedDateTime='{{ minLastModifiedDateTime }}', 
@maxLastModifiedDateTime='{{ maxLastModifiedDateTime }}', 
@skipToken='{{ skipToken }}'
;
```
</TabItem>
<TabItem value="get_connection_string">

Gets a sensor connection string.

```sql
EXEC azure_extras.agrifood_farming.sensors.get_connection_string 
@sensor_partner_id='{{ sensor_partner_id }}' --required, 
@sensor_id='{{ sensor_id }}' --required, 
@endpoint='{{ endpoint }}' --required
;
```
</TabItem>
<TabItem value="renew_connection_string">

Renews a sensor connection string.

```sql
EXEC azure_extras.agrifood_farming.sensors.renew_connection_string 
@sensor_partner_id='{{ sensor_partner_id }}' --required, 
@sensor_id='{{ sensor_id }}' --required, 
@endpoint='{{ endpoint }}' --required
;
```
</TabItem>
</Tabs>
