# Comprehensive Audit Report — Wellness Tracker

**Date**: 2026-03-05 (v2 — post-design-overhaul)
**Scope**: Full application audit (accessibility, performance, theming, responsive, anti-patterns)
**Files audited**: 40+ source files across app/, components/, hooks/, lib/, config/

---

## Anti-Patterns Verdict: 7.5/10 — PASS

The app has moved significantly past AI slop since the initial critique. The warmer color palette (`#0d6b5e` teal, `#f5f2eb` cream, `#2a2521` text) feels authored. Space Grotesk headings with negative letter-spacing give real typographic personality. The three-tier card system (default/light/tinted) creates genuine visual hierarchy.

**Remaining AI tells:**
- PillButton border-radius 10px is better than full-pill 20px, but still used for *everything* (wins, cravings, tabs, muscle groups)
- StatBox pattern still appears in 4 analytics views, though redesigned with left-alignment
- Section headers follow a single pattern throughout — no variation

**What passes:**
- No gradient text, glassmorphism, or glowing accents
- Warm, golden-tinted palette — not the teal+cream AI starter pack anymore
- Heading font used boldly with tight tracking
- Time-of-day greeting adds genuine personality
- Micro-interactions (overshoot-settle, press scale) feel crafted

---

## Executive Summary

| Severity | Count |
|----------|-------|
| Critical | 4 |
| High | 6 |
| Medium | 8 |
| Low | 5 |
| **Total** | **23** |

