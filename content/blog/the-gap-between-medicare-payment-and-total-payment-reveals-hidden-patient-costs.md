---
title: "The Gap Between Medicare Payment and Total Payment Reveals Hidden Patient Costs"
type: blog-post
targetKeywords: ["Medicare cost sharing inpatient","beneficiary out-of-pocket hospital","Medicare Part A deductible","total payment vs Medicare payment","inpatient patient liability"]
contentGap: "Few analyses decompose total payment into Medicare and non-Medicare shares at the DRG-by-hospital level."
date: "2026-12-07T14:01:35.394Z"
description: "The difference between Avg_Tot_Pymt_Amt and Avg_Mdcr_Pymt_Amt approximates what beneficiaries and secondary payers owe, and it varies sharply by DRG and by hospital. Analysts should care because this share is a direct lens on cost-sharing exposure that is not visible in Medicare spending totals alone. What remains unclear is whether the sickest-case DRGs push the most cost onto patients, or whether the burden is driven by hospital-specific payment adjustments."
ideaName: "Open Health Data Hub"
status: published
wordCount: 605
canonicalUrl: "https://www.openhealthdatahub.com/blog/the-gap-between-medicare-payment-and-total-payment-reveals-hidden-patient-costs"
followUps: [{"question":"Which 15 DRGs had the largest average gap between total payment and Medicare payment per discharge in 2023?","dataset":"medicare-inpatient"},{"question":"How did the average total-payment minus Medicare-payment gap per discharge change each year from 2019 to 2023 by state for the 10 largest states?","dataset":"medicare-inpatient"},{"question":"Which specialties have the most clinicians in Hawaii, the state with the highest non-Medicare payment share?","dataset":"dac"}]
---

In 2013, the average Medicare inpatient discharge carried a payment gap of $1,856.68, the difference between what the hospital collected in total and what Medicare itself paid. By 2023, that gap was **$3,028.76**. Medicare's own payment per discharge grew 44.4% over the same decade, from $10,245.02 to $14,796.29. The gap grew 63.1%.

That's an 18.7 percentage point difference in growth rates. Whatever sits between Medicare's check and the hospital's total payment is expanding faster than the check itself.

## The non-Medicare slice is getting larger

The gap isn't a rounding error. Per discharge, it represents the portion of total payment that doesn't come from Medicare's program payment: deductibles, coinsurance, and other sources that these results can't separate. Because the data doesn't break the gap down by payer, we can't say how much lands on patients versus supplemental insurance. What we can say is that the share is rising in absolute and relative terms.

For anyone modeling patient cost exposure or payer mix, the implication is direct. A projection that scales non-Medicare payment in line with Medicare's 44.4% growth would understate the 2023 gap by a meaningful margin. The cost-sharing layer has its own, faster trajectory.

It also cuts against the usual framing. Cost-sharing tends to be discussed as a fixed deductible that resets each year. A flat charge can't produce a 63.1% increase in the average gap while Medicare's payment rose 44.4%. The pattern fits a layer that scales with the payment itself and with what each hospital bills.

## Hawaii and DC sit at the top, Washington at the bottom

The 2023 state figures show how much that layer varies. Among the 20 states in the results, **Hawaii had the highest non-Medicare share of total payment at 24.37%**, or $63,252,604 of $259,558,139 across 12 hospitals. DC ranked second at 24.04%, with $121,531,422 in non-Medicare payment out of $505,546,778.

Washington had the lowest share among the listed states at 18.03%: $297,818,607 of $1,651,398,320. That's a 6.3 percentage point spread between Hawaii and Washington, on the same Medicare benefit.

Put differently, roughly one dollar in four of total payment at Hawaii hospitals came from outside Medicare's program payment. In Washington, it was closer to one in five and a half. A patient's share of the bill, or their supplemental insurer's, depends partly on where the hospital is.

## Big states aren't immune

Scale doesn't flatten the variation. Illinois, with 115 hospitals and 223,982 discharges, posted a 21.19% non-Medicare share: $800,728,088 of $3,778,280,454 in total payment. New Jersey, with 63 hospitals and 172,827 discharges, came in at 18.15%. That's a 3.04 point difference between two large, hospital-dense states.

At Illinois's volume, those three points translate into hundreds of millions of dollars. The same Medicare payment in both states leaves a very different amount to be covered by someone else.

The state table also shows a cluster in the 20% to 21% range: Alabama (21.05%), Virginia (21.03%), West Virginia (20.98%), Vermont (20.9%), Ohio (20.63%) and Tennessee (20.42%). These states differ in size, region, and hospital count. Their shares don't.

## What the data can't tell us

The gap is a residual: total payment minus Medicare payment. These results don't split it into patient out-of-pocket costs, Medigap payouts, or other coverage. That's why the Hawaii and DC figures, 24.37% and 24.04%, remain unexplained. Both are the highest in the data, and nothing here says who is paying the difference.

The decade-long trend points the same way across the national average. Each discharge now carries $3,028.76 in payment from beyond Medicare's program payment, up from $1,856.68, and the figure is climbing faster than the benefit it sits on top of.
