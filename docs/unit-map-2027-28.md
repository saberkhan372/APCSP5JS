# AP CSP through p5.js: 2027–28 unit map

Planning draft v1 · December 10, 2026 · Based on College Board’s fall 2027 preview

This map uses p5.js as the main programming environment for the redesigned AP Computer Science Principles course. Students build purposeful visual applications, explain and test their own code, investigate AI systems, and learn to decide when AI assistance is useful. It is a separate plan from the [2026–27 unit map](unit-map.md).

## Status and assumptions

- **ANNOUNCED:** A requirement or structure published on the [College Board redesign page](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign), checked December 17, 2026.
- **PREVIEW:** Content or syntax in the [fall 2027 preview framework](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-framework-effective-fall-2027.pdf). Check against the final CED before teaching.
- **PROPOSED:** Our project, assessment, sequencing or pacing choice. All projects and day allocations below have this status; they are not College Board-approved lessons.
- **PENDING CB — G1–G6:** A decision dependent on final College Board guidance. The guidance register at the end names what must be resolved.
- **LOCAL DECISION:** A school or teacher choice, such as devices, approved AI tool or meeting schedule.

**PROPOSED planning assumptions:** 150 instructional days before the exam, 50-minute periods, beginning programmers, browser-based p5.js, plain functions and arrays, and simple objects introduced in Unit 3. No student API keys, webcam access or paid model service is assumed. An ml5.js model is a candidate for classroom work, subject to a device and library pilot; no particular API or version is prescribed here.

**ANNOUNCED:** The redesign begins in fall 2027. It has four assessed units in a recommended sequence and an optional, unassessed Unit 5. It requires district-approved AI-tool access and a series of hands-on AI labs. The AI Create Project replaces the current Create task. **PENDING CB — G1–G4:** Final content, labs, task directions and exam specifications must be reconciled before this draft becomes a syllabus.

The topic numbers below are **PREVIEW topic references**, not old Big Idea LO codes. Their presence shows intended alignment, not complete coverage of every essential-knowledge statement. The final planning pass must check each LO/EK individually.

## Pacing overview

| Block | Instructional days | Approximate placement | Main result |
| --- | --- | --- | --- |
| Unit 1: Creating Purposeful Apps and Programs | 24 | Days 1–24; early fall | A useful interactive sketch and an evidence-based AI-use decision |
| Unit 2: Building Solutions Using Selection and Iteration | 26 | Days 25–50; fall | An application with tested decisions and loops |
| Unit 3: Developing with Abstraction Using Lists and Procedures | 26 | Days 51–76; late fall/early winter | A data-driven sketch built from reusable procedures |
| Unit 4: Making Data-Driven Decisions Using the Internet and AI | 36 | Days 77–112; winter/early spring | A tested classroom AI application and an impact analysis |
| AI Create Project administration | 14 | Days 113–126; target completion before April 30 | Independent assessed work under the final directions |
| Exam preparation | 14 | Days 127–140; before the scheduled exam | Code analysis, pseudocode, systems/AI reasoning and project explanation |
| Flexible reserve | 10 | Distributed where needed | Interruptions, reteaching and adjustments to official labs |
| **Total before exam** | **150** | Calendar mapping is a local decision | **112 unit days + 14 project + 14 review + 10 reserve** |

Unit totals include their labs, classroom checks and proposed unit application tasks. These are not extra days on top of the table. Reserve days must be distributed around the actual school calendar. **PENDING CB — G4:** Do not reuse the May 14, 2027 date or the current exam’s question counts, timing and weights for 2028. **PENDING CB — G3/G4:** The announced project deadline is April 30; verify the 2028 submission details and timezone and schedule a school buffer before that deadline.

## Unit 1 — Creating Purposeful Apps and Programs

**24 days · PREVIEW Topics 1.1–1.7**

Students begin with a real audience and visible results. They learn enough JavaScript to trace and modify a small program before asking AI to help with it. Teacher-supplied `setup()`, `draw()` and event-handler shells are explained as framework entry points; custom procedures come later.

