// A question typed on the home page, handed to /analyze, which runs it on
// arrival. Kept in memory rather than in the URL so that a link, a reload or
// a crawler can never start a (paid) analysis: only a person submitting the
// form does.
let pending: string | null = null;

export function setPendingQuestion(question: string): void {
  pending = question;
}

export function takePendingQuestion(): string | null {
  const q = pending;
  pending = null;
  return q;
}
