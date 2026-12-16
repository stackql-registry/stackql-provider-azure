--- 
title: content_packages
hide_title: false
hide_table_of_contents: false
keywords:
  - content_packages
  - security_insight
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the content_packages resource in the azure security_insight service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>content_packages</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="content_packages" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.security_insight.content_packages" /></td></tr>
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
    <td>Fully qualified resource ID for the resource. Ex - /subscriptions/&#123;subscriptionId&#125;/resourceGroups/&#123;resourceGroupName&#125;/providers/&#123;resourceProviderNamespace&#125;/&#123;resourceType&#125;/&#123;resourceName&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="author" /></td>
    <td><code>object</code></td>
    <td>The author of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="categories" /></td>
    <td><code>object</code></td>
    <td>The categories of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="contentId" /></td>
    <td><code>string</code></td>
    <td>The content id of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="contentKind" /></td>
    <td><code>string</code></td>
    <td>The package kind. Known values are: "Solution" and "Standalone". (Solution, Standalone)</td>
</tr>
<tr>
    <td><CopyableCode code="contentProductId" /></td>
    <td><code>string</code></td>
    <td>Unique ID for the content. It should be generated based on the contentId, contentKind and the contentVersion of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="contentSchemaVersion" /></td>
    <td><code>string</code></td>
    <td>The version of the content schema.</td>
</tr>
<tr>
    <td><CopyableCode code="dependencies" /></td>
    <td><code>object</code></td>
    <td>The support tier of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Etag of the azure resource.</td>
</tr>
<tr>
    <td><CopyableCode code="firstPublishDate" /></td>
    <td><code>string (date)</code></td>
    <td>first publish date package item.</td>
</tr>
<tr>
    <td><CopyableCode code="icon" /></td>
    <td><code>string</code></td>
    <td>the icon identifier. this id can later be fetched from the content metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="isDeprecated" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this template is deprecated. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="isFeatured" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this package is among the featured list. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="isNew" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this is a newly published package. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="isPreview" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this package is in preview. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="lastPublishDate" /></td>
    <td><code>string (date)</code></td>
    <td>last publish date for the package item.</td>
</tr>
<tr>
    <td><CopyableCode code="providers" /></td>
    <td><code>array</code></td>
    <td>Providers for the package item.</td>
</tr>
<tr>
    <td><CopyableCode code="publisherDisplayName" /></td>
    <td><code>string</code></td>
    <td>The publisher display name of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>object</code></td>
    <td>The source of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="support" /></td>
    <td><code>object</code></td>
    <td>The support tier of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>Azure Resource Manager metadata containing createdBy and modifiedBy information.</td>
</tr>
<tr>
    <td><CopyableCode code="threatAnalysisTactics" /></td>
    <td><code>array</code></td>
    <td>the tactics the resource covers.</td>
</tr>
<tr>
    <td><CopyableCode code="threatAnalysisTechniques" /></td>
    <td><code>array</code></td>
    <td>the techniques the resource covers, these have to be aligned with the tactics being used.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts".</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string</code></td>
    <td>the latest version number of the package.</td>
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
    <td>Fully qualified resource ID for the resource. Ex - /subscriptions/&#123;subscriptionId&#125;/resourceGroups/&#123;resourceGroupName&#125;/providers/&#123;resourceProviderNamespace&#125;/&#123;resourceType&#125;/&#123;resourceName&#125;.</td>
</tr>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource.</td>
</tr>
<tr>
    <td><CopyableCode code="author" /></td>
    <td><code>object</code></td>
    <td>The author of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="categories" /></td>
    <td><code>object</code></td>
    <td>The categories of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="contentId" /></td>
    <td><code>string</code></td>
    <td>The content id of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="contentKind" /></td>
    <td><code>string</code></td>
    <td>The package kind. Known values are: "Solution" and "Standalone". (Solution, Standalone)</td>
</tr>
<tr>
    <td><CopyableCode code="contentProductId" /></td>
    <td><code>string</code></td>
    <td>Unique ID for the content. It should be generated based on the contentId, contentKind and the contentVersion of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="contentSchemaVersion" /></td>
    <td><code>string</code></td>
    <td>The version of the content schema.</td>
</tr>
<tr>
    <td><CopyableCode code="dependencies" /></td>
    <td><code>object</code></td>
    <td>The support tier of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>The description of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The display name of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Etag of the azure resource.</td>
</tr>
<tr>
    <td><CopyableCode code="firstPublishDate" /></td>
    <td><code>string (date)</code></td>
    <td>first publish date package item.</td>
</tr>
<tr>
    <td><CopyableCode code="icon" /></td>
    <td><code>string</code></td>
    <td>the icon identifier. this id can later be fetched from the content metadata.</td>
</tr>
<tr>
    <td><CopyableCode code="isDeprecated" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this template is deprecated. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="isFeatured" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this package is among the featured list. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="isNew" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this is a newly published package. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="isPreview" /></td>
    <td><code>string</code></td>
    <td>Flag indicates if this package is in preview. Known values are: "true" and "false". (true, false)</td>
</tr>
<tr>
    <td><CopyableCode code="lastPublishDate" /></td>
    <td><code>string (date)</code></td>
    <td>last publish date for the package item.</td>
</tr>
<tr>
    <td><CopyableCode code="providers" /></td>
    <td><code>array</code></td>
    <td>Providers for the package item.</td>
</tr>
<tr>
    <td><CopyableCode code="publisherDisplayName" /></td>
    <td><code>string</code></td>
    <td>The publisher display name of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="source" /></td>
    <td><code>object</code></td>
    <td>The source of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="support" /></td>
    <td><code>object</code></td>
    <td>The support tier of the package.</td>