| Block | Days | p5.js work and learning activity | Preview topic alignment | Evidence of learning |
| --- | --- | --- | --- | --- |
| U1-A: Purposeful portrait or welcome screen | 7 | Interview a classmate about a useful welcome display; draw shapes/text, change variables and use mouse or keyboard input. Trace drawing order and distinguish program purpose from visible behavior. Swap pair-programming roles. | 1.1 Purpose and Behavior; 1.2 Benefits of Collaboration; 1.5 Sequencing; 1.6 Variables | Audience statement, input/output explanation, trace table, partner-feedback revision |
| U1-B: Binary and color studio | 5 | Use a teacher-prepared [Binary Light Board](../sketches/binary-light-board/) to explore encodings and fixed-width overflow; compare a binary pattern interpreted as a number or color. Test a small decimal-rounding example. Students need not implement arrays or loops yet. | 1.4 Binary Representation; 1.6 Variables; 1.7 Mathematical Expressions | Explain an encoding, a simulated limit and an approximation; distinguish the simulation from JavaScript’s number representation |
| U1-C: Variation postcard | 6 | Build a personalized visual postcard using expressions and random variation. Predict possible values before running it. Compare a learner-written expression with an AI suggestion and test both. | 1.5 Sequencing; 1.6 Variables; 1.7 Mathematical Expressions; revisit 1.3 | Working sketch, boundary predictions, code explanation without AI, source/AI acknowledgment |
| U1-D: Human decisions about AI | 6 | With the approved text-prompt tool, compare an explanation against a source and test suggested postcard code. Discuss prediction versus understanding, generated media verification, automation versus human review, and changing model behavior. Complete the first allocated official AI lab(s), then a classroom application task and check. | 1.3 Responsible AI and Human Decision Making; revisit 1.1–1.2 | Prompt/output/test log, rejected or corrected output, decision about what remains under human control |

**PROPOSED application task:** Create a welcoming display for a school event and explain one design decision informed by a user. **PENDING CB — G2:** This is a classroom task; it is not labeled an official Connect Task. Place the published Connect Task and Progress Check here when their scope is available.

**AI distinction:** Using AI to help write a postcard does not make the postcard an AI-powered application. Students should be able to say where AI is used in the development process and whether any model operates in the finished program.

## Unit 2 — Building Solutions Using Selection and Iteration

**26 days · PREVIEW Topics 2.1–2.6**

Students move from a visual toy to algorithms with explicit decisions, repetitions and testable expectations. A p5 animation callback is not a substitute for understanding a loop in their own algorithm.

| Block | Days | p5.js work and learning activity | Preview topic alignment | Evidence of learning |
| --- | --- | --- | --- | --- |
| U2-A: Bouncing world with user controls | 9 | Build motion, wall conditions and a pause/control interface. Design before coding; use Boolean combinations and test positions on both sides of boundaries. Explain how `draw()` repeats and how input affects state. | 2.1 Program Design and Development; 2.2 Boolean Expressions; 2.3 Selection | Condition table, boundary tests, diagram of state changes, user-test revision |
| U2-B: Pattern and loop studio | 7 | Draw repeated patterns with `for` loops; use a terminating `while` loop for a bounded classroom problem. Compare two algorithms producing the same arrangement, then change an input that distinguishes them. | 2.4 Iteration; 2.5 Algorithm Development | Loop traces, termination explanation, comparison supported by examples |
| U2-C: AI debugging clinic | 6 | Diagnose supplied syntax, runtime and logic errors independently, then ask the approved AI tool for an explanation or fix. Test suggestions against expected outputs and record errors the tool missed or introduced. Include the allocated official lab work. | 2.6 Errors; 2.1 Program Design and Development; 2.5 Algorithm Development; revisit 1.3 | Before/after code, test cases and results, reasons for accepting or rejecting a suggestion |
| U2-D: Purposeful interactive tool | 4 | Build a small original reaction trainer, drawing tool or visual reminder. Conduct a peer usability test, document behavior and complete a no-AI trace/debug check. Reserve the published unit task/check slot. | Consolidate 2.1–2.6 | Working program, documentation, individual explanation and corrections |

**PENDING CB — G2:** U2-C reserves time for the required lab sequence but is not a certified replacement. **PROPOSED:** For ordinary classroom work, each student first predicts or attempts a solution, then uses AI if permitted, and finally explains and tests the result without it. Official project assistance rules are governed separately by G3.

## Unit 3 — Developing with Abstraction Using Lists and Procedures

**26 days · PREVIEW Topics 3.1–3.3**

Lists and reusable functions prepare students for data collection and prediction-driven interfaces. Students learn object records only after understanding primitive arrays. Classes and complex model code are not prerequisites.

