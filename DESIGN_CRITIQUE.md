# Design Critique: Wellness Tracker

**Date**: 2026-03-05
**Reviewer**: Design Director Audit (Deep Analysis)
**App**: Wellness Tracker (Expo/React Native, web-first)

---

## Anti-Patterns Verdict: MODERATE AI SLOP DETECTED

**Rating: 6/10 — Recognizably AI-generated but not the worst offender.**

### AI Tells Found:

1. **The Teal + Cream + Card Grid combo** — This is the #1 fingerprint of AI wellness apps from 2024-2025. Teal primary, cream background, white cards with subtle shadows, orange accent. It's the "Calm app starter kit." Every AI-generated health app looks exactly like this.

2. **Uniform card stacking** — The Today tab is a vertical scroll of identically-styled white cards with 12px border-radius, all the same horizontal margin, same padding. No variation in card treatment, no visual breathing room, no hierarchy between cards. It reads as "AI laid these out."

3. **Safe, predictable color usage** — Teal for positive, orange for warning, purple for AuDHD, green for gym. This is the exact color mapping every AI uses. No personality, no surprise, no opinion.

4. **DM Serif Display + DM Sans** — A perfectly fine pairing that says nothing. It's the Google Fonts equivalent of choosing "Montserrat" — technically correct, zero personality. Every AI reaches for DM Serif for "warmth."

5. **Subheading style: ALL CAPS, 9px, letter-spaced** — The classic AI section divider. Every generated wellness app has this identical pattern.

6. **Pill buttons everywhere** — Pills for wins, pills for tabs, pills for muscle groups, pills for ratings, pills for cravings, pills for sugar. It's pill-mania. AI loves pills because they're safe and generic.

7. **The streak bar with flame icon** — Duolingo-inspired gamification that every AI wellness app copies. The teal background + white text + gradient overlay is particularly AI-coded.

8. **Shadow recipe: `shadowOpacity: 0.10, shadowRadius: 10`** — The "Material Design Lite" shadow that AI applies uniformly to every card.

9. **StatBox triplets** — Appear in 4 analytics views (Week, AuDHD, Calendar, Body). All identical 3-column `borderTopWidth: 3` boxes. This is *the* most common AI dashboard pattern.

### What Saves It From Full AI Slop:
- The RoutineTimeline with animated connecting lines has genuine craft
- AuDHD symptom tracking is a genuinely thoughtful feature (not generic wellness)
- Red Day Protocol shows real understanding of the user's needs
- The content model is opinionated (not a generic dashboard)
- Cream background instead of pure white feels slightly warmer

---

## Overall Impression

**Gut reaction**: This feels like a well-organized spreadsheet wearing a wellness costume. It's functional and comprehensive, but emotionally flat. The app tracks *everything* but celebrates *nothing*. For someone managing chronic illness and neurodivergence, this should feel like a supportive companion — instead it feels like a clinical intake form that never ends.

**The single biggest opportunity**: The Today tab is a **wall of inputs**. A user opens the app and sees 10+ sections demanding data entry. This is the opposite of what someone with executive dysfunction needs. The app should feel like a gentle conversation, not a tax form.

---

## What's Working

### 1. The Routine Timeline (RoutineTimeline.tsx)
The vertical timeline with animated dots, connecting lines, and tappable labels is the best component in the app. It communicates "this is your day, here's where you are in it." The color fill from grey to teal creates satisfying visual progression. This is what the rest of the app should aspire to.

### 2. Color-Coded Tab Identity
AuDHD = purple, Gym = green, Today = teal. Smart information design. Each tab has its own personality through its accent color, which aids wayfinding. The purple AuDHD cards with Lucide icons (Ear, Repeat, HeartCrack) feel particularly well-designed — the icon mapping is thoughtful.

### 3. The Red Day Protocol
"Hard days — this is enough." This single component shows more emotional intelligence than most health apps. It's concise, actionable, and compassionate. The orange accent distinguishes it from the teal-dominant UI. This is the design ethos the whole app needs more of.

---

## Priority Issues

### Issue 1: Information Overload on Today Tab (CRITICAL)

**What**: The Today screen has 10 sections stacked vertically: streak, win selector, routine timeline, supplements, symptom sliders, cravings, nutrition (with 3 sub-sections), achievements, notes, and red day protocol. That's ~15 distinct input groups before you hit Save.

