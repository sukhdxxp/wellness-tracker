// Storage key constant
export const STORAGE_KEY = 'wt_v4';
export const CONFIG_KEY = 'wt_config_v1';

// === Daily Log ===
export interface DayEntry {
  saved: boolean;
  win: 'full' | 'partial' | 'min' | null;
  pain: number;
  mood: number;
  energy: number;
  sleep: number;
  routineDone: number[];
  suppsDone: string[];
  cravings: string[];
  mealsDone: string[];
  proteinDone: number[];
  sugar: 'None' | 'Small' | 'Moderate' | 'High';
  cravNotes: string;
  foodNotes: string;
  done1: string;
  done2: string;
  done3: string;
  notes: string;
  ts: number;
}

// === AuDHD ===
export type AuDHDSymptomKey = 'sensory' | 'rumination' | 'rsd' | 'exec' | 'emotional' | 'masking' | 'hyperfocus' | 'shutdown';

export interface AuDHDSymptomEntry {
  happened: boolean;
  severity: number;
  note: string;
}

export interface AuDHDEntry {
  ts: number;
  date: string;
  symptoms: Record<AuDHDSymptomKey, AuDHDSymptomEntry>;
}

// === Body Measurements ===
export interface MeasurementEntry {
  date: string;
  ts: number;
  weight?: number;
  bf?: number;
  muscle?: number;
  waist?: number;
  hip?: number;
  chest?: number;
  thl?: number;
  thr?: number;
}

// === Gym ===
export interface GymExercise {
  name: string;
  sets: number;
  reps: string;
  weightKg?: number;
  pain: number;
  doability: 'easy' | 'moderate' | 'hard' | 'toomuch' | 'skipped';
  note: string;
}

export interface GymSession {
  date: string;
  ts: number;
  muscleGroup: 'fullbody' | 'upper' | 'lower' | 'push' | 'pull' | 'rest';
  sessionRating: 'crushed' | 'good' | 'modified' | 'skipped';
  painBefore: number;
  painAfter: number;
  energyBefore: number;
  notes: string;
  exercises: GymExercise[];
}

// === Top-level storage ===
export interface StorageData {
  days: Record<string, DayEntry>;
  audhd: Record<string, AuDHDEntry>;
  meas: MeasurementEntry[];
  gym: Record<string, GymSession>;
}

// === Config ===
export interface RoutineBlock {
  index: number;
  time: string;
  label: string;
}

export interface AuDHDSymptomDef {
  key: AuDHDSymptomKey;
  icon: string;
  title: string;
  description: string;
  notePrompt: string;
}

export interface AppConfig {
  bodyBaseline: {
    startWeight: number;
    bodyFat: number;
    muscleMass: number;
    targetWeight: number;
    targetBodyFat: number;
  };
  conditions: { condition: string; detail: string }[];
  routineBlocks: RoutineBlock[];
  supplements: string[];
  cravingOptions: string[];
  mealCheckboxes: string[];
  proteinShakes: { label: string; time: string }[];
  sugarOptions: string[];
  exerciseLibrary: {
    push: string[];
    pull: string[];
    lower: string[];
    warmup: string[];
  };
  audhdSymptoms: AuDHDSymptomDef[];
  redDayProtocolItems: string[];
}