| Block | Days | p5.js work and learning activity | Preview topic alignment | Evidence of learning |
| --- | --- | --- | --- | --- |
| U3-A: Collection canvas | 8 | Store user-created points, marks or playlist choices in an array; add/remove/access items and traverse the collection. Compare array aliasing with copying. Move from single values to simple records such as `{x, y, label}`. | 3.1 Lists | Trace operations, explain changing length and zero-based indices, demonstrate a copy/alias difference |
| U3-B: Pattern toolkit | 8 | Refactor drawing into named functions with parameters and useful return values. Build a list-processing procedure with sequencing, selection and iteration as programming practice. Explain what callers need to know and what implementation details are hidden. | 3.2 Procedures; revisit 3.1 | Function contract, calls with different arguments, tests and an abstraction explanation |
| U3-C: Library detective | 6 | Read p5 documentation, integrate an unfamiliar function and verify inputs, output and side effects. Critique an AI-suggested API against documentation. Use a teacher-prepared mock prediction record to design a label/confidence display, clearly marked as simulated. | 3.3 Using Existing Code and Libraries; revisit 1.3 and 2.6 | Documentation citation, integration tests, attribution, explicit distinction between a mock output and model inference |
| U3-D: Mini-application and explanation | 4 | Combine lists and procedures in a new classroom app. Review data flow, collect code evidence for a practice explanation, and complete the unit task/check slot. Include any assigned library-related AI lab. | Consolidate 3.1–3.3 | Individual code explanation, test results and a readable source record |

The [Constellation Maker](../sketches/constellation-maker/) may be used as a reading/refactoring exercise. It is a practice example, not an AI application or a final submission template. **PENDING CB — G3:** Do not describe the old Create checklist or four old PPR code segments as the new AI Create Project requirements.

## Unit 4 — Making Data-Driven Decisions Using the Internet and AI

**36 days · PREVIEW Topics 4.1–4.7**

This unit connects the interface to the data, infrastructure and people behind it. Use nonpersonal drawings, objects or teacher-curated data for classroom models. A webcam is optional. Readings and discussions accompany the sketches; a visualization alone does not teach privacy, network operation or social consequences.

| Block | Days | p5.js work and learning activity | Preview topic alignment | Evidence of learning |
| --- | --- | --- | --- | --- |
| U4-A: Data’s journey | 6 | Adapt [Packet Journey](../sketches/packet-journey/) to explain how information travels through a network. Compare the Internet with a web service. Draw the path of data from a sketch to an external AI tool, including who may receive or store it. Analyze privacy/security choices. | 4.1 The Internet; 4.3 Privacy and Security | Annotated data-flow diagram, explanation of the simulation’s limits, justified data-sharing decisions |
| U4-B: [Data Portrait](../sketches/data-portrait/) | 7 | Load a local CSV/JSON dataset, inspect metadata, clean/filter records and visualize a question using list traversal and accumulators. Hand-check a small subset and distinguish evidence from unsupported conclusions. | 4.4 Data Analysis; revisit 3.1–3.2 | Question, data provenance, cleaning decisions, reproducible calculations and supported claims |
| U4-C: Rules versus learned predictions | 7 | Build a transparent rule-based sorter, then compare it with an instructor-prepared learned model on the same task. Inspect mistakes and confidence outputs; explain why a repeatable model prediction is not proof of correctness. Complete assigned AI lab work. | 4.5 AI Algorithm Development; revisit 1.3 | Comparison of strengths/limits, error examples, explanation of the rule/model distinction |
| U4-D: Train, test and decide | 10 | Build a classroom classifier for nonpersonal drawings or objects using a compatible ml5.js approach if the pilot succeeds. Gather labeled examples, separate training/validation/test data, train, evaluate unseen cases and connect predictions to a p5 interface. Add a threshold and a user correction/manual option. | 4.7 Machine Learning; 4.4 Data Analysis; 4.5 AI Algorithm Development; revisit 3.2–3.3 | Dataset record, split rationale, test log, mistakes by category, threshold experiment and working interface |
| U4-E: Audit, revise and explain | 6 | Test the classroom model under changed conditions and with underrepresented examples. Analyze effects on different users, access, labor, resources and culture; propose a concrete improvement. Finish assigned labs and the unit task/check. | 4.2 Effects of Technology; 4.6 Ethics and Effects of AI; revisit 4.3 and 4.7 | Impact memo, before/after evidence, limitations statement, explanation of data/model/decision flow |

