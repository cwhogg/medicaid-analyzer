---
title: "Part D Brand-Name Claims Shrank While Brand Spending Kept Growing"
type: blog-post
targetKeywords: ["brand vs generic Medicare spending","Part D brand drug cost per claim","generic dispensing rate Medicare","brand drug spending growth","Part D cost decomposition"]
contentGap: "Brand-versus-generic comparisons usually show a single year; a decomposition of cost growth into volume versus unit-price effects over 2013-2023 is rarely shown."
date: "2026-12-01T14:01:39.549Z"
description: "Splitting each year's rows into brand (Brnd_Name present) versus generic-only and comparing claim share against cost share shows how a shrinking slice of claims keeps absorbing a growing slice of dollars. The widely cited 90%-generic claim figure hides how much the remaining brand claims have inflated in unit cost. For analysts, the key is quantifying whether growth in brand cost per claim or growth in brand claim volume drives the spending trend."
ideaName: "Open Health Data Hub"
status: published
wordCount: 642
canonicalUrl: "https://www.openhealthdatahub.com/blog/part-d-brand-name-claims-shrank-while-brand-spending-kept-growing"
followUps: [{"question":"Which 15 brand-name drugs had the largest total spending increase from 2013 to 2023 in Medicare Part D?","dataset":"medicare-partd"},{"question":"How have total Part D claims and total spending for generic drugs changed from 2013 to 2023?","dataset":"medicare-partd"},{"question":"Which specialties have the highest total Medicare Part B spending in 2023?","dataset":"medicare"}]
---

Part D brand-name drugs cost **$80.9 billion** in 2013. By 2023, the figure was **$212.7 billion**, an increase of $131.8 billion. Over the same stretch, brand claims moved from 1.19 billion to 1.39 billion, a rise of about 17%. Spending grew by 163%.

Those two numbers don't seem to belong together. The gap between them is price, and it's where nearly all of the growth sits.

## Claims barely moved. Cost per claim doubled.

Brand claims climbed gradually through 2018, reaching 1,297,466,474, then went flat. They stood at 1,291,283,853 in 2021, slightly below the 2018 level. Meanwhile brand spending kept climbing, from $125.8 billion in 2018 to $164.2 billion in 2021. That's a 30.5% increase in cost across three years with no net gain in claims.

The cost-per-claim series explains it. A brand claim averaged **$68.11** in 2013 and **$152.62** in 2023, up 124%. The increase was steady, not a one-time jump: $76.64 in 2014, $96.98 in 2018, $127.18 in 2021. Every year in the series is higher than the one before it.

For Part D, this means the same prescription-counting exercise that shows a stable or shrinking pool of brand fills still produces a bill that grows every year. Utilization is not the lever that's moving the program's brand costs.

## Price effect explains three-quarters of the increase

Decomposing the 2013 to 2023 change makes the split explicit. Price effect, the change in cost per claim applied to 2013 volume, accounts for **$100.4 billion**, or **76.2%** of the total increase. Volume effect, the change in claims at 2013 prices, accounts for $14.0 billion, or 10.6%. The interaction of the two (more claims at higher prices) adds $17.4 billion, or 13.2%.

Put differently: if brand claim volume had stayed exactly where it was in 2013, brand spending would still have grown by roughly $100 billion. If prices had stayed where they were and volume grew as it did, the increase would have been about $14 billion.

The interaction term matters too. Its $17.4 billion is spending that exists only because volume grew while prices did. Even the volume-driven growth was amplified by higher per-claim costs.

## The drugs behind the curve

Among brands with at least 10,000 claims in both years, the largest dollar increases in cost per claim cluster in oncology, multiple sclerosis, and autoimmune disease.

Revlimid's cost per claim rose from $8,759.37 to $17,857.02, an increase of $9,097.65 (103.9%). It's the largest absolute rise on the list, and its claims grew too, from 134,928 to 192,504, so the drug's rising price applied to a larger base.

Xtandi shows the pattern at its most extreme. Claims grew from 17,141 to 165,326, nearly tenfold, while cost per claim rose 73%, from $7,830.14 to $13,549.43. This is volume and price rising together, the combination that feeds the interaction effect.

Humira runs the other direction on volume. Its cost per claim rose 181.3%, from $2,898.74 to $8,155.56, while its claims fell from 279,776 to 17,076. A brand can lose most of its claims and still post a steep price increase on the ones that remain. Declining claims for a single product don't signal falling spending when the product's per-claim cost is moving up this quickly.

The largest percentage change belongs to a much cheaper drug. Pennsaid's cost per claim went from $279.96 to $3,208.94, up 1,046.2%. In dollar terms it's a smaller story than Revlimid, but it shows the price curve isn't limited to specialty oncology products.

## What the 2021 dip leaves unresolved

Brand claims fell slightly through 2021 before rising to 1,393,568,104 in 2023, a gain of about 102 million claims in two years. The cost curve didn't pause for either movement. Why volume turned upward after years of flat claims is a question the cost data can't answer, and it determines whether the volume effect stays small or starts to matter.
