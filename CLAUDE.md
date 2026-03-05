# Wellness Tracker

## Project Overview
React Native (Expo SDK 55, web-first) wellness tracker for chronic illness management, neurodivergent symptom tracking, body composition, daily routine adherence, and gym logging.

## Stack
- **Framework**: Expo ~55.0.4 + expo-router ~55.0.3
- **Language**: TypeScript ~5.9.2
- **React**: ^19.2.4, react-native 0.83.2, react-native-web ~0.21.0
- **Storage**: AsyncStorage (localStorage on web) + Supabase PostgreSQL for logged-in users
- **Auth**: Supabase Magic Link (passwordless email)
- **Charts**: react-native-chart-kit ^6.12.0
- **Icons**: lucide-react-native (ALL icons must use Lucide — no emojis, no unicode symbols, no @expo/vector-icons)
- **Fonts**: Space Grotesk 700 (headings), Inter 400/500/700 (body)

## Running Locally
```bash
npx expo start --web --port 8081
```
**Known issue**: `@expo/cli` is nested under `expo/node_modules/`. If you get `Cannot find module '@expo/cli'`, run:
```bash
ln -sf node_modules/expo/node_modules/@expo/cli node_modules/@expo/cli
```

## Deployment (Vercel)
- **Production URL**: https://wellness-tracker-nine-sigma.vercel.app
- **Build command**: `npx expo export --platform web`
- **Output directory**: `dist`
- **Config**: `vercel.json` with SPA rewrite (`/(.*) → /index.html`)
- **Deploy**: `vercel deploy --prod --yes`

## Supabase Backend
- **Project**: `lewgmpkqncazqrppzukw` (West Europe / London)
- **Config**: `config/supabase.ts` — public URL + anon key
- **CLI**: Linked via `supabase link --project-ref lewgmpkqncazqrppzukw`

### Database Schema
5 tables, all JSONB with RLS (`auth.uid() = user_id`):
| Table | Key | Content |
|-------|-----|---------|
| `days` | `(user_id, date_key)` | DayEntry per day |
| `audhd` | `(user_id, date_key)` | AuDHD symptom entry per day |
| `measurements` | `(user_id, date_key)` | Body measurements per day |
| `gym_sessions` | `(user_id, date_key)` | Gym session per day |
| `user_config` | `(user_id)` | Full AppConfig object |

Migration file: `supabase/migration.sql`

### Auth Flow (Magic Link)
1. User enters email → `supabase.auth.signInWithOtp({ email })`
2. Supabase emails link → redirects to app with `#access_token=...`
3. Client detects token (`detectSessionInUrl: true`), fires `onAuthStateChange`
4. `AuthProvider` calls `setCurrentUserId()` + `syncOnLogin()`
5. URL hash cleaned via `window.history.replaceState`

**Redirect URLs** must be configured in Supabase dashboard:
- `http://localhost:8081` (dev)
- `https://wellness-tracker-nine-sigma.vercel.app` (prod)

## Architecture

### Data Flow
```
Component → Hook (useToday, useAuDHD, etc.) → lib/storage.ts → AsyncStorage
                                                    ↓ (if logged in)
                                              lib/supabaseStorage.ts → Supabase
```

### Storage Keys
- `wt_v4` — All tracker data (`StorageData`)
- `wt_config_v1` — App configuration (`AppConfig`)

### Date Key Format
`YYYY-M-D` (no zero-padding). Example: `2026-3-4`

