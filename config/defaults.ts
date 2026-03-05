import { AppConfig } from '@/types';

export const DEFAULT_CONFIG: AppConfig = {
  bodyBaseline: {
    startWeight: 0,
    bodyFat: 0,
    muscleMass: 0,
    targetWeight: 0,
    targetBodyFat: 0,
  },

  conditions: [],

  routineBlocks: [
    { index: 0, time: '7:00', label: 'Wake up · Salt water · Neti · Protein shake 1' },
    { index: 1, time: '7:00–8:00', label: 'Body massage · Shower' },
    { index: 2, time: '8:00', label: 'Somatic breathing (15 min)' },
    { index: 3, time: '8:15', label: 'Padma Sadhana (30 min)' },
    { index: 4, time: '8:45', label: 'Meditation (15 min)' },
    { index: 5, time: '9:00–10:00', label: 'Slow walk · Breakfast' },
    { index: 6, time: '10:00–12:00', label: 'Read or study' },
    { index: 7, time: '12:00–1:00', label: 'Lunch' },
    { index: 8, time: '1:00–2:00', label: 'Cleaning · Laundry' },
    { index: 9, time: '2:00', label: 'Somatic breathing' },
    { index: 10, time: '2:30', label: 'Read or study' },
    { index: 11, time: '3:00', label: 'Protein shake 2' },
    { index: 12, time: '4:30', label: 'Fruits & dry fruits · Walk to gym' },
    { index: 13, time: '5:00–5:45', label: 'Workout (45 min)' },
    { index: 14, time: '6:02', label: 'Bus home' },
    { index: 15, time: '6:00', label: 'Protein shake 3' },
    { index: 16, time: '7:30', label: 'Dinner (small portion)' },
    { index: 17, time: 'till 8:30', label: 'TV time' },
    { index: 18, time: '9:00', label: 'Wind-down · Foot & jaw massage · Reading · Somatic breathing' },
    { index: 19, time: '10:00', label: 'Bedtime' },
  ],

  supplements: [],

  cravingOptions: [
    'Sugar',
    'Chocolate',
    'Carbs',
    'Salty',
    'No cravings',
  ],

  mealCheckboxes: [
    'Breakfast done',
    'Lunch done',
    'Dinner done',
    '2L water',
  ],

  proteinShakes: [
    { label: 'Shake 1', time: '7am' },
    { label: 'Shake 2', time: '3pm' },
    { label: 'Shake 3', time: '6pm' },
  ],

  sugarOptions: ['None', 'Small', 'Moderate', 'High'],

  exerciseLibrary: {
    push: [],
    pull: [],
    lower: [],
    warmup: [],
  },

  audhdSymptoms: [
    {
      key: 'sensory',
      icon: 'ear',
      title: 'Sensory Overload',
      description: 'Overwhelm from noise, light, heat, clothing, smell or other sensory input',
      notePrompt: 'What triggered it? Which sense? Where were you?',
    },
    {
      key: 'rumination',
      icon: 'repeat',
      title: 'Rumination & Looping',
      description: 'Replaying past conversations, rehearsing future ones, mind stuck on repeat',
      notePrompt: 'What was the loop about? How long did it last?',
    },
    {
      key: 'rsd',
      icon: 'heart-crack',
      title: 'Rejection Sensitivity',
      description: 'Intense distress from criticism, perceived rejection, or feeling misunderstood',
      notePrompt: 'What triggered it? Who was involved? How intense?',
    },
    {
      key: 'exec',
      icon: 'layers',
      title: 'Executive Dysfunction',
      description: 'Difficulty starting, switching or completing tasks despite wanting to',
      notePrompt: 'What task? What got in the way? Did you eventually start?',
    },
    {
      key: 'emotional',
      icon: 'waves',
      title: 'Emotional Intensity',
      description: 'Feeling emotions more intensely than the situation seems to warrant',
      notePrompt: 'What emotion? What triggered it? How long did it last?',
    },
    {
      key: 'masking',
      icon: 'drama',
      title: 'Masking & Social Exhaustion',
      description: 'Effort spent performing social normality. Exhaustion after interaction',
      notePrompt: 'What social situation? How long? How drained afterwards?',
    },
    {
      key: 'hyperfocus',
      icon: 'search',
      title: 'Hyperfocus',
      description: 'Complete absorption in one topic or task, losing track of time',
      notePrompt: 'What were you focused on? How long? Did it help or cost you?',
    },
    {
      key: 'shutdown',
      icon: 'moon',
      title: 'Meltdown or Shutdown',
      description: 'Full overwhelm resulting in emotional meltdown or complete withdrawal',
      notePrompt: 'What led up to it? How did it show? What helped?',
    },
  ],

  redDayProtocolItems: [
    '5 min breathing',
    '10 min walk outside',
    'Sleep early',
    'Tomorrow starts fresh',
  ],
};
