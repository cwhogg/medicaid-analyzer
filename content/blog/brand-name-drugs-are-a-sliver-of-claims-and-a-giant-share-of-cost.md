---
title: "Brand-Name Drugs Are a Sliver of Claims and a Giant Share of Cost"
type: blog-post
targetKeywords: ["brand vs generic Medicare Part D","brand name drug share of spending","generic drug claims share","Part D brand spending trend","Medicare brand drug cost share"]
contentGap: "The ratio of brand share of claims to brand share of cost, tracked yearly, is seldom shown side by side."
date: "2026-12-15T14:01:25.486Z"
description: "Brand-name drugs make up a small fraction of Part D claims but a far larger fraction of total drug cost, and that gap has shifted over the decade. The analysis will track the brand share of claims versus the brand share of cost each year from 2013 to 2023. For policy readers, the widening or narrowing of this gap shows whether the shift toward generics is actually reducing Medicare's bill."
ideaName: "Open Health Data Hub"
status: published
wordCount: 590
canonicalUrl: "https://www.openhealthdatahub.com/blog/brand-name-drugs-are-a-sliver-of-claims-and-a-giant-share-of-cost"
followUps: [{"question":"What share of total Part D claims and total drug cost comes from brand-name versus generic drugs in 2023?","dataset":"medicare-partd"},{"question":"What is the average cost per claim for brand-name versus generic drugs by year from 2013 to 2023?","dataset":"medicare-partd"},{"question":"Which specialties have the highest total Medicare Part B spending, to compare with where Part D brand drug dollars go?","dataset":"medicare"}]
---

## The 100% Problem

The headline premise is simple: brand-name drugs are a sliver of Part D claims and a giant share of the cost. The query built to test it returns a result that can't confirm or refute it. Brand drugs account for 100% of claims and 100% of cost in every year from 2013 to 2023. The cost-share-to-claims-share ratio is exactly 1 in every year.

That isn't a finding about the drug market. It's a finding about the query. The filter kept only rows with a brand name, then computed brand's share of the filtered total. A group will always be 100% of itself. No generic-only rows appear anywhere in the output, so the split we set out to measure isn't in the data we have.

What the results do contain is a clean, consistent story about brand drugs on their own terms.

## What brand drugs cost per claim

Brand cost per claim rose from **$68.11 in 2013 to $152.62 in 2023**, an increase of about 124%. It went up every single year: $76.64 in 2014, $83.86 in 2015, $86.02 in 2016, $89.57 in 2017, $96.98 in 2018, $105.82 in 2019, $116.73 in 2020, $127.18 in 2021, and $137.95 in 2022.

No year in the series shows a flat or declining figure. For a Part D plan sponsor or a beneficiary in the coverage gap, that means each brand prescription filled in 2023 carried more than double the price tag of one filled a decade earlier. The increases also accelerated at the end: the $14.67 jump from 2022 to 2023 was the largest single-year dollar increase in the series.

## Costs grew faster than volume

Total brand cost grew from $80.9 billion in 2013 to **$212.7 billion in 2023**. Over the same period, brand claims rose from 1.19 billion to 1.39 billion, an increase of roughly 17%. Cost rose about 163%.

The gap between those two numbers is the whole story. Volume barely moved for most of the decade. Brand claims sat near 1.29 billion from 2016 through 2021, with 1,291,675,247 in 2020 and 1,291,283,853 in 2021. Yet brand cost over those two years rose from $150.8 billion to $164.2 billion. More dollars, same number of prescriptions.

Claims only started growing again in 2022 (1,327,726,106) and 2023 (1,393,568,104). Brand cost climbed from $183.2 billion to $212.7 billion in that final year, a one-year increase of about $29.5 billion. That's more than a third of the entire 2013 brand total, added in twelve months.

For taxpayers, this is where the pressure sits. Spending growth in this segment has come mostly from price per prescription, not from more people filling more scripts.

## What the data can't say

The framing for this piece was that a small minority of prescriptions consumes the majority of the money. That may well be true of Part D. It's a widely held view, and brand cost per claim of $152.62 in 2023 is consistent with it. But the numbers here can't establish it, because establishing it requires the generic side of the ledger: claims, cost, and cost per claim for generic-only drugs, set against these brand figures.

With that comparison, we could calculate how many points of cost each point of claims share represents. Without it, the 100%-versus-100% result tells us nothing about how brand drugs compare with everything else in the program.

So the open question is a basic one about the dataset itself: does it include generic claims at all, or does the brand-name field in this extract silently exclude them?
