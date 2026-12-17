---
title: "Medicaid's Maternity Billing Shows Where Postpartum Care Falls Off a Cliff"
type: blog-post
targetKeywords: ["Medicaid postpartum care","maternal health Medicaid","postpartum visit billing","maternity care spending by state","maternal mortality access"]
contentGap: "Maternal health coverage focuses on delivery rates and mortality, not on whether postpartum follow-up is actually being billed state by state."
date: "2026-12-17T14:01:37.238Z"
description: "Postpartum visit and delivery-related professional codes reveal how much of Medicaid maternity spending goes to the birth itself versus follow-up care afterward. A health reporter should care because Medicaid pays for roughly four in ten U.S. births and postpartum complications are a major driver of maternal death. The open question is which states pay for the follow-up visits that catch hypertension, depression, and bleeding early."
ideaName: "Open Health Data Hub"
status: published
wordCount: 833
canonicalUrl: "https://www.openhealthdatahub.com/blog/medicaid-s-maternity-billing-shows-where-postpartum-care-falls-off-a-cliff"
followUps: [{"question":"How have total Medicaid claims and spending for global obstetric package codes 59400 and 59510 changed from 2018 to 2023?","dataset":"medicaid"},{"question":"Which 15 states had the most Medicaid claims billed under postpartum code 59430 in 2023?","dataset":"medicaid"},{"question":"What percentage of adult women reported depression in each BRFSS survey year from 2014 to 2024?","dataset":"brfss"}]
---

Nationally, Medicaid billing for postpartum care code 59430 grew from $6.3 million in 2018 to $15.1 million in 2023. Over the same stretch, spending on the delivery professional codes barely changed: $143.2 million in 2018, $137.6 million in 2023. The postpartum line more than doubled, but it still equals about 11% of delivery spending in 2023.

That gap is the story. Medicaid pays for the birth. The follow-up, where it gets billed at all, is a fraction of the price tag.

## The national trend: postpartum billing grew, delivery billing didn't

Postpartum claims under 59430 rose from 90,981 in 2018 to 177,298 in 2023, an increase of 95%. Delivery professional claims moved from 185,320 to 193,292, up about 4%. The ratio of postpartum claims to delivery claims went from roughly 0.49 to roughly 0.92 over those six years.

On paper, that looks like progress toward a visit for nearly every birth. But 2023 postpartum spending of **$15,094,144** is flat against 2022's $15,115,676, and the claim count rose only about 3.5% (171,264 to 177,298). The rapid growth of 2020 to 2021, when claims jumped from 107,242 to 154,212, has leveled off.

For a mother, a billed 59430 claim is the visit that checks blood pressure, screens for depression, and addresses contraception. A ratio under 1.0 means at least some deliveries have no matching billed visit. The data can't say which mothers are missing, only that the billing count never catches up to the delivery count.

## The state ratios don't describe a coherent system

Before reading the state-level ratios as a measure of care, note what they actually show. In 2023, Texas billed 59,089 postpartum claims against 14 delivery claims, a ratio of 4,220.6. Florida's ratio was 43.4, California's 31.3, Michigan's 19.7. At the other end, Oklahoma billed 14 postpartum claims against 1,287 deliveries (0.011), and Massachusetts billed 63 against 1,319 (0.048).

No health system produces those numbers. A state can't have 4,000 postpartum visits per delivery. These ratios reflect how states bundle claims, which codes they use, and how they report to the federal system. Many states pay for delivery and postpartum care as a single global package under codes like 59400 or 59510, so no separate 59430 claim ever appears. Others unbundle and bill each piece.

The 2023 extremes sit side by side:

| State | Postpartum claims | Delivery claims | Ratio |
|---|---|---|---|
| Texas | 59,089 | 14 | 4,220.6 |
| Florida | 22,375 | 515 | 43.4 |
| California | 37,652 | 1,202 | 31.3 |
| Tennessee | 5,843 | 4,018 | 1.45 |
| New York | 2,217 | 3,245 | 0.68 |
| North Carolina | 666 | 1,727 | 0.39 |
| Massachusetts | 63 | 1,319 | 0.048 |
| Oklahoma | 14 | 1,287 | 0.011 |

For anyone building a postpartum-access metric from claims data, this is a warning. A low ratio can mean mothers are missed or can mean the state bundles. A high ratio can mean generous follow-up or can mean deliveries are booked under codes outside this list. Ranking states on this number without knowing their billing rules would reward and penalize the wrong things.

## The largest states move in opposite directions

Among the ten largest Medicaid states, the 2019 to 2023 change in the ratio runs from -1.079 in Texas to +2.182 in Illinois. Texas went from 495 postpartum claims and 224 deliveries in 2019 (ratio 2.21) to 59,089 and 52,275 in 2023 (ratio 1.13). Both counts grew by two orders of magnitude, which points to a reporting change in Texas rather than a change in care.

Illinois moved the other way. Postpartum claims rose from 2,964 to 6,948, while delivery claims fell from 9,407 to 2,783, lifting the ratio from 0.315 to 2.497. Ohio's ratio rose from 0.865 to 2.602 as delivery claims dropped from 3,744 to 1,563. Pennsylvania went from zero postpartum claims in 2019 to 874 in 2023, a ratio of 1.128.

California, the biggest program at 14,652,304 enrollees, increased its ratio from 0.591 to 0.871, with postpartum claims up from 23,558 to 37,652. New York's fell from 0.875 to 0.542. North Carolina's dropped from 0.342 to 0.136, with postpartum claims falling from 2,422 to 666 while deliveries fell more slowly.

Georgia shows zero postpartum claims in both years, against 628 delivery claims in 2019 and 325 in 2023. For a state with 2,517,893 Medicaid enrollees, that is a complete absence of 59430 billing.

## What the billing record can and can't tell us

Medicaid's national numbers show postpartum billing doubling in value while delivery billing stays level. The state numbers show that this dataset can't be read as a clean count of visits. Different bundling rules, reporting changes, and gaps like Georgia's zeros mean the same code means different things in different places.

The one comparison that holds up is the national one: for every 100 delivery claims in 2023, there were 92 postpartum claims, up from 49 in 2018.
