/** Decision logic for the homepage helper (PRD section 3.1). No DOM access. */
export interface Answers {
  q1?: 'usd' | 'pesos' | 'simple';
  q2?: 'desc' | 'nodesc';
  q3?: 'chico' | 'grande';
}
export type QuestionId = keyof Answers;
export type Outcome = 1 | 2 | 3 | 4 | 5;

export interface HelperState {
  answers: Answers;
  /** Index into path(answers). Equal to its length when the result shows. */
  step: number;
}

export const initialState: HelperState = { answers: {}, step: 0 };

/** The discount only changes the answer for travelers with dollars, so others skip Q2. */
export function path({ q1 }: Answers): QuestionId[] {
  return q1 === 'pesos' || q1 === 'simple' ? ['q1', 'q3'] : ['q1', 'q2', 'q3'];
}

export function currentQuestion({ answers, step }: HelperState): QuestionId | undefined {
  return path(answers)[step];
}

export function answer(state: HelperState, question: QuestionId, value: string): HelperState {
  const answers = { ...state.answers, [question]: value } as Answers;
  if (!path(answers).includes('q2')) delete answers.q2;
  return { answers, step: path(answers).indexOf(question) + 1 };
}

export function back(state: HelperState): HelperState {
  return { ...state, step: Math.max(state.step - 1, 0) };
}

export function progress({ answers, step }: HelperState): { total: number; done: boolean; label: string } {
  const total = path(answers).length;
  const done = step === total;
  return { total, done, label: done ? `Listo: ${total} de ${total}` : `Paso ${step + 1} de ${total}` };
}

export function outcome(state: HelperState): Outcome | null {
  if (!progress(state).done) return null;
  const { q1, q2, q3 } = state.answers;
  if (q1 === 'simple') return 5;
  if (q1 === 'usd') return q2 === 'desc' ? 2 : 1;
  return q3 === 'grande' ? 4 : 3;
}
