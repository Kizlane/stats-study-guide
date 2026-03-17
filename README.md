# Statistics Foundations — Complete Study Guide

A multi-page static website covering 26 statistics topics across 6 phases, with worked examples, practice problems, variants, and Python challenges.

## Running Locally

```bash
cd stats-study-guide
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

## Requirements

- **Internet connection** is required for MathJax (equation rendering) and Google Fonts to load.
- No build tools, frameworks, or dependencies needed — pure HTML, CSS, and vanilla JavaScript.

## Structure

| File | Contents |
|------|----------|
| `index.html` | Landing page with clickable phase cards |
| `phase1.html` | Topics 01–06: Probability & Descriptive Statistics |
| `phase2.html` | Topics 07–11: Inferential Statistics |
| `phase3.html` | Topics 12–15: Regression |
| `phase4.html` | Topics 16–18: Statistical Estimation |
| `phase5.html` | Topics 19–22: Simulation & Computation |
| `phase6.html` | Topics 23–26: Advanced Modelling |
| `styles.css` | Shared stylesheet |
| `nav.js` | Sidebar navigation, scroll highlighting, progress tracking |

## Features

- Sidebar navigation with cross-page links and scroll highlighting
- Per-page progress tracking with localStorage persistence
- Reveal/hide answer buttons for practice problems
- MathJax for equation rendering
- Syntax-highlighted Python code blocks
