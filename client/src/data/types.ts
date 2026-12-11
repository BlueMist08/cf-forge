export type VisualizerType =
  | 'memory-loop'
  | 'array-prefix'
  | 'stl'
  | 'binary-search'
  | 'recursion-tree'
  | 'graph-dp'
  | 'pointer-ll';

export interface CodeLineNote {
  code: string;
  meaning: string;
  state?: string;
}

export interface PrerequisiteCard {
  symbol: string;
  meaning: string;
  example: string;
}

export interface TopicMasteryItem {
  pattern: string;
  triggerSignal: string;
  complexity: string;
  keyPitfall: string;
}

export interface MentalModelCard {
  id: string;
  title: string;
  plainEnglishWhy?: string;
  analogy: string;
  summary: string;
  codeSnippet: string;
  codeLines?: CodeLineNote[];
  sampleInput?: string;
  commonMistake?: string;
  keyTakeaway: string;
}

export interface TestCase {
  id: string;
  name: string;
  input: string;
  expectedOutput: string;
  hidden?: boolean;
}

export interface MicroCheck {
  id: string;
  kind: 'predict' | 'spot-bug' | 'mini-code';
  prompt: string;
  code: string;
  hint?: string;
  options?: string[];
  correctIndex?: number;
  explanation: string;
  starterCode?: string;
  testCases?: TestCase[];
}

export interface PracticeProblem {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  difficulty: 'Warmup' | 'Core' | 'Mastery';
  playlistRef: string;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraintsText: string;
  examples: Array<{ input: string; output: string; note?: string }>;
  hints: string[];
  logicWalkthrough: string[];
  starterCode: string;
  cpTemplateCode: string;
  cfRating?: number;
  timeLimitMs?: number;
  testCases: TestCase[];
}

export interface ThinkingProblem {
  id: string;
  moduleId: string;
  title: string;
  cfRating: number;
  tags: string[];
  playlistRef: string;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  constraintsText: string;
  examples: Array<{ input: string; output: string; note?: string }>;
  stage1Constraints: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    targetComplexity: string;
    dataTypeTip: string;
  };
  stage2DryRun: {
    prompt: string;
    initialArray: number[];
    targetLabel?: string;
    stepQuestions: Array<{
      prompt: string;
      options: string[];
      correctIndex: number;
      explanation: string;
    }>;
  };
  stage3Observations: Array<{
    id: string;
    prompt: string;
    options: string[];
    correctIndex: number;
    hint: string;
    takeaway: string;
  }>;
  starterCode: string;
  cpTemplateCode: string;
  timeLimitMs?: number;
  testCases: TestCase[];
}

export interface ModuleDefinition {
  id: string;
  order: number;
  track: 'cp' | 'dsa';
  title: string;
  subtitle: string;
  playlistLectures: string;
  cfRange: string;
  unlocksCpTemplate?: boolean;
  prerequisites?: PrerequisiteCard[];
  masteryMap?: TopicMasteryItem[];
  visualizer: {
    type: VisualizerType;
    preset: string;
    caption: string;
  };
  mentalModels: MentalModelCard[];
  microChecks: MicroCheck[];
  labs: ThinkingProblem[];
  coldSolveProblemId: string;
}

export interface PlaylistLectureEntry {
  lectureRange: string;
  phase: string;
  title: string;
  topics: string[];
  moduleId: string;
  moduleTitle: string;
  cpPriority: 'Core CF' | 'High-Value CF' | 'Placement DSA';
}

export interface PatternDrill {
  id: string;
  title: string;
  summary: string;
  constraints: string;
  options: string[];
  correctIndex: number;
  targetComplexity: string;
  trapEdgeCase: string;
  explanation: string;
}

export interface CodeforcesProblemRef {
  contestId: number;
  index: string;
  name: string;
  rating: number;
  moduleId: string;
  tags: string[];
  thinkingHook: string;
}

export interface ReviewItem {
  problemId: string;
  dueAt: string;
  intervalDays: number;
  reason: string;
}

export interface SolvedLabRecord {
  solvedAt: string;
  usedHints: number;
  skippedToCode: boolean;
  attempts: number;
}

export interface UserProgress {
  completedConcepts: string[];
  completedChecks: string[];
  solvedLabs: Record<string, SolvedLabRecord>;
  coldSolved: Record<string, { solvedAt: string; timeSec: number }>;
  patternArenaStats: {
    answered: number;
    correct: number;
    bestStreak: number;
    currentStreak: number;
  };
  reviewQueue: ReviewItem[];
  drafts: Record<string, string>;
  cfHandle: string;
  cfSolvedIds: string[];
  cfManualSolvedIds: string[];
  watchedVideoIds: string[];
  videoOverrides: Record<string, VideoOverride>;
  customVideos: Record<string, CustomVideoEntry[]>;
  crackedLogicIds: string[];
  observationLog: ObservationEntry[];
  settings: {
    geminiApiKey: string;
    cpTemplateUnlocked: boolean;
    preferCpTemplate: boolean;
    dailyGoal?: number;
  };
}

export interface CrackLogicStep {
  stage: 'Small Example' | 'Key Observation' | 'Edge-Case Trap';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ProofCard {
  id: string;
  category:
    | 'Invariants'
    | 'Greedy Proof'
    | 'Binary Search'
    | 'Math & Counting'
    | 'Two Pointers'
    | 'DP & Graphs';
  ratingRange: string;
  title: string;
  signal: string;
  smallCaseExperiment: string;
  whyItWorks: string;
  counterexample: string;
  check: {
    id: string;
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface ObservationEntry {
  id: string;
  problemRef: string;
  category: string;
  observation: string;
  createdAt: string;
}

export type VideoRatingTier = '800-1000' | '1100-1300' | '1400-1600' | '1700-1900';

export interface VideoItem {
  id: string;
  scopeId: string;
  order: number;
  topic: string;
  title: string;
  channel: string;
  duration: string;
  language: 'EN' | 'HI' | 'Custom';
  youtubeId: string;
  startSec?: number;
  ratingTier?: VideoRatingTier;
  ratingTag?: string;
  relatedModuleId?: string;
  relatedProofId?: string;
  note?: string;
}

export interface VideoOverride {
  youtubeId: string;
  startSec?: number;
  title?: string;
}

export interface CustomVideoEntry {
  id: string;
  title: string;
  topic: string;
  youtubeId: string;
  startSec?: number;
  duration?: string;
}

export type MathRatingTierId =
  | 'math-800-1000'
  | 'math-1100-1300'
  | 'math-1400-1600'
  | 'math-1700-1900';

export interface MathFormulaCard {
  id: string;
  ratingBadge: string;
  title: string;
  formula: string;
  whenToUse: string;
  cppTrap: string;
  example: string;
}

export interface MathTierDefinition {
  id: MathRatingTierId;
  order: number;
  ratingRange: string;
  rankLabel: string;
  accent: 'emerald' | 'cyan' | 'violet' | 'amber';
  title: string;
  subtitle: string;
  prerequisites: PrerequisiteCard[];
  formulas: MathFormulaCard[];
  lessons: MentalModelCard[];
  drills: MicroCheck[];
  cfProblemIds: string[];
}
