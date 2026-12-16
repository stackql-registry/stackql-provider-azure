--- 
title: usage_aggregates
hide_title: false
hide_table_of_contents: false
keywords:
  - usage_aggregates
  - commerce
  - azure_extras
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the usage_aggregates resource in the azure_extras commerce service using SQL"
custom_edit_url: null
image: /img/stackql-azure_extras-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>usage_aggregates</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="usage_aggregates" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure_extras.commerce.usage_aggregates" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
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
    <td>Unique Id for the usage aggregate.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Name of the usage aggregate.</td>
</tr>
<tr>
    <td><CopyableCode code="infoFields" /></td>
    <td><code>object</code></td>
    <td>Key-value pairs of instance details (legacy format).</td>
</tr>
<tr>
    <td><CopyableCode code="instanceData" /></td>
    <td><code>string</code></td>
    <td>Key-value pairs of instance details represented as a string.</td>
</tr>
<tr>
    <td><CopyableCode code="meterCategory" /></td>
    <td><code>string</code></td>
    <td>Category of the consumed resource.</td>
</tr>
<tr>
    <td><CopyableCode code="meterId" /></td>
    <td><code>string</code></td>
    <td>Unique ID for the resource that was consumed (aka ResourceID).</td>
</tr>
<tr>
    <td><CopyableCode code="meterName" /></td>
    <td><code>string</code></td>
    <td>Friendly name of the resource being consumed.</td>
</tr>
<tr>
    <td><CopyableCode code="meterRegion" /></td>
    <td><code>string</code></td>
    <td>Region of the meterId used for billing purposes.</td>
</tr>
<tr>
    <td><CopyableCode code="meterSubCategory" /></td>
    <td><code>string</code></td>
    <td>Sub-category of the consumed resource.</td>
</tr>
<tr>
    <td><CopyableCode code="quantity" /></td>
    <td><code>number</code></td>
    <td>The amount of the resource consumption that occurred in this time frame.</td>
</tr>
<tr>
    <td><CopyableCode code="subscriptionId" /></td>
    <td><code>string</code></td>
    <td>The subscription identifier for the Azure user.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>Type of the resource being returned.</td>
</tr>
<tr>
    <td><CopyableCode code="unit" /></td>
    <td><code>string</code></td>
    <td>The unit in which the usage for this resource is being counted, e.g. Hours, GB.</td>
</tr>
<tr>
    <td><CopyableCode code="usageEndTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>UTC end time for the usage bucket to which this usage aggregate belongs.</td>
</tr>
<tr>
    <td><CopyableCode code="usageStartTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>UTC start time for the usage bucket to which this usage aggregate belongs.</td>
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
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-subscription_id"><code>subscription_id</code></a>, <a href="#parameter-reportedStartTime"><code>reportedStartTime</code></a>, <a href="#parameter-reportedEndTime"><code>reportedEndTime</code></a></td>
    <td><a href="#parameter-showDetails"><code>showDetails</code></a>, <a href="#parameter-aggregationGranularity"><code>aggregationGranularity</code></a>, <a href="#parameter-continuationToken"><code>continuationToken</code></a></td>
    <td>Query aggregated Azure subscription consumption data for a date range. .. seealso:: - https://docs.microsoft.com/rest/api/commerce/usageaggregates</td>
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
<tr id="parameter-reportedEndTime">
    <td><CopyableCode code="reportedEndTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The end of the time range to retrieve data for. Required.</td>
</tr>
<tr id="parameter-reportedStartTime">
    <td><CopyableCode code="reportedStartTime" /></td>
    <td><code>string (date-time)</code></td>
    <td>The start of the time range to retrieve data for. Required.</td>
</tr>
<tr id="parameter-subscription_id">
    <td><CopyableCode code="subscription_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-aggregationGranularity">
    <td><CopyableCode code="aggregationGranularity" /></td>
    <td><code>string</code></td>
    <td>`Daily` (default) returns the data in daily granularity, `Hourly` returns the data in hourly granularity. Known values are: "Daily" and "Hourly". Default value is "Daily".</td>
</tr>
<tr id="parameter-continuationToken">
    <td><CopyableCode code="continuationToken" /></td>
    <td><code>string</code></td>
    <td>Used when a continuation token string is provided in the response body of the previous call, enabling paging through a large result set. If not present, the data is retrieved from the beginning of the day/hour (based on the granularity) passed in. Default value is None.</td>
</tr>
<tr id="parameter-showDetails">
    <td><CopyableCode code="showDetails" /></td>
    <td><code>boolean</code></td>
    <td>`True` returns usage data in instance-level detail, `false` causes server-side aggregation with fewer details. For example, if you have 3 website instances, by default you will get 3 line items for website consumption. If you specify showDetails = false, the data will be aggregated as a single line item for website consumption within the time period (for the given subscriptionId, meterId, usageStartTime and usageEndTime). Default value is None.</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Query aggregated Azure subscription consumption data for a date range. .. seealso:: - https://docs.microsoft.com/rest/api/commerce/usageaggregates

```sql
SELECT
id,
name,
infoFields,
instanceData,
meterCategory,
meterId,
meterName,
meterRegion,
meterSubCategory,
quantity,
subscriptionId,
type,
unit,
usageEndTime,
usageStartTime
FROM azure_extras.commerce.usage_aggregates
WHERE subscription_id = '{{ subscription_id }}' -- required
AND reportedStartTime = '{{ reportedStartTime }}' -- required
AND reportedEndTime = '{{ reportedEndTime }}' -- required
AND showDetails = '{{ showDetails }}'
AND aggregationGranularity = '{{ aggregationGranularity }}'
AND continuationToken = '{{ continuationToken }}'
;
```
</TabItem>
</Tabs>
