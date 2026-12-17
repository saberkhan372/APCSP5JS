# AP CSP through p5.js: Unit map v1

Dec 10, 2026 · @Saber Khan

## How to read this map

This map plans about 150 class days of AP CSP around 15 project entries (including a licensing thread). Each Big Idea gets two or three projects, the College Board learning objectives (LOs) they hit, and a day estimate. Items marked **(guess)** are my assumptions, and the open questions at the end are what I need from you to firm them up.

**Assumptions (all guesses until you confirm):**

- **(guess)** About 150 instructional days before the May exam, 50-minute periods, meeting daily.
- **(guess)** Most students have no prior coding experience. Projects start with shapes and mouse input and build up to arrays, objects and data.
- **(guess)** Students code in the browser-based p5.js Web Editor, so no installs are needed.
- Every sketch is also translated into AP pseudocode. The exam uses the College Board reference sheet, which has 1-indexed lists, the arrow for assignment, and REPEAT UNTIL. p5.js uses JavaScript, which has 0-indexed arrays, so this needs explicit practice.

**The 2026-27 exam** ([College Board exam overview](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam)):

| Part | Weight | What it is |
| --- | --- | --- |
| Multiple choice | 70% | 70 questions in 120 minutes |
| Create performance task + written response | 30% | Program code, video and Personalized Project Reference (9 in-class hours), plus 2 written questions on exam day |

All three Create components must be submitted as final by April 30, 2027, at 11:59 p.m. Eastern (8:59 p.m. Pacific), and the exam is May 14, 2027. The College Board is redesigning the course for 2027-28 with an AI focus, so this map is for the current version.

**Big Idea weights on the multiple-choice section** (verified against the [current Course and Exam Description](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf), printed p. 21, on December 10, 2026):

| Big Idea | MCQ weight | Days in this map |
| --- | --- | --- |
| 1 Creative Development (CRD) | 10-13% | 12 |
| 2 Data (DAT) | 17-22% | 22 |
| 3 Algorithms and Programming (AAP) | 30-35% | 45 |
| 4 Computing Systems and Networks (CSN) | 11-15% | 13 |
| 5 Impact of Computing (IOC) | 21-26% | 18 |

LO codes below were checked against the current CED. The project-to-LO assignments are proposed teaching alignments, not College Board endorsements or proof of complete coverage. See [verification notes](../research/college-board-verification.md).

## Big Idea 1: Creative Development (12 days)

Creative Development opens the year because p5.js makes a first program visible in minutes. It also sets the habits the Create task depends on: planning, testing, commenting and crediting code.

| Project | What students build | LOs | Days |
| --- | --- | --- | --- |
| 1.1 Self-portrait sketch | A static portrait from shapes, color and coordinates, then made interactive with mouseX and mouseY | CRD-2.A, CRD-2.B, CRD-2.C, CRD-2.D, CRD-2.E | 4 |
| 1.2 Pair-programmed toy | In pairs, a small interactive toy (a drum pad or a paint brush) built from a written plan, with driver and navigator roles swapped every 10 minutes | CRD-1.A, CRD-1.B, CRD-1.C, CRD-2.F, CRD-2.G | 4 |
| 1.3 Bug hunt gallery | Students fix a set of broken sketches, log syntax, logic and run-time errors, discuss simulated fixed-width overflow, credit the supplied code, then write expected-output tests for a classmate's toy | CRD-2.I, CRD-2.J, CRD-2.H | 4 |

- **Exam link:** Every sketch gets a comment header naming its purpose, inputs and outputs, which is the language of Written Response 1.
- **(guess)** 12 days assumes the first two weeks also cover classroom setup and Web Editor accounts. If your students code already, this could drop to 8.

## Big Idea 2: Data (22 days)

Data is where p5.js shines, because students can see bits, pixels and datasets as pictures. The unit splits into representing data (binary, pixels, compression) and using data (CSV files and visualization).

| Project | What students build | LOs | Days |
| --- | --- | --- | --- |
| 2.1 [Binary Light Board](../sketches/binary-light-board/) | A row of 8 clickable bulbs that shows the decimal value, then a version with a 4-bit limit that visibly overflows | DAT-1.A, DAT-1.B, DAT-1.C | 6 |
| 2.2 Pixel lab | Load a photo, read its pixels array, and write filters (grayscale, invert, posterize). Students then shrink the color depth (lossy) and compare it with a reversible run-length encoding exercise (lossless) | DAT-1.A, DAT-1.D, AAP-2.O | 7 |
| 2.3 [Data Portrait](../sketches/data-portrait/) | Load a CSV with loadTable (school survey, weather or a public dataset), clean it, and draw a custom chart. Students inspect metadata (source, collection date and units) and write three claims the chart supports and one it cannot | DAT-2.A, DAT-2.B, DAT-2.C, DAT-2.D, DAT-2.E | 9 |

