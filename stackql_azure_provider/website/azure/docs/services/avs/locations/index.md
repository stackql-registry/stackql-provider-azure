--- 
title: locations
hide_title: false
hide_table_of_contents: false
keywords:
  - locations
  - avs
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the locations resource in the azure avs service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>locations</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="locations" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.avs.locations" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="check_trial_availability"
    values={[
        { label: 'check_trial_availability', value: 'check_trial_availability' },
        { label: 'check_quota_availability', value: 'check_quota_availability' }
    ]}
>
<TabItem value="check_trial_availability">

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
    <td><CopyableCode code="availableHosts" /></td>
    <td><code>integer</code></td>
    <td>Number of trial hosts available.</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>Trial status. Known values are: "TrialAvailable", "TrialUsed", and "TrialDisabled". (TrialAvailable, TrialUsed, TrialDisabled)</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="check_quota_availability">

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
    <td><CopyableCode code="hostsRemaining" /></td>
    <td><code>object</code></td>
    <td>Remaining hosts quota by sku type.</td>
</tr>
<tr>
    <td><CopyableCode code="quotaEnabled" /></td>
    <td><code>string</code></td>
    <td>Host quota is active for current subscription. Known values are: "Enabled" and "Disabled". (Enabled, Disabled)</td>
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
    <td><a href="#check_trial_availability"><CopyableCode code="check_trial_availability" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Return trial status for subscription by region.</td>
</tr>
<tr>
    <td><a href="#check_quota_availability"><CopyableCode code="check_quota_availability" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-location"><code>location</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Return quota for subscription by region.</td>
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
<tr id="parameter-location">
    <td><CopyableCode code="location" /></td>
    <td><code>string</code></td>
    <td>A location in a subscription. Required.</td>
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
    defaultValue="check_trial_availability"
    values={[
        { label: 'check_trial_availability', value: 'check_trial_availability' },
        { label: 'check_quota_availability', value: 'check_quota_availability' }
    ]}
>
<TabItem value="check_trial_availability">

Return trial status for subscription by region.

```sql
SELECT
availableHosts,
status
FROM azure.avs.locations
WHERE location = '{{ location }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
<TabItem value="check_quota_availability">

Return quota for subscription by region.

```sql
SELECT
hostsRemaining,
quotaEnabled
FROM azure.avs.locations
WHERE location = '{{ location }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
</Tabs>
