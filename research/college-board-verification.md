# College Board verification · December 17, 2026

**For teachers planning a workshop.** The [2026–27 exam](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam) still uses Create. Use [Constellation Maker](../sketches/constellation-maker/) to practice tracing a list. Students must develop their own assessed work under the [student directions](https://apcentral.collegeboard.org/media/pdf/ap-csp-student-task-directions.pdf).

For [2027–28](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign), plan for the required AI labs and check that each student can use a district-approved tool with their own written prompts. A p5.js drawing or an ml5.js classifier alone cannot establish access. Check the final course description in spring 2027 before committing to a project design. The [language restriction](https://apcentral.collegeboard.org/help-center/what-changing-2028-29-about-programming-languages-used-ap-computer-science-principles) starts with 2028–29 submissions. College Board expects the list by summer 2027. JavaScript remains unconfirmed.

## December 10 audit

Scope: the local unit map, exam practice, framework comparison and README. Sources below are College Board publications retrieved for this check. Local corrections have not been pushed to the linked Claude documents. Project fit, pacing and suggested p5/ml5 implementations remain curriculum judgments, not College Board approvals.

## Sources checked

| Source | Relevant locations |
| --- | --- |
| [Current CED, effective fall 2023](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf) | Printed p. 15: practices; p. 21: Big Idea weights; Big Ideas 1–5: learning objectives; pp. 214–223: reference sheet |
| [Current exam page](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam) | Assessment Dates, Exam Format, written-response categories |
| [Current student handouts, effective fall 2023](https://apcentral.collegeboard.org/media/pdf/ap-csp-student-task-directions.pdf) | Printed pp. 1–5: submissions; p. 6: attribution/AI/PPR rules; pp. 8–11: practice, sources and assistance |
| [2026 released written-response prompts](https://apcentral.collegeboard.org/media/pdf/ap26-frq-computer-science-principles.pdf) | Questions 1 and 2(A–C) |
| [Redesign announcement](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign) | Course structure, AI tool/labs/project, assessment, audit and language timeline |
| [Fall 2027 preview framework](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-framework-effective-fall-2027.pdf) | Topics 1.6–1.7, 2.2–2.4, 3.1–3.2: pseudocode; 4.4–4.7 and 5.1–5.5: previously unread material |

Page numbers above are the printed page labels, not PDF viewer page numbers. The old `secure-media.collegeboard.org/apc/ap-csp-student-task-directions.pdf` resolves to the obsolete fall 2020 directions; it is not the current PPR-based task handout.

## Confirmed current assessment

The existing 70-question/120-minute multiple-choice section, 70% weighting, 57/5/8 question breakdown, and 30% Create/written-response weighting are correct. The written section is 60 minutes with two questions comprising four prompts. Students receive at least nine in-class hours for Create. The current exam page confirms May 14, 2027, Session 1, and final submission of all Create components by April 30 at 11:59 p.m. Eastern (8:59 p.m. Pacific).

The five listed Big Idea weights are correct. All LO identifiers used in the revised unit map exist in the current CED. Those identifiers are teaching targets, not evidence that the short project descriptions cover every essential-knowledge statement.

## Corrections made

- **Project count:** 15 entries, including the licensing thread, not 13. Pacing totals remain 110 project days + 12 Create days + 14 review days = 136, leaving 14 of the assumed 150 days. Eleven 50-minute work periods supply 550 minutes, exceeding the 540-minute minimum; the twelfth is the proposed introduction day.
- **Alignment:** added explicit string work for AAP-2.D, metadata for DAT-2.B, privacy discussion for IOC-2.A, and source acknowledgment for CRD-2.H. Heuristics belong to AAP-4.A; undecidability belongs to AAP-4.B. Added a reversible compression comparison because reducing color depth alone does not demonstrate lossless compression. Overflow in the light board is a simulated fixed-width limit.
- **Parallel question:** 80 processor-seconds divided by two processors gives a 40-second lower bound; the proposed allocation attains it. A 30-second job alone does not rule out a 30-second schedule.
- **Create guidance:** replaced the stale directions link, clarified input/list/procedure requirements, attribution, independent PPR/video preparation and submission limits. Removed the blanket library-attribution exemption. Distinguished a classroom practice sketch from a final assessed submission.
- **Written-response practice:** labeled the questions as released 2026 practice, not fixed 2027 prompts. Added a concrete loop-stop value. Negative `maxDist` correctly produces zero links, so it is not an example of erroneous behavior. The replacement explanation states its input contract and does not claim correctness for malformed JavaScript inputs.
- **Preview pseudocode:** separated equality from inequality, added list-copy semantics and removed the claim that random values are the sole remaining translation gap. Preview 3.1.B.1 explicitly copies lists on assignment; JavaScript array assignment aliases. The preview uses zero-based indices, while-true loops and inclusive-integer random values. Its list removal is by index.
- **Practices and pitch:** responsible computing includes collaboration/attribution across the year; computing innovations also supports data and networks. Neither a visually rich sketch nor a moved function automatically satisfies all Create requirements.
- **Local record:** README now identifies these as corrected local versions, not exact exports. Sketch behavior is unchanged; its header now identifies it as practice and credits p5.js.

## Confirmed redesign versus open decisions

The announced fall 2027 change does not affect 2026-27. It includes four assessed units in a recommended sequence, an optional unassessed fifth, five practices, required AI labs and district-approved AI-tool access. The AI Create Project replaces Create. Returning teachers need an approved audit form for 2027-28; all teachers need a new syllabus for 2028-29.

The final CED is due in spring 2027, and the approved text-language list is due by summer 2027 for 2028-29 submissions. JavaScript approval and detailed ml5.js/project compliance remain unresolved. The local classifier and hand-coded-model suggestions are proposals. Neither Python nor a Python bridge is an established approved fallback. Do not carry current exam timing/weights forward to the redesigned exam without the final specifications, or treat absence of a topic in the preview as a definitive exam exclusion.

## Scope of the December 17 check

Rechecked the current assessment dates, structure and student directions, the redesign requirements and timeline, and list indexing and assignment in the two frameworks. The December 10 mapping review stands separately. Classroom examples and pacing are teaching proposals. The final framework may change.