**Top 5 issues:**
1. `textLight` (#958b7f) fails WCAG AA contrast on all backgrounds (2.78–2.99:1)
2. `amber` (#d4860a) fails WCAG AA for normal text on white/amberLight (2.69–2.84:1)
3. Zero `accessibilityRole`/`accessibilityLabel` props across all 36 interactive components
4. Zero `React.memo` usage — all 36 components re-render on parent change
5. 5 unused npm packages inflating bundle (DM Sans, DM Serif Display, react-native-reanimated, expo-symbols, expo-web-browser)

**Overall quality score: 7/10** — Strong foundation with real personality; accessibility and performance are the gaps.

---

## Critical Issues

### C1: `textLight` fails WCAG AA contrast

**Location**: `config/theme.ts:21` → used in 20+ components
**Category**: Accessibility
**Contrast ratios measured**:
- On `cream` (#f5f2eb): **2.99:1** ❌
- On `warmGray` (#edeae3): **2.78:1** ❌
- On `white` (#fdfcfa): **3.26:1** (passes large text only)
**Impact**: Secondary text (labels, timestamps, descriptions, empty states) is illegible for low-vision users.
**WCAG**: 1.4.3 Contrast (Minimum) — Level AA
**Fix**: Darken `textLight` to ~`#7a7068` (≈4.5:1 on cream).
**Command**: `/normalize`

### C2: `amber` fails WCAG AA contrast for body text

**Location**: `config/theme.ts:33` → StreakBar, AchievementsCard, index.tsx
**Category**: Accessibility
**Contrast ratios measured**:
- On `white` (#fdfcfa): **2.84:1** ❌
- On `amberLight` (#fdf5e6): **2.69:1** ❌
**Impact**: Achievements title (20px) and celebration messages fail contrast.
**WCAG**: 1.4.3 Contrast (Minimum) — Level AA
**Fix**: Darken `amber` to ~`#a06808` (≈4.5:1 on white), or use for decorative only and switch text to `textMid`.
**Command**: `/normalize`

### C3: No accessibility roles on any interactive component

**Location**: All 36 component files with TouchableOpacity
**Category**: Accessibility
**Description**: Zero instances of `accessibilityRole`, `accessibilityLabel`, or `accessibilityState`. Screen readers cannot identify buttons, tabs, checkboxes, or sliders.
**Impact**: App is completely unusable with VoiceOver/TalkBack.
**WCAG**: 4.1.2 Name, Role, Value — Level A
**Fix**: Add `accessibilityRole="button"` to all buttons, `"tab"` to PillTabs, `"checkbox"` to toggles, `accessibilityLabel` with descriptive text.
**Priority files** (by usage frequency):
1. `PillButton.tsx` — used everywhere
2. `SaveButton.tsx` / `StickyActionBar.tsx`
3. `PillTabs.tsx`
4. `WinSelector.tsx`
5. `RoutineTimeline.tsx`
6. `SupplementChecklist.tsx`
7. `NutritionCard.tsx`
8. `SymptomCard.tsx`
9. `ExerciseCard.tsx`
10. `LoginCard.tsx` / `RoutineEditor.tsx`
11. `CalendarView.tsx` / `AuDHDView.tsx`
**Command**: `/harden`

### C4: Date key string comparison bug

**Location**: `app/(tabs)/index.tsx:34-35`
**Category**: Bug
**Description**: `viewingKey < todayKey()` uses string comparison on `YYYY-M-D` format. Fails across month boundaries: `2026-9-30` > `2026-10-1` (string "9" > "1").
**Impact**: Forward chevron incorrectly enabled/disabled for October–December vs single-digit months.
**Fix**: Compare using `keyToDate(viewingKey).getTime() < keyToDate(todayKey()).getTime()`.
**Command**: `/polish`

---

## High-Severity Issues

### H1: Zero `React.memo` — unnecessary re-renders

**Location**: All 36 component files
**Category**: Performance
**Description**: No component uses `React.memo`. Home tab renders 12+ children. Any state change (typing in notes) re-renders StreakBar, WinSelector, RoutineTimeline, all sliders, etc.
**Impact**: Input lag and janky scroll on lower-end devices.
**Fix**: Wrap stable components in `React.memo`: StreakBar, RoutineTimeline, SupplementChecklist, NutritionCard, RedDayProtocol, AchievementsCard, SymptomSliders, CravingsPills.
**Command**: `/optimize`

### H2: All animations use `useNativeDriver: false`

**Location**: 15+ component files, ~50 animation instances
**Category**: Performance
**Description**: Every `Animated.timing`/`Animated.spring` uses `useNativeDriver: false`. Many scale/opacity-only animations could use `true`.
**Impact**: All animations run on JS thread. Stutter during state updates.
**Fix**: Audit each animation. Use `useNativeDriver: true` for pure transform/opacity (PillButton press, Card entrance, StickyActionBar slide). Keep `false` for color interpolation only.
**Command**: `/optimize`

### H3: 5 unused npm packages

**Location**: `package.json`
**Category**: Performance / Bundle size
**Unused packages**:
- `@expo-google-fonts/dm-sans` — old font, replaced by Inter
- `@expo-google-fonts/dm-serif-display` — old font, replaced by Space Grotesk
- `react-native-reanimated` + `react-native-worklets` — never imported
- `expo-symbols` — never imported
- `expo-web-browser` — never imported
**Impact**: ~200KB+ dead code in bundle.
**Fix**: `npm uninstall @expo-google-fonts/dm-sans @expo-google-fonts/dm-serif-display react-native-reanimated react-native-worklets expo-symbols expo-web-browser`
**Command**: `/optimize`

### H4: ExerciseCard remove button touch target too small

**Location**: `components/gym/ExerciseCard.tsx:130` — `padding: 6`
**Category**: Accessibility
**Description**: Remove (X) button total touch target ~28x28px. Minimum is 44x44px.
**WCAG**: 2.5.8 Target Size — Level AA
**Fix**: `padding: 12` or `minWidth: 44, minHeight: 44`.
**Command**: `/harden`

### H5: No keyboard focus indicators (web)

**Location**: All interactive components
**Category**: Accessibility
**Description**: No custom focus styles. Web keyboard users have no indication of focus position.
**WCAG**: 2.4.7 Focus Visible — Level AA
**Fix**: Add `:focus-visible` equivalent styles (outline or border change) to all interactive elements.
**Command**: `/harden`

### H6: Hidden StickyActionBar still in accessibility tree

**Location**: `components/ui/StickyActionBar.tsx:47`
**Category**: Accessibility
**Description**: When `visible={false}`, bar is translated off-screen but screen readers can still reach the button.
**Fix**: Add `accessibilityElementsHidden={true}` and `importantForAccessibility="no-hide-descendants"` when not visible.
**Command**: `/harden`

---

## Medium-Severity Issues

### M1: Hardcoded rgba values in StreakBar (10+ instances)
**Location**: `components/today/StreakBar.tsx`
**Category**: Theming
**Fix**: Derive from theme colors with opacity utility.
**Command**: `/normalize`

### M2: No dark mode support
**Location**: `config/theme.ts`
**Category**: Theming
**Impact**: Users with sensory sensitivity (core audience) have no dark option.
**Command**: `/colorize` (long-term)

### M3: RoutineEditor timeInput fixed 65px width
**Location**: `components/profile/RoutineEditor.tsx:160`
**Category**: Responsive
**Fix**: Use `minWidth: 65, flexShrink: 1`.
**Command**: `/adapt`

### M4: Analytics polls every 5 seconds
**Location**: `app/(tabs)/analytics.tsx`
**Category**: Performance
**Fix**: Replace `setInterval` with `useFocusEffect` (already used on other tabs).
**Command**: `/optimize`

### M5: No error boundaries on tab screens
**Location**: `app/(tabs)/*.tsx`
**Category**: Resilience
**Fix**: Wrap each tab's content in error boundary.
**Command**: `/harden`

### M6: Read-only mode inputs still focusable on web
**Location**: `app/(tabs)/index.tsx` — past date viewing
**Category**: UX
**Fix**: Add `pointerEvents: 'none'` to content wrapper when `readOnly`.
**Command**: `/polish`

### M7: Toast not announced by screen readers
**Location**: `components/ui/ToastProvider.tsx`
**Category**: Accessibility
**WCAG**: 4.1.3 Status Messages — Level AA
**Fix**: Add `accessibilityLiveRegion="polite"` and `accessibilityRole="alert"`.
**Command**: `/harden`

### M8: WinSelector bgLight hardcoded outside theme
**Location**: `components/today/WinSelector.tsx:14` — `bgLight: '#e4edec'`
**Category**: Theming
**Fix**: Derive from theme or add `tealLighter` to palette.
**Command**: `/normalize`

---

## Low-Severity Issues

### L1: `#fdfcfa` hardcoded in 3 files instead of `colors.white`
**Location**: StreakBar.tsx:191, ExerciseCard.tsx:126, WinSelector.tsx:66
**Command**: `/normalize`

### L2: StickyActionBar mixes `useNativeDriver` values
**Location**: `components/ui/StickyActionBar.tsx:24,34,35`
**Command**: `/optimize`

### L3: HistoryTable and WeekView lack empty→populated transition
**Location**: `components/body/HistoryTable.tsx`, `components/analytics/WeekView.tsx`
**Command**: `/animate`

### L4: Onboarding not updated with new design system
**Location**: `app/onboarding.tsx`
**Command**: `/onboard`

### L5: Verify ProfileCard component exists and is current
**Location**: `components/profile/ProfileCard.tsx`
**Command**: Manual check

---

## Positive Findings

1. **Theme centralization** — All tokens in one file, easy to audit/update
2. **Card variant system** — default/light/tinted/flush creates genuine hierarchy
3. **Dirty tracking** — JSON snapshot with `savedRef` is simple and correct
4. **Date navigation UX** — "Tap to return to today", disabled forward chevron, read-only banner
5. **Micro-interactions** — Overshoot-settle, press scale, animated ProgressBar fill
6. **Warm microcopy** — "Every step, done." / "Still up? Be gentle with yourself."
7. **Clean font loading** — Only used fonts loaded, no legacy imports in `_layout.tsx`
8. **Responsive layouts** — `flexBasis` + `flexGrow/Shrink`, percentage grids

---

## Recommended Command Sequence

| Priority | Command | Issues Addressed | Count |
|----------|---------|-----------------|-------|
| 1 | `/harden` | C3, H4, H5, H6, M5, M7 | 6 issues |
| 2 | `/normalize` | C1, C2, M1, M8, L1 | 5 issues |
| 3 | `/optimize` | H1, H2, H3, M4, L2 | 5 issues |
| 4 | `/polish` | C4, M6 | 2 issues |

**Immediate** (accessibility compliance): `/harden` + `/normalize`
**Short-term** (performance): `/optimize`
**Medium-term** (quality): `/polish`

---

*End of audit. 23 issues found. Strong foundation — accessibility and performance are the primary gaps.*
