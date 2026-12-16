--- 
title: billing_meters
hide_title: false
hide_table_of_contents: false
keywords:
  - billing_meters
  - web
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the billing_meters resource in the azure web service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>billing_meters</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="billing_meters" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.web.billing_meters" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list_billing_meters"
    values={[
        { label: 'list_billing_meters', value: 'list_billing_meters' }
    ]}
>
<TabItem value="list_billing_meters">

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
    <td>Resource Id.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Resource Name.</td>
</tr>
<tr>
    <td><CopyableCode code="billingLocation" /></td>
    <td><code>string</code></td>
    <td>Azure Location of billable resource.</td>
</tr>
<tr>
    <td><CopyableCode code="friendlyName" /></td>
    <td><code>string</code></td>
    <td>Friendly name of the meter.</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>Kind of resource.</td>
</tr>
<tr>
    <td><CopyableCode code="meterId" /></td>
    <td><code>string</code></td>
    <td>Meter GUID onboarded in Commerce.</td>
</tr>
<tr>
    <td><CopyableCode code="multiplier" /></td>
    <td><code>number</code></td>
    <td>Meter Multiplier.</td>
</tr>
<tr>
    <td><CopyableCode code="osType" /></td>
    <td><code>string</code></td>
    <td>App Service OS type meter used for.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>App Service ResourceType meter used for.</td>
</tr>
<tr>
    <td><CopyableCode code="shortName" /></td>
    <td><code>string</code></td>
    <td>Short Name from App Service Azure pricing Page.</td>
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
    <td><a href="#list_billing_meters"><CopyableCode code="list_billing_meters" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td><a href="#parameter-billingLocation"><code>billingLocation</code></a>, <a href="#parameter-osType"><code>osType</code></a></td>
    <td>Gets a list of meters for a given location. Description for Gets a list of meters for a given location.</td>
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
<tr id="parameter-billingLocation">
    <td><CopyableCode code="billingLocation" /></td>
    <td><code>string</code></td>
    <td>Azure Location of billable resource. Default value is None.</td>
</tr>
<tr id="parameter-osType">
    <td><CopyableCode code="osType" /></td>
    <td><code>string</code></td>
    <td>App Service OS type meters used for. Default value is None.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list_billing_meters"
    values={[
        { label: 'list_billing_meters', value: 'list_billing_meters' }
    ]}
>
<TabItem value="list_billing_meters">

Gets a list of meters for a given location. Description for Gets a list of meters for a given location.

```sql
SELECT
id,
name,
billingLocation,
friendlyName,
kind,
meterId,
multiplier,
osType,
resourceType,
shortName,
type
FROM azure.web.billing_meters
WHERE subscription_id = '{{ subscription_id }}' -- required
AND billingLocation = '{{ billingLocation }}'
AND osType = '{{ osType }}'
;
```
</TabItem>
</Tabs>