### Key Directories
```
app/
  _layout.tsx              # Root: fonts, ToastProvider, AuthProvider
  (tabs)/
    _layout.tsx            # 6-tab navigator
    index.tsx              # Today tab
    audhd.tsx              # AuDHD tab
    body.tsx               # Body tab
    analytics.tsx          # Analytics tab
    gym.tsx                # Gym tab
    profile.tsx            # Profile tab (auth + data mgmt + routine editor)

components/
  ui/                      # Card, PillButton, Slider, Toast, ProgressBar, SaveButton, PillTabs, SectionHeader
  today/                   # StreakBar, WinSelector, RoutineTimeline, SupplementChecklist, SymptomSliders, CravingsPills, NutritionCard, AchievementsCard, RedDayProtocol
  audhd/                   # SymptomCard
  body/                    # MeasurementForm, ProgressToGoal, HistoryTable
  analytics/               # WeekView, AuDHDView, CalendarView, BodyView
  gym/                     # SessionHeader, ExerciseCard
  profile/                 # LoginCard, ProfileCard, RoutineEditor
  AuthProvider.tsx         # Auth context

config/
  defaults.ts              # DEFAULT_CONFIG — generic defaults for new users
  theme.ts                 # Colors, fonts, spacing, cardStyle
  supabase.ts              # Supabase URL + anon key

lib/
  storage.ts               # AsyncStorage CRUD + dual-write to Supabase when logged in
  supabase.ts              # Supabase client singleton
  supabaseStorage.ts       # Remote CRUD (upsert/fetch per table)
  syncEngine.ts            # Login-time merge (remote wins conflicts, local-only pushed up)
  exportImport.ts          # Unified JSON backup (data + config in one file)
  dateUtils.ts             # Date helpers (todayKey, formatDisplayDate, etc.)
  analyticsHelpers.ts      # Aggregation functions for analytics views
  streakCalculator.ts      # Consecutive-day streak counter

hooks/
  useToday.ts              # Daily log state + save
  useAuDHD.ts              # AuDHD symptom tracking
  useBody.ts               # Body measurements
  useGym.ts                # Gym sessions
  useConfig.ts             # App configuration
  useAuth.ts               # Supabase auth (sendMagicLink, logout, session)

types/
  index.ts                 # All TypeScript interfaces

supabase/
  migration.sql            # Database schema + RLS policies
```

### Types (types/index.ts)
- `StorageData` — `{ days, audhd, meas, gym }`
- `DayEntry` — daily log (win, pain, mood, energy, sleep, routine, supplements, cravings, meals, protein, sugar, notes)
- `AuDHDEntry` — 8 symptoms with happened/severity/note
- `MeasurementEntry` — weight, bf, muscle, waist, hip, chest, thigh L/R
- `GymSession` — muscle group, rating, pain, exercises array
- `AppConfig` — all configurable items (routine, supplements, exercises, symptoms, etc.)

### Dual-Write Pattern (lib/storage.ts)
- Module-level `_userId` set by `AuthProvider` via `setCurrentUserId()`
- When `_userId` is null (guest): writes only to AsyncStorage
- When `_userId` is set (logged in): writes to AsyncStorage first, then fire-and-forget upsert to Supabase
- Read path always reads from AsyncStorage (local cache)

### Sync Strategy (lib/syncEngine.ts)
- Runs on login via `syncOnLogin(userId)`
- Loads both local and remote data in parallel
- Merge: remote wins for same date_key conflicts, local-only entries pushed to Supabase
- Config: remote wins if exists, otherwise local config pushed up

## Icons (lucide-react-native)
- **ALWAYS** use `lucide-react-native` for ALL icons — never use emojis, unicode characters, or other icon libraries
- Import individual icons: `import { Check, ChevronLeft, X } from 'lucide-react-native'`
- Standard props: `size={16} color={colors.teal} strokeWidth={1.8}`
- AuDHD symptom icons are mapped by key in `SymptomCard.tsx` (Ear, Repeat, HeartCrack, Layers, Waves, Drama, Search, Moon)
- Tab bar icons: ClipboardList, Brain, Dumbbell, BarChart2, User
- For checkmarks use `Check`, for remove/close use `X`, for navigation use `ChevronLeft`/`ChevronRight`

## Design System (config/theme.ts)
| Token | Value |
|-------|-------|
| teal | #1a7a7a |
| orange | #c0622a |
| purple | #6b4fa0 |
| cream | #faf9f7 |
| text | #1a1a1a |

## Export/Import (lib/exportImport.ts)
Single unified JSON file containing both data and config:
```json
{ "exported": "ISO date", "data": { "days": {}, ... }, "config": { ... } }
```
Backwards compatible with legacy data-only format.

## New User Defaults
- 13 generic routine blocks (Wake up → Sleep)
- Empty supplements (section hidden on Today tab when empty)
- Standard craving options, meals, sugar levels
- Empty exercise library and protein shakes
- All 8 AuDHD symptoms (universal)
- Generic red day protocol
