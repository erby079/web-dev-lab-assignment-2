# Responsive Personal Portfolio Website — Web Dev I Lab Assignment 3

A one-page, mobile-first responsive personal portfolio website built with pure HTML5 and advanced CSS3 techniques including Flexbox, CSS Grid, relative units (`rem`, `em`, `%`, `vw`, `vh`), media queries, smooth transitions, hover transforms, and `@keyframes` animations.

## Student Details

- **Name:** Bablu Kumar
- **Roll Number:** 2601730322
- **University:** K.R. Mangalam University
- **Repository:** https://github.com/erby079/web-dev-assignment-lab-3

## Project Structure

```text
web-dev-assignment-lab-3/
├── index.html                    # Semantic one-page portfolio (Header, Hero, About, Skills, Projects, Contact, Footer)
├── style.css                     # Mobile-first CSS3 with Flexbox, Grid, relative units & @keyframes animations
├── images/
│   ├── profile-avatar.svg        # Hero profile visual
│   ├── project-foodie.svg        # Foodie project thumbnail
│   ├── project-quizzer.svg       # Prompt Quizzer project thumbnail
│   ├── project-portfolio.svg     # DeveloperPortfolio thumbnail
│   └── project-api.svg           # Systems toolkit thumbnail
└── README.md                     # Lab description, responsive testing steps & rubric checklist
```

## CSS Techniques Implemented

1. **Flexbox Layout**: Used in the sticky header (`.header-inner`), two-column hero split (`.hero-flex`), CTA button groups, and responsive footer (`.footer-flex`).
2. **CSS Grid Layout**: Used for the Skills matrix (`.skills-grid`), Featured Projects cards (`.projects-grid`), About layout (`.about-grid`), and Contact form rows (`.form-row`).
3. **Relative Units**: Typography, spacing, containers, and section rhythm scale smoothly with `rem`, `em`, `%`, `vw`, and `vh`.
4. **Animations & Hover Effects**:
   - `@keyframes roleColorShift` animates the **"Full Stack Developer"** hero highlight smoothly through the theme accents.
   - `@keyframes fadeInUp` animates section entrances cleanly while respecting `prefers-reduced-motion`.
   - Smooth `transition` and `transform: translateY(-4px)` hover lifts on navigation links, buttons, skill cards, and project cards.

## Steps to View Responsive Behavior

1. Clone or download this repository and open `index.html` directly in Chrome, Edge, or Firefox (or serve via VS Code Live Server / GitHub Pages).
2. Press **F12** (Windows/Linux) or **Cmd + Option + I** (macOS) to open Developer Tools.
3. Click the **Toggle Device Toolbar** icon (`Ctrl + Shift + M`) to test responsive layouts across viewports.

### Breakpoints Tested

| Viewport Category | Width Tested | Media Query | Observed Layout Behavior |
| ----------------- | ------------ | ----------- | ------------------------ |
| **Mobile** | `390px × 844px` | Base mobile-first (`< 40rem / 640px`) | Hero stacks text above portrait; Skills, Projects, Contact form, and Footer stack in 1 column with zero horizontal scroll. |
| **Tablet** | `768px × 1024px` | `@media (min-width: 40rem)` | Navigation links appear inline in header; Skills and Projects switch to 2-column grids; Footer aligns horizontally. |
| **Desktop** | `1440px × 900px` | `@media (min-width: 64rem)` | Hero displays side-by-side Flexbox split (text left, portrait right); Skills expand to a 3-column grid; About switches to 2 columns. |

## Performance Metrics Checklist (5 / 5 Marks)

| Criterion | Marks | Implementation |
| --------- | ----- | -------------- |
| Flexbox & Grid Usage | 1 | Flexbox in Header/Hero/Footer + CSS Grid in Skills/Projects/About |
| Responsive Design | 1 | Mobile-first media queries verified at `390px`, `768px`, and `1440px` |
| Relative Units | 1 | Consistent `rem`, `em`, `%`, `vw`, `vh`, and `clamp()` sizing |
| Animations & Effects | 1 | `@keyframes` hero color animation + fade-in + hover `transform` & `transition` |
| Code Quality | 1 | Clean semantic HTML5 landmarks, commented `style.css`, and complete `README.md` |
