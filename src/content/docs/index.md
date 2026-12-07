---
title: Link format
description: The MQT link for Discord monitor pings and its parameters.
---

```
https://www.loscobot.eu/dashboard/MQT?site=<SITE>&url=<PRODUCT>&sizes=<a;b;c>
```

| Parameter | Value |
| --- | --- |
| `site` | See [Sites](/sites/). |
| `url` | See [Sites](/sites/). |
| `sizes` | Sizes in stock, separated by `;` (optional). |
| `country` | Amazon only: IT, FR, DE, ES, GB, NL, BE, PL, IE, SE, US, AU, JP, AE, EG, IN, SA, TR, ZA. |
| `offer` | Amazon only: Offer ID (optional). |

- URL-encode every value (`encodeURIComponent` / `urllib.parse.quote(v, safe='')`); join the encoded sizes with a plain `;`.
- In the embed, as a markdown link in a field value: `[MQT](<link>)`.
