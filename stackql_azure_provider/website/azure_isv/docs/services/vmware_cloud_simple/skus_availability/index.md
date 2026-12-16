--- 
title: skus_availability
hide_title: false
hide_table_of_contents: false
keywords:
  - skus_availability
  - vmware_cloud_simple
  - azure_isv
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the skus_availability resource in the azure_isv vmware_cloud_simple service using SQL"
custom_edit_url: null
image: /img/stackql-azure_isv-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>skus_availability</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="skus_availability" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure_isv.vmware_cloud_simple.skus_availability" /></td></tr>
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
    <td><CopyableCode code="dedicatedAvailabilityZoneId" /></td>
    <td><code>string</code></td>
    <td>CloudSimple Availability Zone id.</td>
</tr>
<tr>
    <td><CopyableCode code="dedicatedAvailabilityZoneName" /></td>
    <td><code>string</code></td>
    <td>CloudSimple Availability Zone Name.</td>
</tr>
<tr>
    <td><CopyableCode code="dedicatedPlacementGroupId" /></td>
    <td><code>string</code></td>
    <td>CloudSimple Placement Group Id.</td>
</tr>
<tr>
    <td><CopyableCode code="dedicatedPlacementGroupName" /></td>
    <td><code>string</code></td>
    <td>CloudSimple Placement Group name.</td>
</tr>
<tr>
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td>indicates how many resources of a given SKU is available in a AZ-&gt;PG. Required.</td>
</tr>
<tr>
    <td><CopyableCode code="resourceType" /></td>
    <td><code>string</code></td>
    <td>resource type e.g. DedicatedCloudNodes.</td>
</tr>
<tr>
    <td><CopyableCode code="skuId" /></td>
    <td><code>string</code></td>
    <td>sku id.</td>
</tr>
<tr>
    <td><CopyableCode code="skuName" /></td>
    <td><code>string</code></td>
    <td>sku name.</td>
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
    <td><a href="#parameter-region_id"><code>region_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td><a href="#parameter-skuId"><code>skuId</code></a></td>
    <td>Implements SkuAvailability List method. Returns list of available resources in region.</td>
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
<tr id="parameter-region_id">
    <td><CopyableCode code="region_id" /></td>
    <td><code>string</code></td>
    <td>The region Id (westus, eastus). Required.</td>
</tr>
<tr id="parameter-subscription_id">
    <td><CopyableCode code="subscription_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-skuId">
    <td><CopyableCode code="skuId" /></td>
    <td><code>string</code></td>
    <td>sku id, if no sku is passed availability for all skus will be returned. Default value is None.</td>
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

Implements SkuAvailability List method. Returns list of available resources in region.

```sql
SELECT
dedicatedAvailabilityZoneId,
dedicatedAvailabilityZoneName,
dedicatedPlacementGroupId,
dedicatedPlacementGroupName,
limit,
resourceType,
skuId,
skuName
FROM azure_isv.vmware_cloud_simple.skus_availability
WHERE region_id = '{{ region_id }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
AND skuId = '{{ skuId }}'
;
```
</TabItem>
</Tabs>
