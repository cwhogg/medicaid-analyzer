---
title: "Medicare Pays the Same Doctor Twice as Much to Do a Service in a Hospital"
type: blog-post
targetKeywords: ["Medicare site of service","facility vs office Medicare payment","hospital outpatient Medicare cost","Medicare payment differences","site-neutral payment"]
contentGap: "Site-of-service payment gaps are discussed in policy circles but rarely shown with trend data across the most common procedures."
date: "2027-01-01T14:01:35.152Z"
description: "For identical procedures, Medicare's average payment differs sharply depending on whether it was performed in a facility or an office, and the mix has shifted over the decade. Policy watchers and patients should care because site of service quietly inflates both Medicare spending and beneficiary cost-sharing. The tension is that a shift toward facility billing may raise costs without any change in the care the patient receives."
ideaName: "Open Health Data Hub"
status: published
wordCount: 873
canonicalUrl: "https://www.openhealthdatahub.com/blog/medicare-pays-the-same-doctor-twice-as-much-to-do-a-service-in-a-hospital"
followUps: [{"question":"Which specialties had the largest drop in facility share of Medicare payments between 2013 and 2023?","dataset":"medicare"},{"question":"What were total Medicare payments for code 99214 each year from 2013 to 2023?","dataset":"medicare"},{"question":"Which states have the highest share of Medicare physician payments billed in a facility setting in 2023?","dataset":"medicare"}]
---

The title of this piece overstates what the 2023 data shows. Medicare does pay more in one setting for many of the highest-volume services, but the gap is usually closer to 20 to 25 percent than 100 percent, and for some codes it runs the other way. The real story is where that gap appears, where it doesn't, and what it means for the way Medicare dollars are moving.

## The office pays more for the same visit

Start with the two workhorse codes. Code 99214, the established patient visit of 30 to 39 minutes, paid **$84.26** per service in an office and $66.59 in a facility. Code 99213, the 20 to 29 minute version, paid $59.70 in the office and $44.71 in a facility.

That's the reverse of what most people assume. The intuition behind "hospitals cost more" is that a facility bills more for the same care. On the physician fee line of the Medicare ledger, the opposite holds: the office rate is higher because the doctor's payment there is meant to cover the practice's own overhead, while in a facility the hospital bills separately for the building, staff, and equipment.

For patients, the physician line is only part of the bill. A visit billed from a hospital outpatient department carries a lower professional payment but usually adds a facility charge that doesn't appear in this data. The office looks pricier here because this dataset captures only half of what a hospital-based visit costs.

## Where the gap is largest, and where it flips

The widest spreads show up in services that rely on equipment and technical work. Code 88305, a tissue pathology exam of intermediate complexity, averaged **$44.04** in the office versus $28.04 in a facility, a difference of $16. Code 17003, destruction of precancerous skin growths, paid $4.72 in the office and $1.43 in a facility.

Not every code follows the pattern. Hospital-care codes flip it. Code 99233 (subsequent hospital care, at least 50 minutes) averaged $93.62 in the facility setting against $86.78 in the office. Code 99232 paid $61.60 in a facility and $57.52 in the office. But these codes describe inpatient rounding. Nearly all of their volume happens in a facility, and the office figures rest on a few thousand services against more than 21 million in the facility.

Many of the top-volume codes show almost no difference at all. Lab tests such as 80053 (comprehensive blood chemistry) paid $10.34 in a facility and $10.33 in the office. Complete blood counts (85025) paid $7.60 and $7.59. Those lab services are paid on a fee schedule that doesn't vary with location. The setting premium, where it exists, is concentrated in visits and procedures where the physician fee schedule splits payment into separate facility and non-facility rates.

The practical consequence: the setting gap isn't a general feature of Medicare payment. It's a feature of a specific slice of codes, and those happen to be the high-volume evaluation and management visits that drive a large share of total spending.

## The facility share is falling anyway

If facility care were the growth engine, its share of payments would be rising. It has fallen steadily. Facility payments accounted for **38.29%** of total Medicare payment in 2013 and 30.46% in 2023, a decline of about eight percentage points.

The dollar amounts explain why. Facility payments were $29.4 billion in 2013 and $28.5 billion in 2023, a slight decline. Total payments rose from $76.8 billion to $93.7 billion over the same period. Essentially all of the growth in Medicare payment over the decade landed outside the facility setting.

The share fell in nearly every year. It dropped from 35.29% in 2019 to 34.23% in 2020, then to 31.35% in 2021, the largest one-year fall in the series, and has held near 31% since. Facility payments did not return to their 2019 level of $31.6 billion in any later year.

A shrinking facility share, combined with a higher office rate for common visits, means the mix of where care is billed and the rate schedule are moving in the same direction. The data here can't separate how much of the decline comes from services shifting to offices versus the payment rates themselves, and that is the open question for anyone building a model of future Medicare spending.

## A few specialties moving the other way

Against the overall decline, some specialties increased their reliance on facility billing. Hematology had the largest increase, with its facility share rising from 17.4% to **22%**, a gain of 4.6 percentage points. Surgical oncology went from 54.5% to 58.1%, and nephrology from 37.6% to 40.8%.

These are small moves, and several of the affected specialties are small in payment terms. Hematology's total 2023 payment was about $95.5 million, a rounding error against the $93.7 billion total. Nephrology, at roughly $1.27 billion, is a more meaningful case. The pattern is consistent with the overall decline being broad, with a handful of specialties bucking it.

The assumption that Medicare pays a doctor double in a hospital doesn't hold up in the 2023 physician payment data. For the visits that make up the bulk of volume, the office rate is higher, and the money has been moving toward offices for a decade.
