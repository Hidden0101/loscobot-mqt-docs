---
title: Link format
description: The MQT link for Discord monitor pings, its parameters and the value of site= and url= for each site.
next: false
---

```
https://www.loscobot.eu/dashboard/MQT?site=<SITE>&url=<PRODUCT>&sizes=<a;b;c>
```

| Parameter | Value |
| --- | --- |
| `site` | See [Sites](#sites). |
| `url` | See [Sites](#sites). |
| `sizes` | Sizes in stock, separated by `;` (optional). |
| `country` | Amazon only: IT, FR, DE, ES, GB, NL, BE, PL, IE, SE, US, AU, JP, AE, EG, IN, SA, TR, ZA. |
| `offer` | Amazon only: Offer ID (optional). |

- URL-encode every value (`encodeURIComponent` / `urllib.parse.quote(v, safe='')`); join the encoded sizes with a plain `;`.
- In the embed, as a markdown link in a field value: `[MQT](<link>)` (at most 1000 characters).

## Sites

| `site=` | `url=` / example |
| --- | --- |
| `AMAZON` | ASIN (+ `country`)<br/>`https://www.loscobot.eu/dashboard/MQT?site=AMAZON&country=IT&url=B0FN7ZG39D` |
| `ASOS` | Product code<br/>`https://www.loscobot.eu/dashboard/MQT?site=ASOS&url=207690384&sizes=UK%205;UK%205.5;UK%206;UK%207` |
| `BSTN` | Product link<br/>`https://www.loscobot.eu/dashboard/MQT?site=BSTN&url=https%3A%2F%2Fwww.bstn.com%2Feu_en%2Fp%2Fjordan-air-jordan-10-retro-black-and-dark-concord-hj6779-002-0360914&sizes=42;42.5;43;44` |
| `CASIO` | Product code |
| `CULTURA` | Product link |
| `FELTRINELLI` | Product code |
| `FNAC` | Product id (the number after `/a` in the link)<br/>`https://www.loscobot.eu/dashboard/MQT?site=FNAC&url=22385249` |
| `GAMELIFE` | Product link |
| `HAMLEYS` | Product link |
| `IBS` | Product code |
| `MEDIAMARKT` | Product id (the number at the end of the link, before `.html`)<br/>`https://www.loscobot.eu/dashboard/MQT?site=MEDIAMARKT&url=3018022` |
| `MINISO` | Product link |
| `PAGRO` | Product link |
| `PANINI` | Product link |
| `PS-DIRECT` | Product code |
| `SHOPIFY` | Product link (`https://<store>/products/<handle>`)<br/>`https://www.loscobot.eu/dashboard/MQT?site=SHOPIFY&url=https%3A%2F%2Fkith.com%2Fproducts%2Fnf0a8dbutgq&sizes=8;8.5;9;9.5;10` |
| `SMYTHSTOYS` | Product code |
| `SNIPES` | Product code (PID) |
| `SOLEBOX` | Product code (PID) |

Examples taken on 2026-12-07.
