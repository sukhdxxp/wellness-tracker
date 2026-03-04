import { AppConfig } from '@/types';

export const DEFAULT_CONFIG: AppConfig = {
  bodyBaseline: {
    startWeight: 70,
    bodyFat: 25,
    muscleMass: 30,
    targetWeight: 65,
  },

  conditions: [],

  routineBlocks: [
    { index: 0, time: '7:00', label: 'Wake up' },
    { index: 1, time: '7:15', label: 'Brush' },
    { index: 2, time: '7:30', label: 'Take Shower' },
    { index: 3, time: '8:00', label: 'Meditate' },
    { index: 4, time: '8:30', label: 'Breakfast' },
    { index: 5, time: '9:00', label: 'Start Work' },
    { index: 6, time: '12:30', label: 'Lunch' },
    { index: 7, time: '1:30', label: 'Walk' },
    { index: 8, time: '2:00', label: 'Resume Work' },
    { index: 9, time: '5:00', label: 'Workout' },
    { index: 10, time: '7:00', label: 'Dinner' },
    { index: 11, time: '9:00', label: 'Wind down' },
    { index: 12, time: '10:00', label: 'Sleep' },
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

  proteinShakes: [],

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
      icon: '\uD83D\uDC42',
      title: 'Sensory Overload',
      description: 'Overwhelm from noise, light, heat, clothing, smell or other sensory input',
      notePrompt: 'What triggered it? Which sense? Where were you?',
    },
    {
      key: 'rumination',
      icon: '\uD83D\uDD01',
      title: 'Rumination & Looping',
      description: 'Replaying past conversations, rehearsing future ones, mind stuck on repeat',
      notePrompt: 'What was the loop about? How long did it last?',
    },
    {
      key: 'rsd',
      icon: '\uD83D\uDC94',
      title: 'Rejection Sensitivity',
      description: 'Intense distress from criticism, perceived rejection, or feeling misunderstood',
      notePrompt: 'What triggered it? Who was involved? How intense?',
    },
    {
      key: 'exec',
      icon: '\uD83E\uDDF1',
      title: 'Executive Dysfunction',
      description: 'Difficulty starting, switching or completing tasks despite wanting to',
      notePrompt: 'What task? What got in the way? Did you eventually start?',
    },
    {
      key: 'emotional',
      icon: '\uD83C\uDF0A',
      title: 'Emotional Intensity',
      description: 'Feeling emotions more intensely than the situation seems to warrant',
      notePrompt: 'What emotion? What triggered it? How long did it last?',
    },
    {
      key: 'masking',
      icon: '\uD83C\uDFAD',
      title: 'Masking & Social Exhaustion',
      description: 'Effort spent performing social normality. Exhaustion after interaction',
      notePrompt: 'What social situation? How long? How drained afterwards?',
    },
    {
      key: 'hyperfocus',
      icon: '\uD83D\uDD0D',
      title: 'Hyperfocus',
      description: 'Complete absorption in one topic or task, losing track of time',
      notePrompt: 'What were you focused on? How long? Did it help or cost you?',
    },
    {
      key: 'shutdown',
      icon: '\uD83C\uDF11',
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
