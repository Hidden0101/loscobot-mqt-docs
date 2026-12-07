---
title: Link format
description: The address and the parameters of an MQT link, how to encode them, and the length limit.
---

## The address

```
https://www.loscobot.eu/dashboard/MQT?site=<SITE>&url=<product>&sizes=<size>;<size>&price=<price>
```

Amazon adds `country` and, when you have one, `offer`:

```
https://www.loscobot.eu/dashboard/MQT?site=AMAZON&country=<IT>&offer=<offer id>&url=<ASIN>&price=<price>
```

The order of the parameters does not matter.

## Parameters

| Name | Required | Meaning | Example |
| --- | --- | --- | --- |
| `site` | Yes (see below) | The site, as named on the [Sites](/sites/) page. Upper or lower case, spaces and dashes do not matter: `PS-DIRECT`, `psdirect` and `ps direct` are the same. | `SHOPIFY` |
| `url` | Yes | The product: its link, or the product code the site's monitor uses. Shopify: a product link of the store. Amazon: the ASIN or an Amazon product link. | `https%3A%2F%2Fkith.com%2Fproducts%2Fnf0a8dbutgq` |
| `sizes` | No | The sizes in stock, separated by `;`. They are shown on the screen, all on; the member can switch some off. | `8;8.5;9;9.5;10` |
| `price` | No | Shown next to the store on the screen, as you write it. | `130.00` |
| `qty` | No | The Quantity already set on the screen, 1 to 999 (otherwise 1, or what the member used last time). Not for Amazon. | `2` |
| `country` | Amazon only | The Amazon country: `IT`, `FR`, `DE`, `ES`, `GB` (`UK` is read as `GB`), `NL`, `BE`, `PL`, `IE`, `SE`, `US`, `AU`, `JP`, `AE`, `EG`, `IN`, `SA`, `TR`, `ZA`. Only the member's Amazon groups of that country are listed. | `IT` |
| `offer` | Amazon only, no | The Offer ID of the restock. With it, Start sends that offer to the waiting tasks at once. Without it, the screen asks for a **Max price** instead. | |

## Encoding

- Percent-encode every value (in JavaScript `encodeURIComponent`, in Python `urllib.parse.quote(value, safe='')`). A product link inside `url` must be encoded: its `:`, `/`, `?`, `&`, `=` and `#` would otherwise break the link.
- `sizes`: encode each size on its own and join them with a plain `;`.
- A size cannot contain `;` or `,`, even encoded: both split sizes. Write `42.5`, not `42,5`.
- A `+` is read as a space. A real `+` must be sent as `%2B` (encoding the value does that for you).
- `RANDOM`, `ANY`, `ALL` and `NONE` are not sizes: they are left out. The same size twice is shown once.
- If a parameter appears twice, the first one counts.

Example, with a Shopify product link (taken on 2026-12-07):

```
https://www.loscobot.eu/dashboard/MQT?site=SHOPIFY&url=https%3A%2F%2Fkith.com%2Fproducts%2Fnf0a8dbutgq&sizes=8;8.5;9;9.5;10&price=130.00
```

## Length

Keep the whole link at **1000 characters or less**. A Discord embed field holds 1024 characters, and the link sits inside the field with its link text. LoscoBot's own pings follow this rule: when the link is too long they leave out `price`, then the last sizes, one at a time.

## When a parameter is missing

| Missing | What happens |
| --- | --- |
| `url` | The page stops after the login ("You are logged in.") and no screen opens. |
| `site` | A Shopify product link still works (it is taken as `SHOPIFY`). Any other product: the screen lists the waiting groups of every site, so always send `site`. |
| `sizes` | No **Sizes** row. The groups start with the sizes of their own tasks. |
| `price` | Nothing is shown after the store. |
| `qty` | Quantity starts at 1, or at what the member chose last time for that site and store. |
| `country` (Amazon) | Taken from an Amazon product link in `url` (amazon.it = `IT`, ...). With an ASIN alone, the Amazon groups of every country are listed. |
| `offer` (Amazon) | The screen shows **Max price** (**AMAZON** / **USED** and a number) and Start runs a search with it. |

## Older Shopify links

Links of the older Shopify size selector still work:

```
https://www.loscobot.eu/dashboard/shopify?url=<product link>&sizevariants=<variant id>:<size>;<variant id>:<size>
```

Only the size of each `sizevariants` pair is shown; the variant ids are not used. For new pings, use the `MQT` link above.
