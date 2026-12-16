--- 
title: saas_operation_group
hide_title: false
hide_table_of_contents: false
keywords:
  - saas_operation_group
  - napster_omni_agent_api
  - azure_isv
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the saas_operation_group resource in the azure_isv napster_omni_agent_api service using SQL"
custom_edit_url: null
image: /img/stackql-azure_isv-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>saas_operation_group</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="saas_operation_group" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure_isv.napster_omni_agent_api.saas_operation_group" /></td></tr>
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
    <td><a href="#activate_resource"><CopyableCode code="activate_resource" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-subscription_id"><code>subscription_id</code></a>, <a href="#parameter-saasGuid"><code>saasGuid</code></a></td>
    <td></td>
    <td>Resolve the token to get the SaaS resource ID and activate the SaaS resource.</td>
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
</tbody>
</table>

## Lifecycle Methods

<Tabs
    defaultValue="activate_resource"
    values={[
        { label: 'activate_resource', value: 'activate_resource' }
    ]}
>
<TabItem value="activate_resource">

Resolve the token to get the SaaS resource ID and activate the SaaS resource.

```sql
EXEC azure_isv.napster_omni_agent_api.saas_operation_group.activate_resource 
@subscription_id='{{ subscription_id }}' --required 
@@json=
'{
"saasGuid": "{{ saasGuid }}", 
"publisherId": "{{ publisherId }}"
}'
;
```
</TabItem>
</Tabs>
