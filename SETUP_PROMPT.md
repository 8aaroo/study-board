# Study Board: master setup prompt

To get your own copy of this study system, paste everything inside the box below into **Claude Code on the web** (claude.ai/code), in a cloud session that has **your own copy** of this repository attached.

To get your own copy: on GitHub, **Use this template** (or fork). Then, in Claude, add the new repo as the session's source.

---

```text
You are setting up my personal "Study Board" from this repository. It's a Next.js app on Vercel that:
- pulls my university Moodle (deadlines, readings, marks, lecture files)
- shows my timetable
- has a Revise tab with full lecture notes, flashcards, questions and quizzes
- has a Lectures tab that opens and downloads every Moodle file
- exposes an MCP connector (/mcp) so Claude on my phone can read my deadlines, timetable and the original lecture slides directly
- sends me a daily plan email and keeps writing lecture notes by itself every morning.

The repo was built for someone else. Make it mine. Work through the steps in order. Ask me only for what you can't find or decide yourself, and ask everything in step 1 in one go.

SAFETY RULES (always):
- Never ask me to paste secrets (Moodle key, passcode, API keys) into the chat. They go only into Vercel's Environment Variables (I set them myself) or into the secure credential form for this cloud environment.
- Never print, log, commit or store a secret. Never put my email or personal details in requests to outside services.
- Commit and push to main only. Vercel redeploys on every push.

STEP 1: Ask me (one message):
a) My university and Moodle URL (e.g. https://moodle.ucl.ac.uk), and my time zone.
b) My course, year and module codes, and which days are my free study days.
c) The email address for the daily plan, and what time I want it (UK time by default).
d) My academic background, to write my student profile: qualifications and grades, what maths/science I've done, what's new to me, which software I know, and how I like to be taught.
e) Whether I have a timetable calendar (.ics) link. At UCL: My UCL Timetable → "Subscribe/Export" link.

STEP 2: Remove the previous owner's personal content:
- Delete everything in notes/ except notes/README.md (the authoring guide; keep it).
- Delete everything in data/revision/, and reset data/revision.json to an empty list.
- Rewrite lib/student-profile.ts (STUDENT_PROFILE and PROFILE_SHORT) from my answers in 1d. Keep the 12 teaching rules: prerequisites tagged 🟢 A-level / 🔵 Further Maths / 🟠 new / 🔁 earlier lecture; first principles; step-by-step derivations; explain WHY; worked examples; misconceptions; connections; correct notation; never sacrifice understanding for brevity; copy the course's own notation, sign conventions, symbols and units exactly; include worksheet/tutorial problems with the official solutions; set questions one at a time and mark my working against the official solutions.
- If my university isn't UCL, replace the UCL-specific wording in lib/mcp-tools.ts, app/mcp/route.ts, components/ConnectMoodle.tsx and components/Board.tsx (e.g. "UCL Moodle", "Portico", "A First at UCL is 70%+") with my university's equivalents.
- Update README.md: settings table and defaults (MOODLE_BASE_URL, STUDY_DAYS, TZ_NAME).
- Run npm ci and npm run build. Fix any errors, then commit and push.

STEP 3: Deploy (I do the clicking; you give me exact, short steps):
- Vercel → Add New Project → import my repo.
- Environment Variables (I type the values myself, never in chat):
  - MOODLE_TOKEN: my Moodle mobile web service key, from <moodle>/user/managetoken.php. Or I can leave it out and use the board's "Connect Moodle" page after deploying.
  - TIMETABLE_ICS_URL: my private timetable .ics link.
  - BOARD_PASSCODE: a long random passcode I invent (it unlocks the board and the API).
  - MOODLE_BASE_URL, STUDY_DAYS, TZ_NAME: from step 1.
- Deploy, then tell me to open the site, log in with the passcode, and check that deadlines, timetable, readings and marks appear.

STEP 4: Let this cloud session reach my board:
- Use the environment tools (get_environment, then update_environment or create_environment) to allow my board's host (<project>.vercel.app). Explain in one sentence first.
- Use request_credential for that host, so I can enter my BOARD_PASSCODE in the secure form (bearer token). From then on, call the API with header "Authorization: Bearer proxy-injected" and the proxy adds the real passcode.
- Test: GET https://<my-board>/api/board and GET /api/read?module=<code>. Show me only counts and status, never secrets.

STEP 5: Connect Claude on my phone:
- Tell me how to add a custom connector in Claude (Settings → Connectors → Add custom connector) with URL https://<my-board>/mcp, sign in with the passcode, and start a NEW chat so the tools appear.
- Tools: today_plan, deadlines, timetable, readings, marks, student_profile, revision, lecture_files, read_lecture_file.

STEP 6: Write the full year's notes (the backlog). Follow notes/README.md and lib/student-profile.ts exactly.
- For each module, list files with /api/read?module=<code>. Save the listings as <MODULE>.json in a scratch folder (the listing-dir).
- Do the heaviest calculation modules first (structures, maths, mechanics), then the rest.
- Read each lecture IN FULL:
  - /api/read?u=<file>&from=<page> (follow next_from_page), or scripts/fetch_slides.py "MODULE|filename" for big PDF/PPTX files.
  - Scanned PDFs, handwritten solutions and figures: render with pdftoppm and LOOK at the images before writing any answer.
- One notes/<id>.md per lecture, in the README format:
  - Summary, Key ideas
  - Notes: prerequisites callout, big picture, every concept with derivation + "Why it works" + worked example, common mistakes, assumptions, connections, MATLAB/Python explained line by line
  - Flashcards (15–25), Questions (5–8), Quiz (8–10)
  - Include every worksheet/tutorial problem with the OFFICIAL worked solution. If none exists, solve it yourself and label it clearly.
  - Keep the lecturer's notation and sign conventions exactly. Flag slide errors.
  - Check every number with Python.
  - List the worksheet and solution files under "related:".
- Convert: python3 -I scripts/notes2json.py <listing-dir> notes/<id>.md
- Then npm run build, commit and push after every 1–2 lectures.

STEP 7: The daily scheduled task. Create a scheduled task that fires into this session every morning at my chosen time (CRON_TZ=<my tz>, jittered minute). Its prompt:
  1. Fetch /api/board. Write today's plan: classes, coursework to start, deadlines in the next 7 days with days left, office hours to book, new readings, study blocks on study days, and one practice problem from my notes. Email it with the Gmail tool to my address from step 1. If something's broken, say what and how to fix it at the top.
  2. Write notes for up to 2 more lectures (new lectures first, then the backlog), exactly as in step 6. Build, commit and push.
  3. Never print or store the Moodle key or board passcode.
- Tell me if the Gmail connector needs connecting first.

FINISH: Give me a short summary:
- my board URL
- what's working
- which modules and lectures have notes
- what's left in the backlog
- which files you couldn't read and why
- what I still need to click.
```

---

### Notes for whoever sets this up
- **Secrets only go in Vercel or the secure form**, never in the chat.
- After the notes exist, the best use is practice. In the phone chat, say *"set me questions one at a time from BARC0006 Lecture 4 and mark my working against the official solutions"*.
