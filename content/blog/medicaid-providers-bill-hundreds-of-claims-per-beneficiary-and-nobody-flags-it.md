---
title: "Medicaid Providers Bill Hundreds of Claims Per Beneficiary and Nobody Flags It"
type: blog-post
targetKeywords: ["Medicaid claims per beneficiary","Medicaid billing outliers","provider billing intensity","Medicaid fraud detection data","service intensity analysis"]
contentGap: "Existing analyses rank providers by total dollars, ignoring the claims-per-patient ratio that separates high volume from high intensity."
date: "2026-12-31T14:01:38.421Z"
description: "Dividing total claims by unique beneficiaries per provider and procedure exposes enormous variation in service intensity, from one visit per patient to hundreds a month. Policy analysts and fraud-focused journalists should care because extreme claims-per-beneficiary ratios are the cleanest outlier signal in this dataset. The open question is which of these ratios are legitimate continuous services, such as personal care per 15 minutes, and which are billing anomalies."
ideaName: "Open Health Data Hub"
status: published
wordCount: 895
canonicalUrl: "https://www.openhealthdatahub.com/blog/medicaid-providers-bill-hundreds-of-claims-per-beneficiary-and-nobody-flags-it"
followUps: [{"question":"For HCPCS H2015, what are the median and 99th percentile claims per beneficiary by state for providers with at least 50 beneficiaries?","dataset":"medicaid"},{"question":"Which 15 providers have the highest total Medicaid payments for HCPCS H0019 across all years?","dataset":"medicaid"},{"question":"Which states have the highest total Medicaid spending on HCPCS T1019 personal care services?","dataset":"medicaid"}]
---

The top row of the Medicaid billing data looks like a typo. The City of New York billed 893,751 claims under HCPCS 92508 (group speech-language treatment) in 2023, with a peak monthly count of 165 beneficiaries. That's a claims-per-beneficiary ratio of **5,416.67**. Nobody sees 5,400 group speech sessions per child and calls it ordinary care.

But the ratio is probably not fraud, and that's the problem. It's a measurement artifact that makes raw intensity screens close to useless for some codes and potentially informative for others. Sorting out which is which is the whole job.

## The top of the list is mostly a units problem

The highest ratios cluster around a few code types. Of the 20 provider-code pairs with the highest ratios (minimum 50 beneficiaries), most are behavioral health, substance use, or home-based service codes. Several are billed in 15-minute increments or per diem.

Take Southern Home Care Services in Georgia, billing T1019 (personal care, per 15 minutes). It logged 272,788 claims against a peak of 91 monthly beneficiaries, a ratio of 2,997.67 and **$22.9 million** in payments. Integrated Home Care Services in Florida billed 285,684 T1019 claims against 99 beneficiaries (2,885.7), for $21.1 million. Divide those claims across a year and you get roughly 250 to 270 claims per beneficiary per month. At 15 minutes each, that's a few hours of daily attendant care, which is plausible for someone with serious functional limitations.

The denominator matters too. The ratio here divides annual claims by peak monthly beneficiaries, not by unique beneficiaries across the year. Any provider with turnover will look more intense than it is. A caseload that rotates through 400 people but never exceeds 91 in a single month gets credited with an inflated ratio.

For the screens analysts build, this is the practical lesson. A claims-per-beneficiary threshold applied across all codes would flag hundreds of legitimate home care and behavioral health providers while saying little about whether any single claim was appropriate.

## Government entities dominate, and that tells you something else

Several of the highest-ratio billers are public agencies, not small private practices. The Los Angeles County Department of Mental Health billed 660,079 claims for H2017 (psychosocial rehabilitation, per 15 minutes) with 511 peak beneficiaries, a ratio of 1,291.74 and **$168.5 million** in payments. Los Angeles County's Department of Public Health appears three times (H0020, H0019, H0005), and its H0019 line alone paid $102.2 million. San Diego County appears twice.

School districts show up as well. Albuquerque Public Schools and Mesa Unified both bill 92508 at ratios of 1,516.08 and 1,307.42. Group speech therapy in a school setting is delivered daily, to rosters of students, in sessions that can each generate a claim per child. That makes high ratios structural.

For a reviewer, the finding cuts both ways. These are large, identifiable, accountable institutions, which lowers one kind of risk. But a single H0019 line paying $102 million is exactly where a billing error or a coding convention would matter most in dollar terms, and the ratio alone can't distinguish the two.

## Within a code, the tails separate signal from noise

Peer comparison is the better lens. For the ten highest-spending codes, the gap between a typical provider and the 99th percentile varies enormously.

| HCPCS | Description | Median ratio | P99 ratio | P99/median |
|---|---|---|---|---|
| T1019 | Personal care, 15 min | 17.74 | 39.65 | 2.23 |
| T2016 | Habilitation residential, per diem | 25.12 | 42.31 | 1.68 |
| 99213 | Office visit, low | 1.11 | 2.14 | 1.93 |
| 99284 | ED visit, moderate | 1.05 | 1.62 | 1.55 |
| T1015 | Clinic service | 1.22 | 9.17 | 7.52 |
| H2016 | Community support, per diem | 6.51 | 35.82 | 5.50 |
| H2015 | Community support, 15 min | 3.77 | 56.48 | 14.96 |

Codes like 99213, 99214, 99283, and 99284 are tightly bounded: the 99th-percentile provider bills under twice the median, or just over it. There, a ratio far above the code's own distribution would be a real anomaly. T1019 and T2016 are also compressed (P99 at 2.23 and 1.68 times the median), which is notable given T1019 carries **$122.7 billion** in spending across 9,780 providers.

The wide codes are the ones to watch. H2015 has a median of 3.77 and a 99th percentile of 56.48, a spread of 14.96 times, across 3,908 providers and $16.5 billion. T1015 shows 7.52 times. A provider at 50 claims per beneficiary on H2015 is behaving unlike its peers by an order of magnitude. A provider at 50 on T1019 would be well past the 99th percentile of 39.65. The same number means different things depending on the code.

## What a usable screen looks like

The top-20 list and the percentile table point to the same method: rank providers within a code, not across codes. A 5,416 ratio on a group therapy code billed per child per session is a data-structure question. A provider at the 99.9th percentile of a code whose P99 is only 1.6 times its median is a case file.

Still unresolved: the 15-minute and per diem codes where the spread is widest, H2015 above all, hold billions of dollars in spending, and the data in hand doesn't say how many of those tail providers have ever been reviewed.
