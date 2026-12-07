---
title: What the member sees
description: The steps after a member clicks an MQT link - Discord login, pairing the first time, the MQT screen and Start.
---

The screenshots on this page show made-up task groups.

## 1. Discord login

The link opens the LoscoBot dashboard. If the browser is not logged in, it asks for the LoscoBot Discord login, as the dashboard always does.

:::tip
If the page only says that the member is logged in after the login, click the link in Discord again: once logged in, the link goes straight on.
:::

## 2. The first time: pairing

A browser that was never paired with LoscoGUI shows **Not paired** and a **Pairing link** field.

![LoscoMQT page: Not paired, the Pairing link field and the Pair button](/images/app/not-paired.png)

1. On the PC, open LoscoGUI > **Settings** > **LoscoGUI** and turn on **Phone app** in the **Phone** card.
1. Click the blurred **Pairing link** to show it, and copy it.
1. Paste it in the **Pairing link** field of the page and press **Pair**.

The MQT screen opens at once and the browser stays paired: next time the link goes straight to the screen. A pairing link works once and lasts about 10 minutes; LoscoGUI shows a new one by itself. A phone already paired with the LoscoGUI phone app (QR code) needs nothing more.

A browser paired with more than one LoscoGUI shows one button per PC (the last one used first): the member picks the PC.

## 3. The MQT screen

![MQT screen on a phone: product link and price, sizes 8 to 10, four task groups, Quantity and Max checkouts, Start](/images/app/mqt-phone.png)

| Part | What it shows |
| --- | --- |
| Top right | The site, and the store for Shopify (`SHOPIFY · kith.com`). |
| Product | The product of the link, the store and the `price` of the link. |
| **Sizes** | The sizes of the link, all on. A tap switches one off or on; **All** turns them all on again. |
| **Task groups** | The member's task groups of that site with WAITING tasks, with the number of tasks. **PRELOADED** = running in WAIT mode, the link goes to its tasks; **READY** = stopped, it starts with the link; **RUNNING** = busy, it cannot be ticked. |
| Star | Pins a group. Pinned groups come first and are already ticked when a link opens; **Pinned** ticks them again. Without pins, the groups ticked last time for that site are ticked. |
| **Options** | **Quantity** (from `qty`, else 1 or the last one used) and **Max checkouts** (**MAX** = no limit). |
| **Start** | Shows how many groups and tasks are ticked. |

On a PC browser the task groups stand in a column beside the product:

![MQT screen in a PC browser: product and sizes on the left, task groups on the right, Start at the bottom](/images/app/mqt-pc.png)

### Amazon

An Amazon link shows the country and the ASIN, no sizes and no Quantity. Without an `offer` in the link, **Max price** appears: **AMAZON** or **USED** and a number (empty = any price).

![MQT screen for Amazon: IT and the ASIN, Amazon task groups, Max price with AMAZON and USED, Max checkouts](/images/app/mqt-amazon.png)

## 4. Start

**Start** starts only the ticked groups, with the product and the sizes left on. Each group shows its result on its row (**Started**, **Link given**, or the reason it did not start). On a phone the app then moves to its Tasks tab.

![MQT screen after Start: Started under the two ticked groups](/images/app/mqt-phone-started.png)

Groups started from an MQT link are stopped by LoscoGUI after the **Waiting tasks auto stop** time (LoscoGUI > **Settings** > **Sites**, **LoscoMonitor** card; 60 seconds when it is empty, 0 = never), as after a monitor restock.