</tr>
<tr>
    <td><CopyableCode code="systemData" /></td>
    <td><code>object</code></td>
    <td>Azure Resource Manager metadata containing createdBy and modifiedBy information.</td>
</tr>
<tr>
    <td><CopyableCode code="threatAnalysisTactics" /></td>
    <td><code>array</code></td>
    <td>the tactics the resource covers.</td>
</tr>
<tr>
    <td><CopyableCode code="threatAnalysisTechniques" /></td>
    <td><code>array</code></td>
    <td>the techniques the resource covers, these have to be aligned with the tactics being used.</td>
</tr>
<tr>
    <td><CopyableCode code="type" /></td>
    <td><code>string</code></td>
    <td>The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts".</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>string</code></td>
    <td>the latest version number of the package.</td>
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
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-workspace_name"><code>workspace_name</code></a>, <a href="#parameter-package_id"><code>package_id</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td></td>
    <td>Gets an installed packages by its id.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-resource_group_name"><code>resource_group_name</code></a>, <a href="#parameter-workspace_name"><code>workspace_name</code></a>, <a href="#parameter-subscription_id"><code>subscription_id</code></a></td>
    <td><a href="#parameter-$filter"><code>$filter</code></a>, <a href="#parameter-$orderby"><code>$orderby</code></a>, <a href="#parameter-$search"><code>$search</code></a>, <a href="#parameter-$count"><code>$count</code></a>, <a href="#parameter-$top"><code>$top</code></a>, <a href="#parameter-$skip"><code>$skip</code></a>, <a href="#parameter-$skipToken"><code>$skipToken</code></a></td>
    <td>Gets all installed packages.</td>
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
<tr id="parameter-package_id">
    <td><CopyableCode code="package_id" /></td>
    <td><code>string</code></td>
    <td>package Id. Required.</td>
</tr>
<tr id="parameter-resource_group_name">
    <td><CopyableCode code="resource_group_name" /></td>
    <td><code>string</code></td>
    <td>The name of the resource group. The name is case insensitive. Required.</td>
</tr>
<tr id="parameter-subscription_id">
    <td><CopyableCode code="subscription_id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-workspace_name">
    <td><CopyableCode code="workspace_name" /></td>
    <td><code>string</code></td>
    <td>The name of the monitor workspace. Required.</td>
</tr>
<tr id="parameter-$count">
    <td><CopyableCode code="$count" /></td>
    <td><code>boolean</code></td>
    <td>Instructs the server to return only object count without actual body. Optional. Default value is None.</td>
</tr>
<tr id="parameter-$filter">
    <td><CopyableCode code="$filter" /></td>
    <td><code>string</code></td>
    <td>Filters the results, based on a Boolean condition. Optional. Default value is None.</td>
</tr>
<tr id="parameter-$orderby">
    <td><CopyableCode code="$orderby" /></td>
    <td><code>string</code></td>
    <td>Sorts the results. Optional. Default value is None.</td>
</tr>
<tr id="parameter-$search">
    <td><CopyableCode code="$search" /></td>
    <td><code>string</code></td>
    <td>Searches for a substring in the response. Optional. Default value is None.</td>
</tr>
<tr id="parameter-$skip">
    <td><CopyableCode code="$skip" /></td>
    <td><code>integer</code></td>
    <td>Used to skip n elements in the OData query (offset). Returns a nextLink to the next page of results if there are any left. Default value is None.</td>
</tr>
<tr id="parameter-$skipToken">
    <td><CopyableCode code="$skipToken" /></td>
    <td><code>string</code></td>
    <td>Skiptoken is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skiptoken parameter that specifies a starting point to use for subsequent calls. Optional. Default value is None.</td>
</tr>
<tr id="parameter-$top">
    <td><CopyableCode code="$top" /></td>
    <td><code>integer</code></td>
    <td>Returns only the first n results. Optional. Default value is None.</td>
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

Gets an installed packages by its id.

```sql
SELECT
id,
name,
author,
categories,
contentId,
contentKind,
contentProductId,
contentSchemaVersion,
dependencies,
description,
displayName,
etag,
firstPublishDate,
icon,
isDeprecated,
isFeatured,
isNew,
isPreview,
lastPublishDate,
providers,
publisherDisplayName,
source,
support,
systemData,
threatAnalysisTactics,
threatAnalysisTechniques,
type,
version
FROM azure.security_insight.content_packages
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND workspace_name = '{{ workspace_name }}' -- required
AND package_id = '{{ package_id }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Gets all installed packages.

```sql
SELECT
id,
name,
author,
categories,
contentId,
contentKind,
contentProductId,
contentSchemaVersion,
dependencies,
description,
displayName,
etag,
firstPublishDate,
icon,
isDeprecated,
isFeatured,
isNew,
isPreview,
lastPublishDate,
providers,
publisherDisplayName,
source,
support,
systemData,
threatAnalysisTactics,
threatAnalysisTechniques,
type,
version
FROM azure.security_insight.content_packages
WHERE resource_group_name = '{{ resource_group_name }}' -- required
AND workspace_name = '{{ workspace_name }}' -- required
AND subscription_id = '{{ subscription_id }}' -- required
AND $filter = '{{ $filter }}'
AND $orderby = '{{ $orderby }}'
AND $search = '{{ $search }}'
AND $count = '{{ $count }}'
AND $top = '{{ $top }}'
AND $skip = '{{ $skip }}'
AND $skipToken = '{{ $skipToken }}'
;
```
</TabItem>
</Tabs>
