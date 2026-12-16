--- 
title: check_key_values
hide_title: false
hide_table_of_contents: false
keywords:
  - check_key_values
  - app_configuration_dataplane
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the check_key_values resource in the azure app_configuration_dataplane service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>check_key_values</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="check_key_values" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.app_configuration_dataplane.check_key_values" /></td></tr>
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
    <td><a href="#check_key_values"><CopyableCode code="check_key_values" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-config_store_name"><code>config_store_name</code></a></td>
    <td><a href="#parameter-key"><code>key</code></a>, <a href="#parameter-label"><code>label</code></a>, <a href="#parameter-Sync-Token"><code>Sync-Token</code></a>, <a href="#parameter-After"><code>After</code></a>, <a href="#parameter-Accept-Datetime"><code>Accept-Datetime</code></a>, <a href="#parameter-$Select"><code>$Select</code></a>, <a href="#parameter-snapshot"><code>snapshot</code></a></td>
    <td>Requests the headers and status of the given resource. Requests the headers and status of the given resource.</td>
</tr>
<tr>
    <td><a href="#check_key_value"><CopyableCode code="check_key_value" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-key_name"><code>key_name</code></a>, <a href="#parameter-config_store_name"><code>config_store_name</code></a></td>
    <td><a href="#parameter-label"><code>label</code></a>, <a href="#parameter-Sync-Token"><code>Sync-Token</code></a>, <a href="#parameter-Accept-Datetime"><code>Accept-Datetime</code></a>, <a href="#parameter-$Select"><code>$Select</code></a></td>
    <td>Requests the headers and status of the given resource. Requests the headers and status of the given resource.</td>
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
<tr id="parameter-config_store_name">
    <td><CopyableCode code="config_store_name" /></td>
    <td><code>string</code></td>
    <td>App Configuration store name. (default: )</td>
</tr>
<tr id="parameter-key_name">
    <td><CopyableCode code="key_name" /></td>
    <td><code>string</code></td>
    <td>The key of the key-value to retrieve. Required.</td>
</tr>
<tr id="parameter-$Select">
    <td><CopyableCode code="$Select" /></td>
    <td><code>array</code></td>
    <td>Used to select what fields are present in the returned resource(s). Default value is None.</td>
</tr>
<tr id="parameter-Accept-Datetime">
    <td><CopyableCode code="Accept-Datetime" /></td>
    <td><code>string</code></td>
    <td>Requests the server to respond with the state of the resource at the specified time. Default value is None.</td>
</tr>
<tr id="parameter-After">
    <td><CopyableCode code="After" /></td>
    <td><code>string</code></td>
    <td>Instructs the server to return elements that appear after the element referred to by the specified token. Default value is None.</td>
</tr>
<tr id="parameter-Sync-Token">
    <td><CopyableCode code="Sync-Token" /></td>
    <td><code>string</code></td>
    <td>Used to guarantee real-time consistency between requests. Default value is None.</td>
</tr>
<tr id="parameter-key">
    <td><CopyableCode code="key" /></td>
    <td><code>string</code></td>
    <td>A filter used to match keys. Syntax reference: `https://aka.ms/azconfig/docs/keyvaluefiltering `_. Default value is None.</td>
</tr>
<tr id="parameter-label">
    <td><CopyableCode code="label" /></td>
    <td><code>string</code></td>
    <td>The label of the key-value to retrieve. Default value is None.</td>
</tr>
<tr id="parameter-snapshot">
    <td><CopyableCode code="snapshot" /></td>
    <td><code>string</code></td>
    <td>A filter used get key-values for a snapshot. The value should be the name of the snapshot. Not valid when used with 'key' and 'label' filters. Default value is None.</td>
</tr>
</tbody>
</table>

## Lifecycle Methods

<Tabs
    defaultValue="check_key_values"
    values={[
        { label: 'check_key_values', value: 'check_key_values' },
        { label: 'check_key_value', value: 'check_key_value' }
    ]}
>
<TabItem value="check_key_values">

Requests the headers and status of the given resource. Requests the headers and status of the given resource.

```sql
EXEC azure.app_configuration_dataplane.check_key_values.check_key_values 
@config_store_name='{{ config_store_name }}' --required, 
@key='{{ key }}', 
@label='{{ label }}', 
@Sync-Token='{{ Sync-Token }}', 
@After='{{ After }}', 
@Accept-Datetime='{{ Accept-Datetime }}', 
@$Select='{{ $Select }}', 
@snapshot='{{ snapshot }}'
;
```
</TabItem>
<TabItem value="check_key_value">

Requests the headers and status of the given resource. Requests the headers and status of the given resource.

```sql
EXEC azure.app_configuration_dataplane.check_key_values.check_key_value 
@key_name='{{ key_name }}' --required, 
@config_store_name='{{ config_store_name }}' --required, 
@label='{{ label }}', 
@Sync-Token='{{ Sync-Token }}', 
@Accept-Datetime='{{ Accept-Datetime }}', 
@$Select='{{ $Select }}'
;
```
</TabItem>
</Tabs>
