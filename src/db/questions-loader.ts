// Dynamic question loader — reads from data/questions.json at runtime
// No need to re-seed or redeploy when questions change

import * as fs from 'fs';
import * as path from 'path';

export interface QuestionOption { text: string; weights: Record<string, number> }
export interface QuestionDef {
  text: string;
  type: string;
  category: string;
  difficulty: number;
  options: QuestionOption[];
}

const QUESTIONS_PATH = path.join(process.env.DATA_DIR ?? 'data', 'questions.json');
const FALLBACK_PATH = path.join('data-default', 'questions.json');

let cachedQuestions: QuestionDef[] | null = null;
let lastModified = 0;

function readQuestionsFile(): QuestionDef[] {
  try {
    const stat = fs.statSync(QUESTIONS_PATH);
    if (cachedQuestions && stat.mtimeMs === lastModified) {
      return cachedQuestions;
    }
    const raw = fs.readFileSync(QUESTIONS_PATH, 'utf8');
    cachedQuestions = JSON.parse(raw) as QuestionDef[];
    lastModified = stat.mtimeMs;
    return cachedQuestions;
  } catch {
    // Try bundled default
    try {
      const raw = fs.readFileSync(FALLBACK_PATH, 'utf8');
      return JSON.parse(raw) as QuestionDef[];
    } catch {
      // Final fallback to TS questions
      const { QUESTIONS } = require('./questions-data');
      return QUESTIONS as QuestionDef[];
    }
  }
}

export function getQuestions(): QuestionDef[] {
  return readQuestionsFile();
}

export function reloadQuestions(): QuestionDef[] {
  cachedQuestions = null;
  lastModified = 0;
  return readQuestionsFile();
}