**Why it matters**: The primary user has executive dysfunction as a core symptom. Presenting a wall of inputs is the *worst possible* UX for this audience. It creates decision paralysis, makes the app feel like a chore, and guarantees incomplete entries. Users will either abandon or only fill in the top 3 sections.

**Fix**:
- Progressive disclosure: collapse sections by default, expand on tap
- Or: smart defaults — pre-fill from yesterday's data, only ask what changed
- Visual grouping with clear priority (what matters most should be most prominent)
- Make "Save Today" sticky/floating instead of buried at bottom
- Consider a "quick log" mode for bad days

**Command**: `/simplify`

---

### Issue 2: Every Card Looks the Same (HIGH)

**What**: White card, 12px radius, 14px padding, same shadow, same margin. Every section uses identical Card treatment. The StreakBar is the only element that breaks the pattern.

**Why it matters**: When everything has the same visual weight, nothing has visual weight. The symptom sliders (critical health data) look identical to food notes (nice-to-have). There's no information hierarchy within the scroll.

**Fix**:
- Vary card treatments: some sections don't need cards (routine timeline could be full-bleed)
- Use background color variation to group related sections
- Make the most important daily input (win selector + symptoms) visually dominant
- Reduce or remove cards from less critical sections
- Consider borderless layouts for some sections

**Command**: `/bolder`

---

### Issue 3: Color Palette is Generic and Flat (HIGH)

**What**: Teal + cream + orange is the AI wellness app starter pack. The colors communicate "generic health app" not "personal chronic illness companion." Purple for AuDHD and green for gym are purely categorical — no emotional resonance.

**Why it matters**: Color should create mood, not just categorize. Someone with chronic pain opening this app should feel comforted, not clinical. The palette lacks warmth, personality, or any sense that a human designer made deliberate choices.

**Fix**:
- Warm up the cream background (slightly more yellow/warm)
- Add depth with richer, more saturated accent moments
- Use color to create emotional zones: calming for check-in, energizing for gym, grounding for AuDHD
- Break the teal monotony with a secondary color that has personality

**Command**: `/bolder` and `/colorize`

---

### Issue 4: Typography Lacks Personality and Hierarchy (MEDIUM)

**What**: DM Serif Display is only used for the date header and streak number. Everything else is DM Sans at various weights. Section headers are ALL CAPS 12px bold — tiny and shouty. Body text is all 12-14px.

**Why it matters**: Typography is the primary tool for hierarchy in a text-heavy app. The heading font (DM Serif) is barely used, wasting the one typographic differentiator. 12px body text on mobile is below comfortable reading size for a fatigued user.

**Fix**:
- Use the serif heading font more boldly — card titles, section names, win selector
- Increase body text to 15-16px for readability
- Section headers should be bigger and more confident, not tiny uppercase
- Add typographic moments: achievements could use serif emphasis

**Command**: `/polish`

---

### Issue 5: No Empty/Zero States with Personality (MEDIUM)

**What**: Empty states are either "No measurements yet" or just blank. Loading is a standard ActivityIndicator. No first-time-use states that teach or encourage.

**Why it matters**: Empty states are the user's first impression of each section. "No measurements yet" is technically accurate but emotionally vacant. For a chronic illness app, empty states should feel encouraging.

**Fix**:
- Every empty state should invite action: "Ready to log your first measurement?"
- Loading states could show encouraging micro-copy
- First entry in each section should feel like a small celebration

**Command**: `/clarify` and `/delight`

---

### Issue 6: Zero Feedback on Progress or Achievement (MEDIUM)

**What**: No celebrations for maintaining a streak. No visual feedback when routine is complete. No encouragement when you fill in the AuDHD log. The "Three Things I Did Today" section has no warmth — just blank underlines.

**Why it matters**: This app is for chronic illness management. Users often deal with low motivation. The app should be their cheerleader, not their clipboard. Every completed action is a win that should be acknowledged.

**Fix**:
- Animate the streak number when it increments
- Show subtle celebration when all routine items are checked
- Add micro-interactions: pills should bounce, sliders should have visual feedback
- Empty states should be encouraging, not clinical

**Command**: `/animate` and `/delight`

---

