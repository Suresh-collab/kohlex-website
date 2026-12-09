# Software logos and quiet motion — short design

Date: 8 December 2026. Decision logged in `Questioner Asked/Decisions.html`.

## Why
The user wants the site to look more impressive to prospective customers: real software
logos instead of plain words, and some motion while browsing, without making the site
slower on any device.

## Goals
- Add PLS-POLE (Bentley) as structural analysis software.
- Show tools as logos: on About (grouped) and as one strip on the homepage.
- Quiet, professional motion: the hero drawing draws itself; sections ease in on scroll;
  pages crossfade; before/after slider on two case studies; small hover effects.

## Non-goals / anti-goals
- No 3D viewers, video backgrounds or animation libraries. No runtime JS added beyond
  a few lines for the slider.
- Failure even if it "works": any page dropping below Lighthouse mobile 95 performance
  (baseline 97–100), layout shift from animation, motion for reduced-motion users, or a
  logo that implies partnership/endorsement.

## Approaches considered
1. **CSS-native motion + build-time inline SVG logos (chosen).** Scroll-driven animations
   (`animation-timeline: view()`), cross-document view transitions, SVG stroke drawing.
   Zero runtime cost; browsers without support simply show the page as now.
2. GSAP / Motion One with IntersectionObserver. More control, works everywhere, but adds
   20–40 KB of JS and main-thread work on every page. Rejected for the speed goal.
3. Lottie / video hero. Rich, but heavy on mobile and off-brand for "quiet". Rejected.

## Decisions (mine, approved via "go with your pick")
- PLS-POLE only; PLS-CADD / PLS-TOWER left out until confirmed.
- Logos from the `simple-icons` set (CC0 paths), rendered at build time as inline SVG.
  SolidWorks shows the Dassault Systèmes mark, Inventor the Autodesk mark. Onshape,
  Smartsheet, Everhour and PLS-POLE have no free logo: neutral initials tile until Kohlex
  supplies official files from the vendors' press kits. Scrum (a method) gets a plain
  sprint-loop icon. Grey by default, brand colour on hover; full colour on touch devices.
  Line under the logos: trademarks belong to their owners.
- Before/after slider uses a native range input (keyboard and touch work for free).
- Everything off under `prefers-reduced-motion: reduce`.

## Check
Lighthouse mobile (perf + a11y) on six pages before and after, same script.
