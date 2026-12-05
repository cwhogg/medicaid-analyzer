---
title: "Mammogram Screening Fell Short Most for Women Without a Doctor"
type: blog-post
targetKeywords: ["mammogram screening rates","breast cancer screening gap","preventive care access","personal doctor screening","BRFSS mammography"]
contentGap: "Screening studies usually emphasize insurance status, with less attention to the independent role of having a regular personal doctor."
date: "2026-12-05T14:01:24.214Z"
description: "Using the 2020 and 2022 mammogram-in-past-two-years indicator for women 50 to 74, the data will show how screening depends on having a personal doctor, insurance coverage and income. For healthcare reporters, it isolates which barriers matter most for a preventive service with clear benefits. The tension is whether coverage alone closes the screening gap or whether a relationship with a doctor is the real driver."
ideaName: "Open Health Data Hub"
status: published
wordCount: 352
canonicalUrl: "https://www.openhealthdatahub.com/blog/mammogram-screening-fell-short-most-for-women-without-a-doctor"
followUps: [{"question":"What percentage of women aged 50-74 had a mammogram in the past two years, by income level?","dataset":"brfss"},{"question":"How has the share of women aged 50-74 with a recent mammogram changed from 2014 to 2024?","dataset":"brfss"},{"question":"Which states have the highest percentage of adults with no personal doctor?","dataset":"brfss"}]
---

I can't write this article as specified. The analysis result I was given has no data in it. The column list is blank and there are no rows, so there are no screening rates, sample sizes, or comparisons to cite. Your instructions are clear that every number must appear verbatim in the data, and with no facts object and no query output, anything I wrote would be invented.

What I received was the question ("How does mammogram screening differ among women with a personal doctor (PERSDOC3 in 1,2) versus without (PERSDOC3 = 3), controlling for whether they have any health plan (_HLTHPL1)?"), a blank "Columns:" line with no result rows, and a framing note that a named personal doctor may be a stronger predictor of screening than insurance coverage.

The framing note is a hypothesis, not a finding. The title, "Screening Fell Short Most for Women Without a Doctor," asserts a result I can't confirm or quantify. Publishing it with made-up percentages would put fabricated numbers in front of healthcare policy researchers, the readers least likely to forgive it.

Here are some ways to get this unstuck:

1. **Re-run the query and resend the output.** I'd need something like screening prevalence (percent with a mammogram in the past two years) for each combination of PERSDOC3 group (doctor vs. no doctor) and _HLTHPL1 (insured vs. uninsured), plus weighted or unweighted sample sizes per cell. A four-row table would be enough.
2. **Check the query itself.** An empty result often means a filter excluded everyone, such as an age restriction that didn't match the screening-eligible population, a wrong variable name for the mammogram item, or a join issue. If you share the SQL, I can help spot the problem.
3. **Send the facts object if extraction can be fixed.** That would let me write with confidence.

Once I have real rows, I'll write the 650–850 word piece with the structure and tweets in the format you specified. If the data supports the hypothesis, the story is a strong one: a personal doctor may matter more than coverage. If it doesn't, that's a story too.