## Minor Observations

| # | Issue | Severity |
|---|-------|----------|
| M1 | NutritionCard uses `'✓'` and `'○'` text characters instead of Lucide icons (violates project icon rule) | Low |
| M2 | `marginTop: 10` on every card creates metronomic rhythm — needs variation between section groups | Low |
| M3 | `paddingBottom: 40` on ScrollView barely clears tab bar — needs 60-80px | Low |
| M4 | Pill buttons use `activeOpacity: 0.7` uniformly but PillButton has scale animation — inconsistent | Low |
| M5 | No haptic feedback on any interaction (important for mobile confidence) | Low |
| M6 | AuDHD info card explaining the tracker is unnecessary after first use — should be dismissible | Low |
| M7 | Analytics 5-second polling is aggressive — should be event-driven or 30s+ | Low |
| M8 | Gym "Modified Session Protocol" looks like warning/error (orange border) — should feel like guidance | Low |
| M9 | RoutineEditor up/down chevrons are tiny touch targets | Low |
| M10 | Toast position `bottom: 82` is a magic number assuming tab bar height | Low |
| M11 | No dark mode support — significant gap for sensory-sensitive users | Medium |
| M12 | StatBox pattern duplicated in 4 analytics views — should be shared component | Low |
| M13 | Chart styling from react-native-chart-kit looks default/unstyled vs rest of app | Medium |

---

## Questions to Consider

1. **"What if this app greeted you differently on a hard day vs a good day?"** — If pain is high or the user selects "Minimum", the Today tab could show essentials + Red Day Protocol prominently instead of burying it at the bottom.

2. **"Does every section need its own card?"** — What if the routine timeline and feelings sliders lived on the background (no card), creating visual breathing room? Cards reserved for sections needing containment.

3. **"What would this app feel like if it celebrated small wins?"** — Checking off 3 routine items. Logging for 7 days straight. First body measurement. These are moments that could build emotional connection.

4. **"What if the Analytics tab told you one thing, really well?"** — Instead of 4 sub-tabs with stat grids, a single "Your Week" insight card, with detailed views secondary.

5. **"Why does Profile handle Body Goals and Routine editing?"** — These settings affect daily use but are buried under the last tab. Body Goals could live on Body tab. Routine editing accessible from Today tab.

6. **"Is the streak bar motivating or guilt-inducing?"** — For someone with chronic illness, a streak counter can feel punishing on bad days. The Red Day Protocol mitigates this but it's at the bottom of a long scroll.

---

## Summary Scorecard

| Dimension | Score | Notes |
|-----------|-------|-------|
| AI Slop Detection | 6/10 | Teal+cream+cards is the AI wellness starter pack |
| Visual Hierarchy | 4/10 | Everything same weight; no focus pull |
| Information Architecture | 7/10 | Solid structure, but Today tab overwhelms |
| Emotional Resonance | 3/10 | Clinical, not compassionate; no celebration |
| Discoverability | 5/10 | Hidden features, no guidance for new users |
| Composition & Balance | 5/10 | Consistent but monotonous; no rhythm variation |
| Typography | 4/10 | Runs small; heading font underused |
| Color with Purpose | 6/10 | Tab coding good; teal overused everywhere else |
| States & Edge Cases | 4/10 | Weak empty states; no loading personality |
| Microcopy & Voice | 6/10 | Red Day Protocol great; rest is clinical |
| **Overall** | **5.0/10** | **Solid foundation; needs personality, hierarchy, and soul** |

---

## Recommended Skill Priority

| Priority | Skill | Target |
|----------|-------|--------|
| 1 | `/bolder` | Break uniform cards, add visual hierarchy and personality |
| 2 | `/polish` | Fix typography sizing, spacing rhythm, interaction consistency |
| 3 | `/quieter` | Tone down competing elements, reduce visual noise on dense screens |
| 4 | `/simplify` | Progressive disclosure on Today tab, reduce cognitive load |
| 5 | `/colorize` | Add emotional color beyond categorical teal/orange/purple |
| 6 | `/delight` | Empty states, celebrations, micro-interactions |
| 7 | `/clarify` | Microcopy improvements, encouraging empty states |

---

*End of critique. The bones are good — the content model, data architecture, and user empathy are real. The design execution needs to match that ambition.*
