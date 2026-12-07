---
title: Sites
description: The value of site= for each site, and what goes in url=.
---

`site` must name the site the member's task group is for. LoscoGUI compares it with the site of each task group without case, spaces or punctuation (`PS-DIRECT` = `PSDIRECT`).

## Site values

These are the sites that have a monitor in LoscoBot, with the value LoscoBot's own pings use.

| `site=` | `url=` |
| --- | --- |
| `AMAZON` | ASIN or Amazon product link: see [Amazon](#amazon) |
| `ASOS` | Product code, as in the ASOS monitor |
| `BSTN` | Product link |
| `CASIO` | Product code, as in the Casio monitor |
| `CULTURA` | Product link |
| `FELTRINELLI` | Product code, as in the Feltrinelli monitor |
| `FNAC` | Product link |
| `GAMELIFE` | Product link |
| `HAMLEYS` | Product link |
| `IBS` | Product code, as in the IBS monitor |
| `MEDIAMARKT` | Product link, or the article number |
| `MINISO` | Product link |
| `PAGRO` | Product link |
| `PANINI` | Product link |
| `PS-DIRECT` | Product code, as in the PS-Direct monitor |
| `SHOPIFY` | Product link of the store: see [Shopify](#shopify) |
| `SMYTHSTOYS` | Product code, as in the Smyths Toys monitor |
| `SNIPES` | Product code (PID), as in the Snipes monitor |
| `SOLEBOX` | Product code (PID), as in the Solebox monitor |

In short: put in `url` the same link or product code the member would put in the **Link or product code** of that site's monitor. LoscoGUI gives it to the WAITING tasks as their product.

:::note
Any other site with WAITING tasks works the same way: use the site name the member's task group shows in LoscoGUI.
:::

## Real examples

Taken on **2026-12-07** from public product pages. Products go away: use them to check the shape, not as live products.

| Site | Link |
| --- | --- |
| Shopify (Kith) | `https://www.loscobot.eu/dashboard/MQT?site=SHOPIFY&url=https%3A%2F%2Fkith.com%2Fproducts%2Fnf0a8dbutgq&sizes=8;8.5;9;9.5;10&price=130.00` |
| BSTN | `https://www.loscobot.eu/dashboard/MQT?site=BSTN&url=https%3A%2F%2Fwww.bstn.com%2Feu_en%2Fp%2Fjordan-air-jordan-10-retro-black-and-dark-concord-hj6779-002-0360914&sizes=42;42.5;43;44&price=209.99` |
| ASOS | `https://www.loscobot.eu/dashboard/MQT?site=ASOS&url=207690384&sizes=UK%205;UK%205.5;UK%206;UK%207&price=%C2%A3145.00` |
| FNAC | `https://www.loscobot.eu/dashboard/MQT?site=FNAC&url=https%3A%2F%2Fwww.fnac.com%2FCarte-a-collectionner-Pokemon-ME03-Coffret-Dresseur-d-elite%2Fa22385249%2Fw-4` |
| MediaMarkt | `https://www.loscobot.eu/dashboard/MQT?site=MEDIAMARKT&url=https%3A%2F%2Fwww.mediamarkt.de%2Fde%2Fproduct%2F_sony-playstationr5-pro-2-tb-konsole-3018022.html` |
| Amazon (IT) | `https://www.loscobot.eu/dashboard/MQT?site=AMAZON&country=IT&url=B0FN7ZG39D` |

The ASOS code `207690384` is the number at the end of the product page address (`.../prd/207690384`).

## Shopify

- `url` must be a product link of the store: `https://<store>/products/<handle>`. A country part (`/en-gb/`) or a collection (`/collections/<name>/products/<handle>`) is fine. Anything after `?` or `#` is dropped.
- The store is taken from the link. Only the member's Shopify tasks of that store (or with no store in their Url) count, and the screen shows `SHOPIFY · <store>`.
- Without `site`, a Shopify product link is still taken as `SHOPIFY`.
- `sizes`: the size names as the store shows them, for example `8;8.5;9`.

## Amazon

| Parameter | What to send |
| --- | --- |
| `url` | The ASIN (10 letters / digits) or an Amazon product link (`/dp/<ASIN>` or `/gp/product/<ASIN>`). |
| `country` | `IT`, `FR`, `DE`, `ES`, `GB`, `NL`, `BE`, `PL`, `IE`, `SE`, `US`, `AU`, `JP`, `AE`, `EG`, `IN`, `SA`, `TR` or `ZA`. Without it, the country of an Amazon product link is used. |
| `offer` | The Offer ID of the restock, when you have it. |
| `sizes`, `qty` | Not used for Amazon. |

Example (taken on 2026-12-07):

```
https://www.loscobot.eu/dashboard/MQT?site=AMAZON&country=IT&url=B0FN7ZG39D
```

- With `offer`: **Start** sends that offer straight to the member's Amazon tasks waiting in WAIT mode.
- Without `offer`: the screen shows **Max price** (**AMAZON** / **USED** and a number) and **Start** searches the offer with it.
- Amazon groups must already be running in WAIT mode (**PRELOADED**). A group that is only **READY** answers "This task group is not running".