- **Exam link:** Multiple-choice items often ask what can be learned from data versus metadata, and about rounding and overflow. Project 2.1 models fixed-width overflow; add a decimal-rounding demonstration. Metadata is addressed in 2.3.
- **(guess)** Project 2.3 needs loops and arrays from Big Idea 3, so I place it after the first programming block in the pacing plan.
- **(guess)** Project 2.2 uses loadPixels, which can be slow on older Chromebooks. Small images (200 by 200) keep it workable.

## Big Idea 3: Algorithms and Programming (45 days)

Algorithms and Programming is the largest share of the exam and the core of the Create task, so it gets three projects split across two blocks of the year. Each project ends with students rewriting a key part of their sketch in AP pseudocode.

| Project | What students build | LOs | Days |
| --- | --- | --- | --- |
| 3.1 Bouncing world | Variables for position and speed, conditionals for wall bounces, and Boolean logic for a ball that changes color when two conditions hold | AAP-1.A, AAP-1.B, AAP-2.A, AAP-2.B, AAP-2.C, AAP-2.E, AAP-2.F, AAP-2.G, AAP-2.H, AAP-2.I | 12 |
| 3.2 Generative pattern machine | Nested loops make tiled patterns and generative art. random() and noise() add variation, and a procedure with parameters, such as drawFlower(x, y, size), is called many times | AAP-2.J, AAP-2.K, AAP-3.A, AAP-3.B, AAP-3.C, AAP-3.D, AAP-3.E | 14 |
| 3.3 Particle simulation and sorter | An array of particles (fireflies, raindrops or an epidemic model) with add, remove and traverse. Students then animate linear search, binary search and a sort, and time them on bigger lists. Add particle-label string expressions and compare equivalent algorithms | AAP-1.C, AAP-1.D, AAP-2.D, AAP-2.L, AAP-2.M, AAP-2.N, AAP-2.O, AAP-2.P, AAP-3.F, AAP-4.A, AAP-4.B | 19 |