**PROPOSED classifier design:** A sketch suggests a category or visual action, displays uncertainty and lets the user correct or override it. Keep the task small enough that students can explain every stage. A score is an estimate, not a guarantee. Preserve a held-out test set: use validation data for tuning, then evaluate the final choice on the test set rather than repeatedly optimizing against it.

**LOCAL DECISION:** Pilot model training, loading and prediction on school devices before selecting the library and dataset. If training cannot run, use a small precomputed prediction dataset to teach threshold/error analysis, or another vetted model environment. A simulated/precomputed output must be labeled as such. **PENDING CB — G3:** Neither this fallback, an ml5.js classifier nor a hand-coded model is guaranteed to satisfy the assessed AI Create Project. Resolve the implementation choice before the official task begins.

**PROPOSED AI lab evidence:** Students retain their question, inputs, observed outputs, evaluation method and revised explanation. A model diagram connects data collection → preparation → training → prediction → student-written decision → user-visible output. This is classroom evidence, not a prescribed PPR format.

## AI Create Project — separate assessed work

**14 days allocated · PENDING CB — G3 for administration details**

**ANNOUNCED:** Students build an AI application for a specific audience and receive at least nine class hours. Submissions include code, video and a PPR covering Procedure and Procedure Call, Data Collection, and Model and Decision-Making. The announcement retains April 30 as the deadline. These statements do not establish all rubric or submission rules. [College Board project announcement](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign).

| Proposed allocation | Days | Purpose |
| --- | --- | --- |
| Directions and readiness | 1 | Read the final directions, confirm the permitted implementation and assistance, and establish a feasible timeline |
| Protected project work | 12 | Student project development and required artifacts; 12 × 50 minutes = 600 minutes, exceeding the announced 540-minute minimum |
| Submission buffer | 1 | Check and submit required components under final instructions; accommodate technical issues |

The protected periods are actual student work time, not teacher lectures. Recalculate if periods shorten or interruptions reduce those minutes. Students choose a new assessed project; the Unit 4 classifier is preparation, not a whole-class submission recipe. Teaching support and peer/AI assistance during assessment must follow the final rules, not the more permissive classroom routines above.

**PENDING CB — G3:** Confirm model/library eligibility, student-authorship expectations, training versus inference requirements, data evidence, PPR segment requirements, attribution, collaboration/AI assistance, video limits and scoring. Do not carry the 2026–27 handout rules forward as confirmed 2027–28 requirements.

## Assessment and pseudocode throughout the year

**Try it in Unit 3.** In [Constellation Maker](../sketches/constellation-maker/), trace the consecutive pairs in each order. Which two positions does the loop compare when `i = 1`? Then predict what happens at exactly 80 units. Check the strict inequality in the code.

**PROPOSED classroom routine:** Each week includes a short no-AI code trace or explanation, a p5 implementation task, and a comparison with preview pseudocode. Each unit ends with individual evidence of understanding plus the published check/task once available. Apply all five preview practices: design, develop, analyze, document and use computers responsibly.

| Teaching focus | p5.js/JavaScript bridge | Status |
| --- | --- | --- |
| Indexing and repetition | Zero-based arrays; compare JavaScript `for` with preview `for j in range(n)` and trace while-true loops | PREVIEW; G1 |
| Boolean expressions | Translate `&&`, `\|\|`, `!` and `===` to the preview’s `and`, `or`, `not` and `==` | PREVIEW; G1 |
| Random values | Compare p5 decimal `random(a, b)` with inclusive-integer preview random; use `floor(random(a, b + 1))` for the latter | PREVIEW; G1 |
| List assignment | JavaScript assignment shares the array; spread makes a shallow copy. Preview assignment copies a list | PREVIEW; G1 |
| Lists and procedures | Translate method names, indexing, calls and return values explicitly; preview syntax is not executable Python or JavaScript | PREVIEW; G1 |
| AI reasoning | Explain data choices, model limitations, decisions, tests and consequences using the student’s own classroom work | PROPOSED preparation; G3/G4 for exam demands |

**14-day review proposal:** four days of code/pseudocode analysis, three of data/networks/security, three of AI/impact reasoning, two of explaining original project decisions, and two of mixed practice with error analysis. **PENDING CB — G4:** Rebalance after exam weights and released examples appear. Do not present the old four written-response prompts, 70-question format or 70/30 weighting as the new exam specification. Use the [2026–27 reference sheet](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf) only for comparison. Its lists begin at index 1, while the redesign preview starts at 0.

