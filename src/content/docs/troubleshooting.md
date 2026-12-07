---
title: Troubleshooting
description: What to check when an MQT link does not open the screen, lists no task group, or does not start.
---

## Not paired

The browser was never paired with LoscoGUI, or its pairing was removed. Paste the **Pairing link** of LoscoGUI (**Settings** > **LoscoGUI** > **Phone**) in the field and press **Pair**: see [Pairing](/member/#2-the-first-time-pairing). The pairing is kept by the browser: another browser, a private window or cleared site data need it again.

## No waiting task group

The screen opens but says **No waiting task group**. Check:

- **No WAITING tasks**: the member's task group for that site has no task in WAITING mode.
- **Another site**: `site` in the link is not the site of the member's task group. Check the value on the [Sites](/sites/) page.
- **Another store** (Shopify): the WAITING tasks are for another store. Only tasks of the store in `url` (or with no store in their Url) count.
- **Another country** (Amazon): `country` in the link is not the country of the member's Amazon group.

## Offline

LoscoGUI is closed, or the PC is off or not on the internet. Open LoscoGUI on the PC: the page tries again by itself (or press **Retry**).

## An error on the screen

| Message | Cause |
| --- | --- |
| Link or product code missing | `url` is empty. |
| Link: not a product link of a store (https://&lt;store&gt;/products/&lt;handle&gt;) | `site=SHOPIFY` with a `url` that is not a Shopify product link. |
| ASIN: 10 letters / digits, or an Amazon product link | `site=AMAZON` with a `url` that is neither. |
| Country: one of IT, FR, ... | `site=AMAZON` with an unknown `country`. |
| This task group is not running | Amazon: the group must already run in WAIT mode (**PRELOADED**). |
| This task group is running | The group was started meanwhile. |

## The page stops after the login

The link has no `url`, or it was cut (for example by an unencoded `&` or `#` in the product link). Build it again with the [link builder](/discord/#link-builder).

## Link too long

Keep the link at 1000 characters or less. Leave out `price`, then the last sizes. A Discord field value holds 1024 characters.

## Old LoscoGUI or LoscoBot

MQT links in monitor pings need LoscoGUI 1.0.36 or newer and the latest LoscoBot. With an older LoscoGUI the screen may not open or may miss parts (for example the Amazon options): update LoscoGUI (it updates itself) and LoscoBot.
