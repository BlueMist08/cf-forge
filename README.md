# CF Forge — Zero-to-CF Interactive C++ & Competitive Programming Studio

**CF Forge** is a local full-stack C++ and Competitive Programming learning web app built with **React + Vite** on the frontend and **Express + local `g++`** on the backend. It takes you from zero C++ knowledge to Codeforces 1400–1900+ with interactive code breakdowns, original non-Codeforces practice problems, rating-tiered math training, problem-solving logic labs, and spoiler-free Codeforces IDs.

---

## Features

- **16 Structured Modules (Modules 0–12 + Placement Tracks P1–P3)** synced with the 149-lecture Love Babbar DSA playlist:
  - **0. Watch Videos**: Ordered short YouTube playlists (97+ verified videos across all modules and math tiers) with inline playback, watched tracking, and support for swapping or adding your own YouTube links.
  - **1. Learn & Explain**: "Before You Code" prerequisites, plain-English analogies, interactive **Line-by-Line Code Dissector** (with live `g++` custom input execution), visualizers, and quick checks.
  - **2. Practice (10 per module — 160 total)**: Original non-Codeforces C++ problems with progressive hints, step-by-step logic walkthroughs, **Crack the Logic** pre-code reasoning trainer, **Cold-Solve Mode**, and local `g++` judging.
  - **3. Codeforces IDs (207 unique IDs, Zero Hints)**: Spoiler-free clickable Codeforces Problem IDs (no names, tags, or technique hints) with manual & handle-sync solved checkboxes.
- **CF Maths Studio (800 – 1900+)**: 4 rating tiers (`800–1000`, `1100–1300`, `1400–1600`, `1700–1900+`) with runnable C++ math lessons, 20 quick math drills, 40 original math C++ problems, 70 spoiler-free Codeforces math IDs, and a collapsible Formula Cheat Sheet.
- **Logic & Thinking Lab**:
  - **Crack the Logic** pre-code 3-step puzzles (`Small Example` → `Key Observation` → `Edge-Case Trap`) with optional editor lock.
  - **12 "Why It Works" Proof Cards** (Invariants, Greedy Exchange, Two Pointers, Binary Search, Contribution, DP/Graphs).
  - **10 Problem-Solving & Intuition Videos** (Errichto, TLE Eliminators CP-31, Back To Back SWE, Colin Galen).
  - **Missed Observation Log**: Searchable 1-line insight journal.
- **Progress Backup & Restore**: Download/upload `.json` backups and save local disk snapshots (`server/data/backups/`).

---

## How to Run It on Your Laptop

### 1. Prerequisites
- **Node.js** (v18+ recommended) — [nodejs.org](https://nodejs.org/)
- **`g++` C++ Compiler**:
  - **Windows**: Install **MinGW-w64** (e.g. via MSYS2 or WinLibs) and make sure `g++` is on your `PATH` (or installed at `C:\mingw64\bin\g++.exe`).
  - **macOS**: Run `xcode-select --install` (or `brew install gcc`).
  - **Linux**: `sudo apt install g++` (or your distro's equivalent).

### 2. Clone & Install
```bash
git clone https://github.com/BlueMist08/cf-forge.git
cd cf-forge
npm install
```

### 3. Start the App
```bash
npm run dev
```
- Frontend runs on **http://localhost:5173/**
- Backend (`g++` judge + progress API) runs on **http://localhost:3001/**

Open **http://localhost:5173/** in your browser and start learning!

---

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, CodeMirror 6 (`@uiw/react-codemirror` + `@codemirror/lang-cpp`), Lucide Icons
- **Backend**: Node.js, Express, TypeScript (`tsx`), local `g++` sandboxed runner
