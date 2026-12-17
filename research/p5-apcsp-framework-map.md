# p5.js and AP CSP: current CED and 2027-28 redesign

Dec 10, 2026 · @Saber Khan
Live doc: https://claude.ai/artifact/S5B4qSjwMnirwyorTVw5eT (original export; locally corrected against College Board sources on December 10, 2026)


## Summary

p5.js covers the programming core of both the current AP CSP course and the 2027-28 redesign well, and the redesign removes two major JavaScript translation hurdles: one-based indexing and REPEAT UNTIL. The two open risks are the AI Create Project, whose detailed implementation and scoring requirements remain pending, and the approved text-based language list for 2028-29, which College Board has not yet published.

- **Current course (2026-27):** p5.js fits Big Ideas 1, 2 and 3 strongly, Big Idea 4 only through simulations, and Big Idea 5 through projects plus discussion. Unit map v1 already covers this; this doc adds the reference sheet and Create task checks.
- **Redesign (2027-28):** The preview pseudocode uses `=`, `print()`, `for`/`while` loops and zero-based lists. That removes the biggest JavaScript-to-exam translation gap in the current course.
- **AI Create Project:** p5.js plus ml5.js is a candidate approach to the published PPR parts (Procedure and Procedure Call, Data Collection, Model and Decision-Making) with a classifier students train in the browser; this is a curriculum proposal, not confirmed compliance. Students still need a district-approved AI tool for other course labs.
- **Biggest unknown:** Whether JavaScript is on the approved language list for 2028-29 submissions. It is due by summer 2027. Python options could be explored later; neither their suitability nor a language approval should be assumed before the list appears.

## Sources and confidence

Checked December 10, 2026. Assessment and redesign guidance rechecked December 17. Framework requirements are distinguished from our p5.js teaching proposals. **(unconfirmed)** marks details not established by these sources. See [verification notes](college-board-verification.md).

| Topic | Status |
| --- | --- |
| Current Big Ideas, weights, practices | Confirmed in the current CED |
| Current Create task program requirements | Confirmed in the student task directions |
| Redesign units, topics, practices, AI Create Project parts, timeline | Confirmed on the redesign page and preview framework |
| Redesign pseudocode (`=`, `print`, `for j in range(n)`, zero-based lists) | Confirmed in the preview framework's topic notes; the full reference sheet is not yet published |
| Redesign Unit 4 detail after Topic 4.3, and Unit 5 detail | Checked in the preview: Topics 4.4–4.7 (printed pp. 60–67) and 5.1–5.5 (pp. 70–75). Unit 5 is optional and not assessed, per the redesign page |
| Redesign exam format, question count, weighting | **(unconfirmed)**: due in the final CED, spring 2027 |
| Approved languages for 2028-29 | **(unconfirmed)**: due summer 2027 |
| Topics dropped in the redesign (for example binary search, compression) | No standalone binary-search or compression topic appears in this preview; do not treat absence as a final exam exclusion before the final CED |

## Current course: Big Ideas and practices