## Optional Unit 5 — Exploring Computing Technologies

**ANNOUNCED: optional and not assessed. PROPOSED: 6 additional days after the exam**, outside the 150-day pre-exam budget. If local graduation requirements need these topics earlier, explicitly revise the calendar.

| Mini-block | Days | Activity | Preview topics |
| --- | --- | --- | --- |
| What runs a sketch? | 2 | Trace input, CPU/GPU, memory, storage, browser and library roles using a familiar p5 app | 5.1 Hardware; 5.2 Software |
| Troubleshooting workshop | 2 | Reproduce and diagnose a device/browser/network failure; keep an evidence log and verify the fix | 5.3 Troubleshooting |
| Technology and careers studio | 2 | Research a computing-related role and evaluate how an emerging tool changes a real project | 5.4 Emerging Technology; 5.5 Career Exploration |

## What carries over from the current map

| Existing material | 2027–28 placement or decision |
| --- | --- |
| Self-portrait and pair-programmed toy | Unit 1, reframed around a user’s purpose |
| Binary light board | Unit 1, with a supplied interface so lists/loops are not prerequisites |
| Bouncing world and bug hunt | Unit 2, with independent diagnosis and verified AI assistance |
| Generative patterns, particles and Constellation Maker | Units 2–3, as loop/list/procedure practice |
| Data portrait and Packet Journey | Unit 4, linked to data quality and AI data flow |
| Biased-filter audit | Reworked into a broader model/error/impact audit using nonpersonal examples |
| Licensing and source credit | Across all units, with AI-use records |
| Detailed compression, binary search/sorting and parallel-speedup projects | Not allocated standalone core blocks in this draft; retain as extensions. **PENDING CB — G1:** check final content before deciding what to omit |
| Old Create task guide and released 2026 responses | Historical/practice resources only; replace assessment instructions using G3/G4 |

## Guidance register and release checks

| Flag | Unresolved dependency | Action when guidance is available |
| --- | --- | --- |
| G1 — final framework/reference sheet | Final CED, expected spring 2027; topic scope and syntax may change | Compare every planned topic with final LOs/EKs; revise omitted topics, pseudocode and pacing |
| G2 — labs and unit resources | Required lab sequence, time needs, Connect Tasks and Progress Checks | Replace provisional lab/task slots with aligned published resources; redistribute reserve days and revise the total if needed |
| G3 — AI Create Project | Detailed directions, scoring, permissible models/libraries, evidence and assistance | Verify the p5/ml5 approach before official work; replace unsupported assumptions and train students on the actual artifact requirements |
| G4 — 2028 assessment logistics | Exam date, timing, question types, weights, sample prompts and submission details | Set the school calendar and review balance; verify April 30 submission instructions; do not reuse 2027 exam dates |
| G5 — language list for 2028–29 | Approved text languages, due by summer 2027 | Record JavaScript’s status for the following year. The announced restricted-list requirement begins in 2028–29, not 2027–28 |
| G6 — Course Audit | Final course-audit materials and applicable teacher requirements | Returning teachers: complete the announced form/administrator approval when the audit opens June 1, 2027. Check requirements for new teachers separately; prepare for a new syllabus for all teachers in 2028–29 |

**LOCAL DECISIONS before launch:** confirm instructional minutes and school calendar; district-approved AI access for every student; device/network feasibility; a tested library/model choice; dataset permissions and storage; and any required Unit 5 content. The prompt-based AI tool and the classifier library serve different roles—access to one does not automatically provide the other.

## Sources and maintenance

- [College Board redesign announcement](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign), checked December 17, 2026: announced structure, labs/tool access, project, audit and language timeline.
- [Preview revised framework, fall 2027](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-framework-effective-fall-2027.pdf): topic alignment and preview pseudocode. All references remain provisional until the final CED.
- [Local framework comparison](../research/p5-apcsp-framework-map.md) and [verification notes](../research/college-board-verification.md): supporting analysis and distinctions from the current course.

Live doc: https://claude.ai/artifact/FKbWv28Fqe2J76uLbLQHMU (synced December 10, 2026). Update the status/date and resolve the guidance flags when final sources are reviewed. No runnable sketches or official lab materials are created by this planning document.
