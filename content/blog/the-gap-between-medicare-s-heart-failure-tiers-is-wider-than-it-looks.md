---
title: "The Gap Between Medicare's Heart Failure Tiers Is Wider Than It Looks"
type: blog-post
targetKeywords: ["MS-DRG severity tiers","MCC CC payment differences","Medicare severity coding trends","DRG tier shift"]
contentGap: "Existing analyses report DRG spending totals but rarely decompose a single condition family into its severity tiers over time."
date: "2026-12-28T14:01:35.554Z"
description: "MS-DRGs split conditions like heart failure into with-MCC, with-CC, and without-CC/MCC tiers, and the payment ratio between tiers should reveal how steeply Medicare rewards documented severity. Comparing the discharge mix across tiers over time shows whether hospitals are shifting patients into higher-paying tiers faster than patient populations plausibly change. Analysts should care because tier mix is where documentation intensity, not clinical reality, can move billions of dollars."
ideaName: "Open Health Data Hub"
status: published
wordCount: 674
canonicalUrl: "https://www.openhealthdatahub.com/blog/the-gap-between-medicare-s-heart-failure-tiers-is-wider-than-it-looks"
followUps: [{"question":"How did total Medicare payments and discharges for DRGs 291, 292 and 293 change each year from 2013 to 2023?","dataset":"medicare-inpatient"},{"question":"Which states had the highest share of heart failure discharges in DRG 291 (with MCC) in 2019?","dataset":"medicare-inpatient"},{"question":"Which specialties bill the most Medicare Part B spending, including cardiology, and how much does each specialty account for?","dataset":"medicare"}]
---

In 2013, 42.6% of Medicare heart failure and shock discharges carried the top severity designation, MCC. By 2019, that share was 81.5%. Over the same stretch, the cheapest tier, without CC/MCC, fell from 14.2% of discharges to 4.9% (by 2018). Those two curves moved in opposite directions, and the payment schedule attached to each tier did not move with them.

## A 2.34 ratio between the top and bottom tier

The payment gap is the reason the tier mix matters. Medicare paid an average of **$9,424** per discharge for heart failure with MCC (DRG 291), $6,124 with CC (DRG 292), and $4,035 without CC/MCC (DRG 293). That puts the top-to-bottom ratio at 2.34.

Pneumonia and COPD have steeper or flatter gradients, but heart failure's is the widest of the three families. Pneumonia's ratio is 2.27, running from $8,744 with MCC to $3,850 without. COPD's is 1.78, from $7,245 to $4,060.

| Family | With MCC | With CC | Without CC/MCC | Top-to-bottom ratio |
|---|---|---|---|---|
| Heart failure | $9,424 | $6,124 | $4,035 | 2.34 |
| Pneumonia | $8,744 | $5,695 | $3,850 | 2.27 |
| COPD | $7,245 | $5,626 | $4,060 | 1.78 |

A wide ratio raises the stakes of every classification decision. Move a discharge from the bottom tier to the top in heart failure and the payment more than doubles. For an analyst modeling spending, the tier mix is as consequential as the volume of admissions.

## The MCC tier nearly doubled its share

DRG 291 accounted for 191,247 discharges in 2013, or 42.6% of the family. By 2019 it accounted for 394,926 discharges, or 81.5%. The with-CC tier went the other way, falling from 193,813 discharges (43.2%) to 73,886 (15.2%).

The shift was not gradual. The MCC share rose by a few points a year through 2016: 44.8% in 2014, 48.2% in 2015, 55.6% in 2016. Then it jumped to **74.3%** in 2017, as DRG 291 discharges rose from 258,379 to 371,077. That single year added more than 18 percentage points, more than the previous three years combined. The with-CC tier fell from 164,326 discharges to 98,438 in the same year.

Consider what a 74.3% top-tier share means for the tier labels. When roughly three of every four heart failure discharges qualify as the most severe category, "with MCC" stops describing the complicated case and starts describing the typical one. The with-CC and without-CC/MCC tiers, once 57.4% of the family in 2013, shrank to a combined 25.7% in 2017 and 18.5% in 2019.

## What the fixed premium means for payers

The tier structure assumes a meaningful difference between the groups. Medicare pays $5,389 more for an MCC discharge than for one without CC/MCC ($9,424 minus $4,035). If the mix were stable, that premium would track genuine differences in patient severity.

The mix was not stable. With the share in the top tier nearly doubling, the average cost of a heart failure discharge to Medicare rises even if the underlying patient population looks the same on the way in. Whether the 2013 to 2019 shift reflects sicker patients, more thorough documentation, or both, the data can't say. What it does show is that the payment system's exposure to classification changed substantially while the per-tier rates stayed put.

The over-time view and the payment view are separate analyses, so the dollar figures above are averages across the full period, not year-specific rates. Even so, the structure is clear: a large price gap between tiers, and a patient mix that migrated toward the expensive end.

For researchers tracking spending, this is a reason to treat DRG tier shares as a variable in their own right. A flat discharge count paired with a rising MCC share is not flat spending.

The jump between 2016 and 2017 remains the sharpest feature in the series. A 55.6% share one year and a 74.3% share the next, in a condition whose underlying epidemiology does not change that fast, leaves open what changed in 2017: patient acuity, coding practices, or both.