p5.js is a strong fit for three of the five Big Ideas and a workable fit for the other two. The project-by-project plan is in [Unit map v1](https://claude.ai/artifact/6aoaDvj6FqXgfgDjs7PZq5); this table rates the fit and names what p5 cannot do alone. Weights are from the [current CED](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf).

| Big Idea | MCQ weight | p5.js fit | Why | Unit map v1 projects |
| --- | --- | --- | --- | --- |
| 3 Algorithms and Programming | 30-35% | Strong | Variables, conditionals, loops, arrays, functions with parameters, `random()`, and visible algorithms (search, sort) | 3.1, 3.2, 3.3 |
| 5 Impact of Computing | 21-26% | Medium | Code helps (cipher, biased filter), but most LOs are reading and discussion | 5.1, 5.2, 5.3 |
| 2 Data | 17-22% | Strong | Pixels, color, binary, CSV loading and custom charts are native to p5 | 2.1, 2.2, 2.3 |
| 4 Computer Systems and Networks | 11-15% | Weak to medium | Only simulations of packets, routing and parallel speedup; no real networking | 4.1, 4.2, 4.3 |
| 1 Creative Development | 10-13% | Strong | Fast visible feedback, pair programming, debugging, comments and credit | 1.1, 1.2, 1.3 |

Practices 1–4 concern design, development, abstraction and code analysis. Practice 5 also supports data and network work, not only impact discussions. Practice 6 includes collaboration and attribution across the course and is not assessed in multiple choice (current CED, printed p. 15). Sketches create teaching opportunities; they do not automatically cover every practice.

## Exam pseudocode vs p5.js

The preview removes two translation hurdles but is neither JavaScript nor executable Python. The current column follows the current reference sheet; the redesign column follows the [preview framework](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-framework-effective-fall-2027.pdf), Topics 1.6–1.7, 2.2–2.4 and 3.1–3.2. Recheck the final reference sheet when released.

| Construct | Current exam (2026-27) | p5.js (JavaScript) | Redesign (2027-28 preview) |
| --- | --- | --- | --- |
| Assignment | `a ← expression` | `let a = expression;` | `a = expression` |
| Output | `DISPLAY(x)` | `text(x, x0, y0)` or `print(x)` | `print(x)` |
| Input | `INPUT()` | `mouseX`, `keyPressed()`, `createInput()` | Not seen in the preview **(unconfirmed)** |
| Random | `RANDOM(a, b)` inclusive integers | `floor(random(a, b + 1))` | `random(a, b)` inclusive integers |
| Modulo | `a MOD b` | `a % b` | `a % b` |
| Logic | `AND`, `OR`, `NOT` | `&&`, `\|\|`, `!` | `and`, `or`, `not` |
| Equality | `a = b` | `a === b` | `a == b` |
| Inequality | `a ≠ b` | `a !== b` | `not (a == b)` using verified operators |
| Count loop | `REPEAT n TIMES` | `for (let j = 0; j < n; j++)` | `for j in range(n)` |
| Condition loop | `REPEAT UNTIL (cond)` (stops when true) | `while (!cond)` | `while (condition)` (runs while true) |
| List index | Starts at 1 | Starts at 0 | Starts at 0 |
| List assignment | `aList ← bList` copies | `aList = bList` aliases; `[...bList]` makes a shallow copy | `aList = bList` copies (3.1.B.1) |
| List ops | `APPEND`, `INSERT`, `REMOVE`, `LENGTH` | `push()`, `splice()`, `.length` | `aList.append()`, `.insert()`, `.remove()`, `length(aList)` |
| Traverse | `FOR EACH item IN aList` | `for (let item of aList)` | `for item in aList` |
| Procedure | `PROCEDURE name(p)` | `function name(p) { }` | `procedure name(p) { }` |
| Robot grid | `MOVE_FORWARD()`, `CAN_MOVE()` | No direct equivalent; a grid sketch works | Not seen in the preview **(unconfirmed)** |

Current students must translate one-based indexing, REPEAT UNTIL, inclusive-integer random values and list-copy assignment. The preview removes the first two gaps, but random values and list-copy semantics still differ from JavaScript. Boolean operators, list methods and loop syntax still require translation. Its `.remove(j)` removes by index, unlike Python’s removal by value.

## Create task (current) in p5.js

A p5.js program can meet the current Create requirements when its design includes every required element; moving code into a function alone is insufficient. The table paraphrases the [current student handouts](https://apcentral.collegeboard.org/media/pdf/ap-csp-student-task-directions.pdf), printed pp. 1–6.

| Requirement | p5.js way to meet it | Watch for |
| --- | --- | --- |
| Input from user, device, data stream or file | `mousePressed()`, `keyPressed()`, `createInput()`, `loadTable()` | Mouse position is valid user input when the program uses it; there is no published minimum input-complexity rule |
| A list representing a collection of data | An array of scores, colors or particles | The list must store and use data to manage complexity and serve the program purpose |
| A student-written procedure with a parameter | `function scoreRound(guess) { }` | Use a separate function with a parameter affecting functionality; apply the handout’s exclusion of existing procedures/event handlers to p5 callbacks |
| Sequencing, selection and iteration in that procedure | A loop over the array with an `if` inside | All three must sit in the same procedure body |
| Calls to that procedure | Called from `draw()` or an event function | Show the call in the PPR |
| Output based on input | Canvas drawing, `text()`, sound with p5.sound | Fine as is |
| Video up to 1 minute, no voice | Screen-record the canvas in the Web Editor | Captions allowed; maximum 30 MB; create independently and omit identifying information |
| Credit for others' code | Comment that credits p5 examples, libraries and AI help | Plagiarism receives 0 on Create, including exam written responses; cite external and AI-created material |

The PPR must contain procedure/call and list storage/use segments, with no comments or course content. The video and PPR are completed independently. Constellation Maker is practice-only, not a final submission template.

The main p5-specific risk is that a sketch can look rich while its logic is spread across `draw()`. Teach students to gather the algorithm into one named procedure early.

## 2027-28 redesign and p5.js

The redesign starts in fall 2027 with four assessed units and one optional unit, and replaces the Create task with an AI Create Project. Facts here are from the [redesign page](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign) and [preview framework](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-framework-effective-fall-2027.pdf); the final CED comes in spring 2027.

| Unit (recommended order) | Topics | p5.js fit | p5 project idea |
| --- | --- | --- | --- |
| 1 Creating Purposeful Apps and Programs | Purpose and Behavior; Benefits of Collaboration; Responsible AI and Human Decision Making; Binary Representation; Sequencing; Variables; Mathematical Expressions | Strong | Unit map projects 1.1, 1.2 and 2.1 (binary light board) fit almost unchanged |
| 2 Building Solutions Using Selection and Iteration | Program Design and Development; Boolean Expressions; Selection; Iteration; Algorithm Development; Errors | Strong | 3.1 Bouncing world and 1.3 Bug hunt, with an AI-suggested-fix step that students must verify |
| 3 Developing with Abstraction Using Lists and Procedures | Lists; Procedures; Using Existing Code and Libraries | Strong | 3.2 and 3.3; libraries such as p5.sound and ml5.js fit the new libraries topic |
| 4 Making Data-Driven Decisions Using the Internet and AI | The Internet; Effects of Technology; Privacy and Security; Data Analysis; AI Algorithm Development; Ethics and Effects of AI; Machine Learning | Medium | 2.3 Data portrait, 4.1 Packet journey, 5.2 Biased filter audit, plus a train-your-own classifier in ml5.js |
| 5 Exploring Computing Technologies (optional, not assessed) | Hardware; Software; Troubleshooting; Emerging Technology; Career Exploration | Weak | Mostly off-screen; p5 with a microcontroller (serial) is possible but niche |

**AI Create Project.** The redesign page confirms an AI application for a chosen audience, at least 9 class hours, an April 30 deadline, code/video/PPR submissions and exam questions about the project. Proposed pilot: collect labeled examples, train an ml5.js classifier and write prediction-handling code. Whether this or a hand-coded model satisfies the assessed task remains **unconfirmed** until the detailed directions appear.

**AI tool requirement.** Each student needs a district-approved tool accepting their own written instructions and returning a response, starting in 2027-28. Required hands-on AI labs accompany this access. An ml5.js classifier alone does not establish that this requirement is met.

**Language rule.** 2027-28 is a transition year. From 2028-29 the project must be submitted in an approved text-based language, with the list due by summer 2027. **(unconfirmed)** JavaScript's place on that list.

## What changes between frameworks

The redesign uses four assessed units in a recommended sequence and an optional fifth unit. AI adds new teaching and assessment work; existing p5 projects need deliberate alignment, not automatic carryover.

| Area | Current (2026-27) | Redesign (2027-28) | Effect on a p5 course |
| --- | --- | --- | --- |
| Structure | 5 Big Ideas, no set order | 4 assessed units in a recommended order, plus optional Unit 5 | Re-sequence unit map v1 by unit; most projects keep their place |
| Practices | 6 computational thinking practices | 5 practices: Design Code, Develop Code, Analyze Code, Document Code and Computing Systems, Use Computers Responsibly | Code-heavy practices still suit sketching |
| AI | Current handout permits supplementary generative AI use with attribution and student understanding | Topics in Units 1, 2 and 4; writing code with and without AI; checking AI code; attribution | Add AI-assist and verify steps to existing projects |
| Through-course task | Create performance task | AI Create Project with PPR parts for procedure, data collection, and model and decision-making | Pilot an AI application; validate against final directions |
| Short tasks | No redesign-style AI labs | Required AI labs; Connect Tasks and Progress Checks | Sketches may supplement these; do not assume they replace official requirements |
| Pseudocode | Arrow assignment, `DISPLAY`, `REPEAT`, 1-based lists | `=`, `print`, `for`/`while`, 0-based lists | The first index matches JavaScript in the preview. Assigning a list copies it there, but JavaScript assignment shares the array. |
| Exam | 70 MCQ in 120 min (70%), Create + 2 written responses (30%) | Digital in Bluebook with MCQ and free response on the AI project; timing and weights **(unconfirmed)** | Wait for the final CED |
| Language | Any language | Approved text-based list required from 2028-29 | JavaScript status **(unconfirmed)** |
| Teacher setup | Course Audit as usual | Audit opens June 1, 2027; returning teachers need no new syllabus for 2027-28; all teachers need one for 2028-29 | Time to pilot p5 units in 2027-28 |

## Gaps and Python options

p5.js is weakest where the course is about systems and society rather than programs. Each gap has a simple supplement.

| Gap | Why p5 is weak | Supplement |
| --- | --- | --- |
| Real networking (current BI 4, redesign Topic 4.1) | Sketches can only simulate packets and routing | Unplugged protocol games and a packet-tracing tool alongside the sketch |
| Impact, privacy, ethics reading | These LOs are argument and evidence, not code | Short case readings and written impact reports; p5 posters as the product |
| Generative AI and LLMs (redesign Topic 1.3) | Model access depends on the chosen tool; API keys are needed only for integrations requiring them | Use the district-approved tool for labs; explore p5 for student-trained models |
| Hardware and careers (redesign Unit 5) | Optional and mostly off-screen | Guest speakers, or p5 with a microcontroller over serial for keen classes |
| Python-style pseudocode | New exam syntax echoes Python (`for j in range(n)`, `and`, `not`) | A weekly side-by-side of a sketch in JavaScript and in exam pseudocode |
| Language approval risk for 2028-29 | JavaScript approval is **unconfirmed** | Evaluate alternatives after the language list appears |

**p5 in Python.** These keep the p5 drawing model in Python. Their maintenance status and classroom readiness are **(unconfirmed)** and should be tested before a pilot.

- [py5](https://py5coding.org/): Processing-based Python library that runs on the desktop or in Jupyter; needs Java installed.
- [pyp5js](https://github.com/villares/pyp5js): writes p5.js sketches in Python that run in the browser.
- [Proceso](https://discourse.processing.org/t/proceso-a-python-package-for-creative-coding-on-the-web/41895): p5.js-style Python on the web through PyScript.
- [p5 (p5py)](https://github.com/p5py/p5): a native Python port for the desktop.

## Why p5 fits: takeaway for the CSTA pitch

p5.js makes many programming concepts visible immediately. Systems, social impacts and AI still need explicit supporting instruction.

1. **It is already text-based.** From 2028-29 the project must be in a text-based language. p5 students start in text on day one, in a browser, with no installs.
2. **Two translation hurdles shrink.** Zero-based lists and while-true loops align better with JavaScript; other syntax and list-copy/random semantics still need teaching.
3. **A practical AI pilot.** Explore ml5.js data collection, training and prediction-driven behavior, then check the final directions before promising assessment compliance.
4. **Visual data and binary.** Pixels, color and charts make Data and Binary Representation concrete.
5. **Open and free.** p5.js is open source and community-run, which doubles as a lesson in licensing, attribution and collaboration.

One caveat belongs in the pitch: confirm JavaScript is on College Board's approved list when it comes out in summer 2027.

## Sources

All read December 10, 2026.

- [AP CSP Redesign, College Board](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/redesign): units, AI Create Project, AI tool, language rule, timeline.
- [AP CSP Preview Revised Course Framework, effective fall 2027](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-framework-effective-fall-2027.pdf): topics, practices, pseudocode notes (including Topics 4.4–4.7 and Unit 5).
- [AP CSP Course and Exam Description](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf): Big Ideas, weights, practices.
- [Create Performance Task student directions](https://apcentral.collegeboard.org/media/pdf/ap-csp-student-task-directions.pdf): program and video requirements.
- [Current exam overview and dates](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam)
- [Local verification notes](college-board-verification.md): source locations, corrections and unresolved details.
