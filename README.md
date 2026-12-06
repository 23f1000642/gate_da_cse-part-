# GATE DA Guru: study app

A Hinglish study app for GATE Data Science & AI (DA), built topic by topic.

**Ready now:** Section 4, Programming, Data Structures & Algorithms (13 lessons, 101 questions).
**Coming next:** DBMS & Warehousing, Calculus & Optimization, Logic.

## How to open
- Online: https://23f1000642.github.io/gate_da_cse-part-/ (GitHub Pages)
- Offline: download the repo and double-click `index.html`. No install needed.

## What each lesson has
1. Kahani se concept (story-style explanation by an old teacher)
2. Diagrams and step-by-step animations (Aage / Peeche buttons)
3. ⚡ Tricks & formulas box
4. ⚠️ Common GATE traps
5. GATE-style MCQ / MSQ / NAT questions with **Answer check** and **Solution dikhao**
   (how to think → step-by-step solution → trick)

## App features
- **Home**: overall progress ring, "continue where you left off", clickable concept map
- **Practice**: one question at a time across all topics, filter by topic, level, or "jo galat hue"
- **Revision**: every trick and trap on one page
- **Progress**: topic-wise bars, weak topics, reset
- Bottom tab bar on phones, sidebar on laptops, light/dark mode
- **Installable** (PWA): on Chrome/Android tap "App install karo" (or menu → Add to Home screen); works offline after first open

Progress is saved in your browser on that device.

## Adding a new subject
Each lesson is one file in `data/<subject>/` that calls `addTopic({...})`. Add the file to `index.html`
and mark the subject `ready: true` in `js/registry.js`.
