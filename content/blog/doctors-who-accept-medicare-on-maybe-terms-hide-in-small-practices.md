---
title: "Doctors Who Accept Medicare on 'Maybe' Terms Hide in Small Practices"
type: blog-post
targetKeywords: ["Medicare assignment explained","accepts Medicare assignment","individual vs group assignment","Medicare provider acceptance","may accept Medicare"]
contentGap: "Prior treatments look at assignment by specialty, not at conflicts between a clinician's individual and group assignment flags."
date: "2026-12-30T14:01:28.375Z"
description: "The directory separates clinicians who always accept Medicare assignment from those marked 'may accept,' and the individual and group flags don't always agree. Cross-tabbing ind_assgn against grp_assgn and against practice size will reveal whether the uncertainty lives in solo practices or large groups. Patients and advocates should care because a mismatch between individual and group status means the terms you get can depend on where the clinician happens to be billing. The unresolved question is how many clinicians quietly hold two different answers."
ideaName: "Open Health Data Hub"
status: published
wordCount: 641
canonicalUrl: "https://www.openhealthdatahub.com/blog/doctors-who-accept-medicare-on-maybe-terms-hide-in-small-practices"
followUps: [{"question":"What is the percentage of clinicians marked 'May accept' for Medicare assignment by specialty, for the top 20 specialties by clinician count?","dataset":"dac"},{"question":"Among clinicians marked 'Yes' individually but in a group marked 'May accept', which 15 specialties have the most clinicians?","dataset":"dac"},{"question":"Which 15 specialties had the highest total Medicare Part B spending in 2023?","dataset":"medicare"}]
---

Medicare's Provider Data Catalog lets you check whether a clinician accepts assignment, meaning the doctor agrees to take the Medicare-approved amount as full payment. The catch is that the answer can differ depending on which record you read. A clinician's individual listing can say "Yes" while the group practice listing says only "May accept."

That mismatch is not rare. It affects **9.01%** of clinicians in the directory.

## The mismatch runs in one direction

Most clinicians are straightforward. Of those in the directory, 1,261,855 (85.34%) are marked "Yes" at both the individual and group level. Another 97,169 (6.57%) are "May accept" at both levels. Those two groups are internally consistent, and together they cover about 92% of clinicians.

The remaining records disagree, and they disagree asymmetrically. 133,202 clinicians (9.01%) are "Yes" individually but sit in a group listed only as "May accept." The reverse case, individual "May accept" inside a group marked "Yes," covers just 9,743 clinicians (0.66%).

That is a ratio of roughly 14 to 1. If the two fields were noisy and uncorrelated, you'd expect mismatches to split more evenly. Instead, the pattern says the individual commitment is usually firmer than the group's. For a patient, that means a group-level "May accept" tells you less than the clinician's own record does. For an analyst building a network adequacy measure from group-level flags, it means undercounting clinicians who have affirmatively said yes.

## Geography adds a second layer of ambiguity

The share of clinicians marked "May accept" individually averages 6.58% nationally, but the spread by state is wide. The Virgin Islands tops the list at **18.55%** (64 of 345 clinicians), 11.97 percentage points above the national figure. The territory is small, so the number rests on a modest base, but the gap is large by any standard.

Maryland is the more consequential outlier. **14.15%** of its clinicians (4,824 of 34,093) carry the "May accept" marking, 7.57 points above the national average. Maryland is no territory with a few hundred clinicians. It has a deep, well-staffed system, and still more than one in seven clinicians is listed on equivocal terms.

New York follows at 10.5% (10,909 of 103,886), 3.92 points above average. Because New York's clinician count is so large, its raw total of "May accept" clinicians is the biggest of any state in the list we examined, ahead of California's 10,130 (7.59%) and Texas's 8,413 (8.27%).

This matters because rates and counts tell different stories. California's share sits only 1.01 points above the national average, yet its raw count of equivocal listings is nearly as high as New York's. A patient in California is more likely to meet a "May accept" clinician than a Marylander in absolute terms of volume, even though the Maryland rate is nearly double.

## What the pattern suggests about where to look

The mismatch cases deserve the closest attention. A clinician who says "Yes" individually but belongs to a "May accept" group is, on the directory's own terms, taking assignment while the practice hedges. In billing terms, the group-level field may describe an organization where some clinicians accept assignment and others don't, or where acceptance depends on the service or payer arrangement.

For researchers, this complicates a common shortcut. Analyses that use the group flag as a proxy for individual behavior will misclassify roughly 133,000 clinicians. Analyses that use the individual flag will miss whatever the group-level hedging is trying to communicate.

For patients, the practical advice is blunt: neither field is a guarantee. A "Yes" is stronger than a "May accept," but a clinician's "Yes" can still sit inside a group that won't commit.

The directory doesn't say why 133,202 clinicians sit in groups that decline to say "Yes" on their behalf. Whether those groups are mostly small practices with mixed billing arrangements is the question the mismatch raises and the data can't answer.