- **Create practice.** In 3.3, identify where the program stores and uses a list to manage complexity. Find the student’s procedure and its call. Explain how a parameter affects the result and trace sequencing, selection and iteration inside the procedure. Follow the [student directions](https://apcentral.collegeboard.org/media/pdf/ap-csp-student-task-directions.pdf) for assessed work.
- **Index warm-up.** In [Constellation Maker](../sketches/constellation-maker/), which pair does the loop compare when `i = 1`? JavaScript uses indices 0 and 1. Rewrite that comparison using positions 1 and 2 in 2026–27 AP pseudocode.
- **(guess)** Undecidable problems (AAP-4.B) and heuristics (AAP-4.A) get one discussion day inside 3.3 rather than a sketch.
- **(guess)** I keep p5.js code plain (functions and arrays, no classes) until 3.3, where a simple object per particle helps. Tell me if you want to avoid objects entirely.

## Big Idea 4: Computing Systems and Networks (13 days)

Networks are hard to code for real in a beginner p5.js sketch, so these projects are simulations. Students model how the Internet behaves and then test their models against what they learned.

| Project | What students build | LOs | Days |
| --- | --- | --- | --- |
| 4.1 [Packet Journey](../sketches/packet-journey/) | Click two nodes on a drawn network. A message splits into numbered packets that take different routes, arrive out of order, and are reassembled. Students then delete a router and watch traffic reroute | CSN-1.A, CSN-1.B, CSN-1.C, CSN-1.E | 6 |
| 4.2 Parallel race | Animate one worker versus several workers finishing the same set of tasks. Students compute the speedup and find the step that cannot be split, which limits it | CSN-2.A, CSN-2.B | 4 |
| 4.3 Internet vs Web unplugged + sketch | An unplugged protocol game, then a short sketch that loads a JSON file from a URL to show the Web running on top of the Internet | CSN-1.B, CSN-1.D | 3 |

- **Exam link:** Multiple-choice items often ask for the minimum number of connections that can fail before two devices are cut off. Project 4.1 lets students test that directly.
- **(guess)** 4.3 depends on your school network allowing fetches to outside sites from the Web Editor. If it does not, a local JSON file works.

## Big Idea 5: Impact of Computing (18 days)

Impact of Computing is about a quarter of the exam but is often taught last and rushed. In this map it runs as a thread through the year, with two dedicated projects and short discussion days attached to the other units.

| Project | What students build | LOs | Days |
| --- | --- | --- | --- |
| 5.1 Cipher studio | A Caesar cipher sketch with a slider key, then a brute-force cracker that tries all 26 keys. Students contrast this with public key encryption, passwords and multifactor authentication, discuss privacy risks from stored personal data, then design a phishing awareness poster in p5.js | IOC-2.A, IOC-2.B, IOC-2.C | 8 |
| 5.2 Biased filter audit | Students use or build a simple face or skin-tone filter (ml5.js, a p5.js companion library) and test it on varied images. They write an impact report covering benefit, harm, bias, the digital divide and an unintended use | IOC-1.A, IOC-1.B, IOC-1.C, IOC-1.D | 6 |
| 5.3 Remix and license (thread) | Each project in the year credits its sources. One lesson covers Creative Commons, open source (p5.js itself) and crowdsourcing, using the p5.js Web Editor's public sketches as examples | IOC-1.E, IOC-1.F, CRD-2.H | 4 |

- **Exam link:** 5 of the multiple-choice questions use a reading passage about a computing innovation. Each impact report in 5.2 practices that reading.
- **(guess)** ml5.js models change often, and some districts block webcam use. A version with pre-chosen images and no webcam is a safe fallback.
- The 2027-28 redesign focuses on AI, so 5.2 also prepares you for that change.

## Year sequence

The year runs in nine blocks that total 136 days, leaving about 14 days for tests, assemblies and catch-up. Big Ideas are interleaved, not taught in numeric order, so each project has the coding skills it needs. Months are **(guess)** based on a late-August start.

1. **Sep:** Creative Development, projects 1.1 to 1.3 (12 days)
2. **Oct to Nov:** Programming block A, projects 3.1 and 3.2 (26 days)
3. **Dec to Jan:** Data, projects 2.1 to 2.3 (22 days)
4. **Late Jan:** Cipher studio, project 5.1 (8 days)
5. **Feb:** Programming block B, project 3.3, the Create task rehearsal (19 days)
6. **Early Mar:** Networks, projects 4.1 to 4.3 (13 days)
7. **Mar:** Impact report and licensing, projects 5.2 and 5.3 (10 days)
8. **Late Mar to mid Apr:** Create performance task, 9 in-class hours plus an intro day (12 days). Submit by April 30, 2027.
9. **Late Apr to May 13:** Exam review, including pseudocode drills, timed multiple-choice sets, and written response practice with each student's own Personalized Project Reference (14 days). Exam on May 14, 2027.

- **(guess)** I put the Create task in late March so students have every programming skill first, with a buffer before the April 30 deadline. Many teachers start it in February instead to leave more review time.

## Open questions for the teacher

Your answers to these will turn the guesses above into a real calendar.

- [ ] How many class days do you have before the May 14 exam, and how long is a period? Is it block or daily?
- [ ] What coding experience do most of your students bring?
- [ ] Is this map for the current school year (2026-27) or for 2027-28, when the College Board's AI-focused redesign begins?
- [ ] What devices do students use (Chromebooks, laptops), and are webcams and outside websites allowed in class?
- [ ] Do you already use a curriculum (Code.org, CS Awesome, your own) that this should fit around or replace?
- [ ] Would you rather start the Create task in February and give more time to review?
- [ ] Should sketches stay in plain functions and arrays, or are JavaScript objects and classes fine?

## Sources

- [AP CSP Exam Overview, College Board](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/exam), read December 10, 2026: exam format, Create task hours, 2027 dates and the 2027-28 redesign.
- [Current CED](https://apcentral.collegeboard.org/media/pdf/ap-computer-science-principles-course-and-exam-description.pdf), verified December 10, 2026: weights (printed p. 21), learning objectives (Big Ideas 1–5), and reference sheet (printed pp. 214–223).
- [Current student handouts](https://apcentral.collegeboard.org/media/pdf/ap-csp-student-task-directions.pdf), effective fall 2023: Create requirements and minimum class time.
- [Verification notes](../research/college-board-verification.md): corrections and unresolved redesign details.
