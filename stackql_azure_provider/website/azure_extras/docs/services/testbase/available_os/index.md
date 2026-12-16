--- 
title: available_os
hide_title: false
hide_table_of_contents: false
keywords:
  - available_os
  - testbase
  - azure_extras
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the available_os resource in the azure_extras testbase service using SQL"
custom_edit_url: null
image: /img/stackql-azure_extras-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>available_os</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="available_os" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure_extras.testbase.available_os" /></td></tr>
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
    <td>Resource ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="insiderChannel" /></td>
    <td><code>string</code></td>
    <td>The insider channel of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osId" /></td>
    <td><code>string</code></td>
    <td>The Id of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osName" /></td>
    <td><code>string</code></td>
    <td>The name of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osPlatform" /></td>
    <td><code>string</code></td>
    <td>The Platform of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osUpdateType" /></td>
    <td><code>string</code></td>
    <td>The OS update type of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osVersion" /></td>
    <td><code>string</code></td>
    <td>The version of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>The system metadata relating to this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Resource type.</td>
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
    <td>Resource ID.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Resource name.</td>
</tr>
<tr>
    <td><CopyableCode code="insiderChannel" /></td>
    <td><code>string</code></td>
    <td>The insider channel of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osId" /></td>
    <td><code>string</code></td>
    <td>The Id of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osName" /></td>
    <td><code>string</code></td>
    <td>The name of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osPlatform" /></td>
    <td><code>string</code></td>
    <td>The Platform of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osUpdateType" /></td>
    <td><code>string</code></td>
    <td>The OS update type of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="osVersion" /></td>
    <td><code>string</code></td>
    <td>The version of an Available OS of a Test Base Account.</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>The system metadata relating to this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Resource type.</td>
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
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-test_base_account_name"><code>test_base_account_name</code></a>, <a href="#parameter-available_os_resource_name"><code>available_os_resource_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Gets an available OS to run a package under a Test Base Account.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-test_base_account_name"><code>test_base_account_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a>, <a href="#parameter-osUpdateType"><code>osUpdateType</code></a></td>
    <td></td>
    <td>Lists all the available OSs to run a package under a Test Base Account.</td>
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
<tr id="parameter-available_os_resource_name">
    <td><CopyableCode code="available_os_resource_name" /></td>
    <td><code>string</code></td>
    <td>The resource name of an Available OS. Required.</td>
</tr>
<tr id="parameter-osUpdateType">
    <td><CopyableCode code="osUpdateType" /></td>
    <td><code>string</code></td>
    <td>The type of the OS Update. Known values are: "SecurityUpdate" and "FeatureUpdate". Required.</td>
</tr>
<tr id="parameter-resource_group_name">
    <td><CopyableCode code="resource_group_name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource group that contains the resource. Required.</td>
</tr>
<tr id="parameter-subscription_id">
    <td><CopyableCode code="subscription_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-test_base_account_name">
    <td><CopyableCode code="test_base_account_name" /></td>
    <td><code>string</code></td>
    <td>The resource name of the Test Base Account. Required.</td>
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

Gets an available OS to run a package under a Test Base Account.

```sql
SELECT
id,
name,
insiderChannel,
osId,
osName,
osPlatform,
osUpdateType,
osVersion,
systemData,
type
FROM azure_extras.testbase.available_os
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND test_base_account_name = '{{ test_base_account_name }}' -- required
AND available_os_resource_name = '{{ available_os_resource_name }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists all the available OSs to run a package under a Test Base Account.

```sql
SELECT
id,
name,
insiderChannel,
osId,
osName,
osPlatform,
osUpdateType,
osVersion,
systemData,
type
FROM azure_extras.testbase.available_os
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND test_base_account_name = '{{ test_base_account_name }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
AND osUpdateType = '{{ osUpdateType }}' -- required
;
```
</TabItem>
</Tabs>
