# p5.js resources for AP CSP: a survey

Dec 10, 2026 · Saber Khan · Shareable doc: https://claude.ai/artifact/9qV8CtCorM9EfKW83U8hMa

## Summary

There is no open, current, full AP CSP course built on p5.js. The pieces exist: excellent p5.js teaching for Big Idea 3 (Coding Train, NYC's ICM curriculum, CMU 15-104), one AP-endorsed provider with a p5.js track (CodeTrain), and current ml5.js tutorials. What is missing is the AP layer on top of them.

- **Reuse:** link Coding Train videos and ml5 tutorials; adapt ICM lessons (CC BY-NC-SA) for the free course and workshop; build on Saber's own CC Fest Coding Camp sketches and concept bridges.
- **New:** p5.js lessons for Big Ideas 2, 4, and 5; AP pseudocode and p5.js side by side; exam-style practice; scored-style Create task exemplars in p5.js; and ml5.js lessons for the 2027-28 AI Create Project.
- **Watch:** most existing material targets p5.js 1.x, and the redesign's approved-language list (due summer 2027) has not said whether JavaScript is in.

Related: [p5.js and AP CSP: current CED and 2027-28 redesign](https://claude.ai/artifact/S5B4qSjwMnirwyorTVw5eT).

## AP CSP curricula and syllabi

Only one College Board endorsed provider, CodeTrain, builds a full AP CSP year on p5.js. None of the 28 endorsed providers names p5.js on the College Board list ([source](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/classroom-resources/curricula-pedagogical-support)), and the closest open, high quality option (NYC ICM) is an AP prep course, not an AP course.

| Resource | Who made it | What it covers | Big Idea fit | License | How current | Quality notes |
| --- | --- | --- | --- | --- | --- | --- |
| [CodeTrain AP CSP programs](https://www.codetra.in/resources) | CodeTrain (Alberta-based PD provider; not The Coding Train) | One-year JavaScript program for full AP CSP; Version 3 is mostly p5.js; Replit examples; teacher bootcamp videos on p5.js | All 5 BIs claimed; BI 3 strongest | No license named; site says use "any way you like"; exemplars and walkthroughs gated behind paid PD | Site footer 2022; a Year B doc updated Mar 2024 ([doc](https://docs.google.com/document/d/1kfmS2boiui3CSaT0jV7PlFaCPHcSvApcLIxiQUEFMXQ)) | Only AP-endorsed p5.js path found. Lesson docs are long plan lists, not polished student pages. Worth a close read for pacing. |
| [Intro to Computational Media (ICM) 1.0](https://cs4all-icm.gitbook.io/introduction-to-computational-media-curriculum) | NYCDOE CS4All (Olivares, Park; lead writer Luisa Pereira) with Processing Foundation | 5 units: drawing and variables, interaction, loops/arrays/media, motion, functions and abstraction | BI 1 and BI 3 strong; draft AP CSP companion guide and social-implications guide (BI 5) | CC BY-NC-SA 4.0 | No date on page; 1.0 from about 2018 (unverified) | Best open p5.js HS curriculum. Calls itself an "AP CSP prep course". No BI 2 or BI 4 units. |
| [ICM JS 2.0](https://cs4all-icm.gitbook.io/js-intro-to-computational-media-2.0) | Courtney Morgan (NYCPS) | Faster rewrite of ICM aligned to NY State standards; includes an ml5 lesson; a Processing.py twin exists | BI 1, BI 3, some BI 5 | CC BY-NC-SA 4.0 | Undated; newer than 1.0 | No AP mapping. Good lesson structure (warm-up, code-along, reflection). |
| [Code To Learn CSP community, Unit 4: Programming in p5.js](https://codetolearn.tiged.org/principles/assignments/folder/4119) | TakingITGlobal for Educators; author likely "Couprie" (unverified) | 13-day p5.js unit on conditionals, Booleans, procedures inside an AP CSP sequence with Create task and exam-prep units | BI 3 | Not stated | Undated | Explicitly AP-aimed. Notes that loops come late so students see exam loop syntax. Looks related to CodeTrain's Alberta material (unverified). |
| [bensk/AP-CSP](https://github.com/bensk/AP-CSP) | GitHub user bensk (likely a NYC teacher; unverified) | Full AP CSP course site: Algorithms and p5, Internet, Building Apps, Digital Info, Big Data and Privacy, Performance Tasks | All 5 BIs | None shown | 329 commits; built for the pre-2020 framework (Explore task era, inferred from unit names) | Closest thing to an open p5.js AP CSP course. Needs updating to the 2020 CED and Create task rules. |
| [Matt Owen's AP CSP 180 blog](https://owencsp180.wordpress.com/) | Matt Owen, teacher | Day-by-day classroom log; p5.js tutorials and projects mixed with Code.org lessons | BI 3 plus Code.org units | Blog, no license | Posts from fall 2018 | Useful as a picture of a real classroom, not a reusable curriculum. |
| [CodeHS AP CSP in JavaScript](https://codehs.com/syllabus/9293) | CodeHS (endorsed) | Full AP CSP; graphics through Processing.js-style library, not p5.js | All 5 BIs | Proprietary | Built on 2020 framework | Shows that endorsed JS courses exist. Not p5.js. |
| [CodeHS Digital Art with p5.js](https://alb.codehs.com/course/p5-js/units) | CodeHS | 3 short units: first sketch, animation, interactivity | BI 3 (and BI 1) | Proprietary | Current | Short module only; no AP mapping. |

## Coding Train, Processing Foundation, and p5.js community resources

These are the richest free resources, but none is organized around AP CSP. They teach programming and creative practice well and leave the exam, the CED vocabulary, and Big Ideas 2, 4, and 5 to the teacher.

| Resource | Who made it | What it covers | Big Idea fit | License | How current | Quality notes |
| --- | --- | --- | --- | --- | --- | --- |
| [Code! Programming with p5.js](https://thecodingtrain.com/tracks) | Daniel Shiffman, The Coding Train | 35 videos: variables, conditionals, loops, functions, objects, arrays | BI 3 | Videos free; Coding Train code examples are generally open source (license per repo, unverified) | Recorded for p5.js 1.x | Gold standard for beginner video. Pace is long for a 50-minute class; best as flipped or reference. |
| [Working with Data and APIs in JavaScript](https://thecodingtrain.com/tracks) | Daniel Shiffman | 20 videos: fetch, JSON, storing and showing data, Node.js | BI 2, BI 4 | As above | p5 1.x era | Rare free material that reaches Big Ideas 2 and 4 in JS. Server side goes past CSP needs. |
| [The Nature of Code](https://thecodingtrain.com/tracks) (book and 67 videos) | Daniel Shiffman | Simulation: vectors, forces, genetic algorithms, neural networks | BI 3 (simulation is a CED topic), BI 5 via AI | Book text free online; open license on web edition (exact license unverified) | Book revised 2024 (unverified) | Strong for extension and the simulation topic. Too math heavy for most CSP students as a core text. |
| [p5.js Teachers' Guide to v2](https://p5js.org/tutorials/v2_transition/) | p5.js / Processing Foundation | What changes for classroom sketches in p5.js 2.x; compatibility add-ons; how to switch the Web Editor back to v1 | n/a | p5.js site content is CC BY-NC-SA (unverified) | Current (2025 to 2026) | Must read before writing new materials. Recommends v2 patterns for new lessons. |
| [p5.js Education Resources](https://p5js.org/education-resources) | Processing Foundation, community submitted | Directory: ICM, a 10th grade game course (Bolognesi), Whose AI? workshops, Happy Coding, many video series | Mixed | Per resource | Current directory | Good discovery list; no AP CSP entries. |
| [p5.js Teach archive](https://archive.p5js.org/teach/) | Community submissions | Workshop and course case studies; includes CC Fest | Mixed | Per entry | Mostly 2016 to 2022 | No entry mentions AP CSP. |
| [Processing Foundation Art + Code](https://processingfoundation.org/createcanvas/cc-fest) | Processing Foundation | PD for US K-12 art teachers using p5.js; workshops in Dallas (Aug 2026) and El Paso (Nov 2025) | BI 1, BI 3 | n/a | Active 2025 to 2026 | Possible partner or model for Saber and Randy's workshop. Aimed at art teachers, not CSP. |
| [Happy Coding semester guide](https://happycoding.io/teaching/guides/semester) | Kevin Workman | 15-week intro course plan in p5.js or Processing | BI 3 | Open source site (license type not named) | Feb 2017 | Clean, sequenced, but old and not AP aligned. |
| CC Fest ([archive entry](https://archive.p5js.org/teach/#case15), [Coding Camp tools](https://saberkhan372.github.io/CC-Fest-Coding-Camp/about.html)) | Saber (founder) and the CC Fest community | Teacher and student p5.js events since 2016; Coding Camp site with 21 concept bridges, 70 workshop tools, 44 starter sketches | BI 1, BI 3 | Saber's own | Active (Spring 2026 camp) | Saber's existing work. The concept bridges and starter sketches are a ready base for AP CSP lessons; none is mapped to the CED yet. |

## University courses

University p5.js courses are the best evidence that p5.js can carry a college-level intro, which matters for AP's goal of college credit. Their materials are mostly closed or art-school oriented, so they are models rather than reusable lessons.

| Course | Who | What it covers | Big Idea fit | Openness | How current | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| [CMU 15-104 Intro to Computing for Creative Practice](https://www.cs.cmu.edu/~15104/) | Tom Cortina, Carnegie Mellon | Shape, color, motion, interaction; sequencing, selection, iteration, recursion; arrays, files, trees; OOP; randomness and complexity | BI 3 strong; BI 2 (files) | Public schedule; assignments behind Autolab and Piazza | Fall 2025 | The strongest college parallel. Its topic list maps almost one to one onto CSP Big Idea 3. |
| [NYU ITP Intro to Computational Media](https://itp.nyu.edu/itp/icm) ([2018 syllabus repo](https://github.com/itpnyu/icm-2018)) | NYU ITP (Shiffman and others) | The origin of ICM; p5.js fundamentals, media, data | BI 3, BI 2 | Syllabi on GitHub | Repos 2017 to 2018; course ongoing | Source of the NYC high school ICM curriculum. |
| [Machine Learning for the Web](https://github.com/yining1023/machine-learning-for-the-web) | Yining Shi, NYU ITP | ml5.js and p5.js ML projects | BI 5, BI 3 | Open GitHub repo | Older (ml5 0.x era, unverified) | Good source of AI project ideas; code may need updating to ml5 1.x. |

Other p5.js university courses exist (Pomona creative coding slides, NYU IDM "p5 fundamentals" by Thiago Hersan), but none were found that map to AP CSP.

## Teacher blogs, repos, and conference sessions

Teacher-made p5.js material for CSP exists in small pieces, mostly from 2018 to 2020, and recent conference work treats p5.js as creative or cultural computing rather than AP prep.

- [Kelly Lougheed](https://medium.com/processing-foundation/createcanvas-interview-with-kelly-lougheed-part-1-ea2ee45abbf0) (LA teacher, May 2020 interview): used p5.js in a course that loosely follows AP CSP, mainly for pixels and image manipulation (BI 2). Her tutorials (Pong, Rainbow Paintbrush) are on her Medium profile. Short, classroom tested, not AP mapped.
- [CSTA 2025: Coding Guatemalan Huipiles with p5.js](https://csteachers.org/resources-library/coding-guatemalan-huipiles-with-p5-js/): high school culturally responsive pattern project (BI 3, BI 1). Slides need CSTA membership.
- [CSTA 2025: Teaching Creative Coding as an Artistic Practice](https://csteachers.org/resources-library/teaching-creative-coding-as-an-artistic-practice): research-backed framework for creative coding with p5.js. Slides need CSTA membership.
- [CSTA community thread, "Replacement for p5play"](https://community.csteachers.org/discussion/replacement-for-p5play?hlmlt=VT) (May 2024): a teacher lost access to p5play content; replies pointed to Unity, GameMaker, pygame, Construct, and Hack Club Sprig. Signal that game-library dependencies are a risk for course materials.
- [Introduction to Video Game Programming in High School with p5.js](https://archive.p5js.org/teach/#case1) (Emanuele Bolognesi, Italy, 2022): 10th grade game course with syllabus, tiered final projects, and student work.
- Code.org Game Lab: Code.org's CS Discoveries game tool is built on a p5.play fork ([code-dot-org/p5.play](https://code-dot-org.github.io/p5.play)). Code.org CSP itself uses App Lab, not p5. Not opened in detail (unverified beyond the repo name).
- [Student example: Daniel Shin's APCSP projects](https://danielkshin.dev/APCSP-Projects/): a student who later rebuilt his Create task game in p5.js. Shows the student portfolio angle.

Not found: a recent (2023 or later) CSTA or CC Fest session specifically titled AP CSP with p5.js. This is a visible gap Saber's workshop could fill.

## Create task examples in p5.js

No published, scored Create task written in p5.js was found. College Board lets students use any programming language ([FAQ](https://apcentral.collegeboard.org/courses/ap-computer-science-principles/course/frequently-asked-questions/what-programming-language-recommended-students-use-complete-create-performance-task)), so p5.js is allowed, but every public exemplar and "survival guide" found uses Python, App Lab, Snap!, or MakeCode.

What exists:

- Official scoring commentaries and Chief Reader reports ([2024 report](https://apcentral.collegeboard.org/media/pdf/ap24-cr-report-computer-science-principles-set-2.pdf), [2025 report](https://apcentral.collegeboard.org/media/pdf/ap25-cr-report-computer-science-principles-set-1.pdf)): language neutral; the place to learn what scorers reject.
- [Create Task Survival Guide](https://perryhighcs.github.io/Presentations/CSP/CreateTask/create-task-survival-guide.html) (Python, author unnamed): clearly states that event handlers like `onMousePress` do not count as student-developed procedures because the system calls them.
- CodeTrain and the Code To Learn CSP community both include a Create task unit after p5.js programming units, but sample student work is gated behind CodeTrain PD.
- [Constellation Maker](../sketches/constellation-maker/) is a classroom exercise for tracing a list and a procedure. Keep it separate from assessed work.

p5.js pitfalls a teacher resource must address (from the requirements above; the p5 mapping is our inference, not College Board guidance):

1. `setup()`, `draw()`, `mousePressed()`, and `keyPressed()` are called by p5, so they cannot be the student-developed procedure or its call. Students need their own function with a parameter, called from their own code.
2. The `draw()` loop repeats on its own. It is not the "iteration" in the algorithm; students need an explicit `for` or `while`.
3. Canvas drawing counts as output and mouse or keyboard events count as input, but the video must show input causing output.
4. Arrays must actually manage complexity (the list requirement), not just hold a few colors that could be separate variables.
5. The 2027-28 AI Create Project changes the PPR prompts (procedure and call, data collection, model and decision making), so p5.js plus ml5.js examples will need a rewrite then.

## ml5.js and AI lessons

ml5.js is current and works with p5.js 2.x, and good tutorials exist, but there is no ml5.js unit built for AP CSP or for the 2027-28 AI Create Project. This is the biggest opening for Saber's work.

| Resource | Who made it | What it covers | Big Idea fit | License | How current | Quality notes |
| --- | --- | --- | --- | --- | --- | --- |
| [ml5.js library and Learn page](https://ml5js.org/learn/) | NYU ITP/IMA and community | Pre-trained models (HandPose, BodyPose, FaceMesh, ImageClassifier), neuralNetwork for training your own | BI 5 (AI impact), BI 2 (data), BI 3 | Open source (license not stated on pages read; MIT per repo, unverified) | 1.x; [p5.js 2.0 support post](https://ml5js.org/blog/using-ml5-with-p5-2/) July 2025 | Tutorials, not lessons. No teacher guide or curriculum. |
| [Beginner's Guide to ML in JavaScript with ml5.js](https://thecodingtrain.com/tracks/ml5js-beginners-guide/ml5/0-introduction/patt-vira) | Daniel Shiffman, guest Patt Vira | 29 videos rebuilt for ml5 1.0: classification, pose, training a neural network | BI 5, BI 2, BI 3 | Free videos | Rebuilt 2024 for ml5 1.0 | Best current ML video series for p5.js. |
| [ICM 2.0 lesson: Images and Arrays with ml5](https://cs4all-icm.gitbook.io/js-intro-to-computational-media-2.0/unit-3-arrays-loops-media/u3la3.2-images-and-arrays-with-ml5) | NYCPS (Courtney Morgan) | Image array plus MobileNet classifier; bias readings; hypothesis testing | BI 3 (lists), BI 5 (bias) | CC BY-NC-SA 4.0 | Undated; uses older MobileNet API (code may need ml5 1.x update) | The only classroom-ready p5 plus ml5 lesson found. Model for how to pair code with an ethics discussion. |
| [Whose AI? Workshop Curriculum](https://p5js.org/education-resources) | Carrie Sijia Wang | Workshops for young people on AI's social implications | BI 5 | Not checked | Listed on current p5.js site | Not opened; listed in the p5.js directory (unverified details). |
| [Machine Learning for the Web](https://github.com/yining1023/machine-learning-for-the-web) | Yining Shi, NYU ITP | Graduate-level ml5.js and p5.js course | BI 5, BI 3 | Open repo | ml5 0.x era (unverified) | Project ideas; too deep for CSP as is. |
| [CMU AI K-12 modules](https://www.cmu.edu/ai-sdm/education/k-12/curricular-modules/index.html) | Carnegie Mellon (NSF funded) | Foundations, classification, neural nets, NLP; uses Teachable Machine, TensorFlow Playground, Colab | BI 5 | Not stated | Current (2026) | No p5.js; pairs well with Coding Train's Teachable Machine plus ml5 track. |

The Coding Train also has a short Teachable Machine track (train in the browser, run in p5.js with ml5). That path fits CSP students who cannot code a model from scratch and matches the redesign's Data Collection and Model and Decision-Making prompts.

## Gaps, reuse, and where Saber's work is new

Big Idea 3 is well covered by existing p5.js material; Big Ideas 2, 4, and 5, exam prep, and the 2027-28 AI project are close to empty.

| Area | What exists in p5.js | Reuse | Gap Saber's work fills |
| --- | --- | --- | --- |
| BI 1 Creative Development | ICM projects, CC Fest sketches, CSTA huipiles session | High: remix project prompts and iteration routines | Explicit CED language (program design, collaboration, debugging, documentation) attached to creative projects |
| BI 2 Data | Pixel and image lessons (Lougheed, ICM), Coding Train data and APIs | Medium | Binary, compression, and data-cleaning lessons in p5.js; small datasets students visualize |
| BI 3 Algorithms and Programming | Coding Train, ICM 1.0 and 2.0, CMU 15-104, Happy Coding, CodeTrain | High: videos and units can be linked rather than rewritten | Side-by-side AP pseudocode and p5.js; drills on exam topics p5 skips (list procedures, binary search, undecidability, efficiency) |
| BI 4 Computer Systems and Networks | Almost nothing; Coding Train web sockets track | Low | Visual simulations of packets, routing, fault tolerance, parallel vs. sequential time |
| BI 5 Impact of Computing | ICM social-implications guide (draft), ICM ml5 bias lesson, Whose AI? | Medium | Short impact case studies tied to students' own sketches; MCQ-style practice |
| Exam MCQ practice | None in p5.js style | None | p5.js-flavored practice sets with AP pseudocode twins |
| Create task in p5.js | No public scored exemplar | None | Annotated p5.js exemplars that avoid the event-handler and draw-loop traps |
| 2027-28 AI Create Project | ml5 tutorials only | Medium: Teachable Machine plus ml5 path | First ml5.js lessons mapped to the new PPR prompts |
| Teacher PD for AP CSP with p5.js | CodeTrain paid PD; Art + Code for art teachers; CC Fest (general) | Medium | A CSP-specific p5.js workshop (Saber and Randy) |
| Currency | Most material is p5.js 1.x | Needs checking | New lessons written in p5.js 2.x patterns per the [teachers' guide](https://p5js.org/tutorials/v2_transition/) |

Licensing note: ICM (CC BY-NC-SA) can be adapted for a free course or workshop, but a commercial textbook could not include its text without permission. Link to Coding Train and ml5 materials rather than copying them. CodeTrain's "use any way you like" line is not a formal license; ask before reusing in a book.

## Method and unverified items

Searched the web on 10 Dec 2026 and opened each linked page cited above unless marked otherwise. Items marked "unverified" came from a search result title, a page that did not state the fact, or general knowledge.

Still to check:

- Exact licenses for Coding Train code, The Nature of Code web edition, p5.js site content, and ml5.js.
- Whether CodeTrain's one-year p5.js program has been updated since 2024, and whether it will be re-endorsed for 2027-28.
- Who "bensk" and the Code To Learn author are, and whether either would share or co-develop.
- Teachers Pay Teachers and Google Drive collections were not searched (paid or login walled).
- CSTA 2026 conference sessions were not reviewed; full slides need CSTA membership.
