--- 
title: keys
hide_title: false
hide_table_of_contents: false
keywords:
  - keys
  - app_configuration_dataplane
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the keys resource in the azure app_configuration_dataplane service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>keys</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="keys" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.app_configuration_dataplane.keys" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_keys"
    values={[
        { label: 'get_keys', value: 'get_keys' }
    ]}
>
<TabItem value="get_keys">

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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the key. Required.</td>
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
    <td><a href="#get_keys"><CopyableCode code="get_keys" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-config_store_name"><code>config_store_name</code></a></td>
    <td><a href="#parameter-name"><code>name</code></a>, <a href="#parameter-After"><code>After</code></a>, <a href="#parameter-Sync-Token"><code>Sync-Token</code></a>, <a href="#parameter-Accept-Datetime"><code>Accept-Datetime</code></a></td>
    <td>Gets a list of keys. Gets a list of keys.</td>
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
<tr id="parameter-name">
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>A filter for the name of the returned keys. Default value is None.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_keys"
    values={[
        { label: 'get_keys', value: 'get_keys' }
    ]}
>
<TabItem value="get_keys">

Gets a list of keys. Gets a list of keys.

```sql
SELECT
name
FROM azure.app_configuration_dataplane.keys
WHERE config_store_name = '{{ config_store_name }}' -- required
AND name = '{{ name }}'
AND After = '{{ After }}'
AND Sync-Token = '{{ Sync-Token }}'
AND Accept-Datetime = '{{ Accept-Datetime }}'
;
```
</TabItem>
</Tabs>
