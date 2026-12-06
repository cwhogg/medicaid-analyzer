---
title: "Undiagnosed Diabetes Is Hiding in Adults Who Think They're Fine"
type: blog-post
targetKeywords: ["undiagnosed diabetes","HbA1c screening","NHANES diabetes prevalence","diabetes awareness gap","prediabetes statistics"]
contentGap: "Most coverage reports diagnosed diabetes only; few show the lab-versus-self-report gap broken out by race, age, and insurance coverage."
date: "2026-12-06T14:01:35.814Z"
description: "NHANES pairs a doctor-diagnosis question with an actual HbA1c blood draw, so we can compare who says they have diabetes against who actually does. The share of adults with elevated blood sugar who were never told, and who they are by age, race, and insurance status, may surprise even clinicians. Journalists covering screening policy should ask why a simple lab test is still missing so many people."
ideaName: "Open Health Data Hub"
status: published
wordCount: 711
canonicalUrl: "https://www.openhealthdatahub.com/blog/undiagnosed-diabetes-is-hiding-in-adults-who-think-they-re-fine"
followUps: [{"question":"What percentage of adults with diabetes (HbA1c >= 6.5%) have never been diagnosed, by age group?","dataset":"nhanes"},{"question":"What percentage of adults with HbA1c between 5.7 and 6.4 report never being told they have prediabetes, by income level?","dataset":"nhanes"},{"question":"How has the weighted prevalence of diabetes changed by age group from 2014 to 2024?","dataset":"brfss"}]
---

Two numbers sit side by side in the latest NHANES data and don't seem to belong together. Among insured adults with diabetes, **13.9%** have never been diagnosed. Among uninsured adults with diabetes, **37.2%** haven't.

That's a gap of more than 23 percentage points, and it points to who gets missed when diabetes screening depends on a visit to a clinic.

## The insurance divide

The uninsured group is small. Only 66 adults with diabetes appear among 668 uninsured respondents, so the estimate carries wide uncertainty. Still, the direction is hard to dismiss. The insured group is far larger (1,151 adults with diabetes in a sample of 7,107), and its undiagnosed share is less than two-fifths of the uninsured figure.

In practical terms, an uninsured adult with diabetes is roughly 2.7 times as likely as an insured one to be living with the condition without knowing it. Undiagnosed diabetes means no medication, no glucose monitoring, and no early intervention on the complications that drive costs later: kidney disease, vision loss, neuropathy. Those costs don't disappear when the diagnosis is missed. They arrive in emergency departments and hospital admissions, often at a more advanced stage.

The open question is how much of the gap would survive adjustment for age, income, and access to care. This analysis doesn't make those adjustments. What it shows is the raw exposure: people without coverage are the ones whose diabetes goes unlabeled.

## Race and ethnicity: the pattern isn't what you'd guess

The undiagnosed share varies widely across groups, and the ordering is not the one most people would predict.

| Group | Undiagnosed share of diabetes | Adults with diabetes (n) |
|---|---|---|
| Mexican American | 25.6% | 108 |
| Non-Hispanic Asian | 23.3% | 60 |
| Non-Hispanic Black | 16.2% | 217 |
| Non-Hispanic White | 14.4% | 616 |
| Other Hispanic | 12.5% | 126 |
| Other/Multi-Racial | 4.5% | 90 |

Mexican American adults have the highest undiagnosed share at 25.6%, roughly 11 points above Non-Hispanic White adults (14.4%). Non-Hispanic Asian adults follow at 23.3%, though that estimate rests on only 60 adults with diabetes. Non-Hispanic Black adults sit at 16.2%, closer to the White figure than to the top of the range.

At the other end, Other/Multi-Racial adults show just 4.5% undiagnosed. The spread from top to bottom, 25.6% versus 4.5%, is more than fivefold. Several of these subgroups are small, so individual estimates will move with more data. But the Mexican American and Asian results stand out for a practical reason: standard screening rules keyed to body weight can understate risk in groups that develop diabetes at lower BMI. A category-wide undiagnosed rate hides who is being passed over.

## The prediabetes blind spot

Diabetes is only half the picture. Among 1,281 adults whose HbA1c falls between 5.7 and 6.4, the range associated with prediabetes, **73.1%** report never being told they have it.

Nearly three in four people in the prediabetic range don't know it. This is the group where lifestyle changes and, in some cases, medication can delay or prevent progression to type 2 diabetes. A missed prediabetes diagnosis forfeits the cheapest intervention point in the whole disease course.

It also shows that the undiagnosed diabetes problem starts earlier than the diabetes threshold. A population in which most people at the prediabetic line carry no label will keep feeding the undiagnosed pool as those glucose levels climb.

## What a blood test changes

The reclassification effect is the central issue. A single routine HbA1c measurement moves people from "reports no diabetes" into either the prediabetes or diabetes category. The people it moves are concentrated among the uninsured and in specific racial and ethnic groups, the same populations least likely to encounter opportunistic screening in a doctor's office.

For analysts building prevalence models, self-reported diagnosis understates the true burden, and by different amounts in different groups. A 37.2% undiagnosed share among the uninsured implies that any estimate based on diagnosed cases alone misses more than a third of diabetes in that population, against about one in seven among the insured.

Whether the uninsured gap holds after accounting for age and income remains untested here, and 66 cases is a thin base for a number this large.
