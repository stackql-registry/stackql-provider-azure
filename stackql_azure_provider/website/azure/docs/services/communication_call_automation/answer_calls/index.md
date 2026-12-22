--- 
title: answer_calls
hide_title: false
hide_table_of_contents: false
keywords:
  - answer_calls
  - communication_call_automation
  - azure
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the answer_calls resource in the azure communication_call_automation service using SQL"
custom_edit_url: null
image: /img/stackql-azure-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>answer_calls</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="answer_calls" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="azure.communication_call_automation.answer_calls" /></td></tr>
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
    <td><a href="#answer_call"><CopyableCode code="answer_call" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-endpoint"><code>endpoint</code></a>, <a href="#parameter-incomingCallContext"><code>incomingCallContext</code></a>, <a href="#parameter-callbackUri"><code>callbackUri</code></a></td>
    <td></td>
    <td>Answer a Call. Answer a call using the IncomingCallContext from Event Grid.</td>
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
    <td>The service endpoint host (no scheme), e.g. myaccount.table.cosmos.azure.com:443 - value of the client `endpoint` parameter. (default: )</td>
</tr>
</tbody>
</table>

## Lifecycle Methods

<Tabs
    defaultValue="answer_call"
    values={[
        { label: 'answer_call', value: 'answer_call' }
    ]}
>
<TabItem value="answer_call">

Answer a Call. Answer a call using the IncomingCallContext from Event Grid.

```sql
EXEC azure.communication_call_automation.answer_calls.answer_call 
@endpoint='{{ endpoint }}' --required 
@@json=
'{
"incomingCallContext": "{{ incomingCallContext }}", 
"callbackUri": "{{ callbackUri }}", 
"operationContext": "{{ operationContext }}", 
"callIntelligenceOptions": "{{ callIntelligenceOptions }}", 
"answeredBy": "{{ answeredBy }}", 
"mediaStreamingOptions": "{{ mediaStreamingOptions }}", 
"transcriptionOptions": "{{ transcriptionOptions }}"
}'
;
```
</TabItem>
</Tabs>
