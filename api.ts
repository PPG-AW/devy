export type SubmissionInput = {
  studentName: string;
  topicSlug: string;
  kind: "lkpd" | "tugas" | "refleksi" | "exit-ticket";
  level?: string;
  score?: number;
  maxScore?: number;
  payload: Record<string, unknown>;
};

export async function sendSubmission(input: SubmissionInput) {
  const res = await fetch("/api/submissions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Gagal mengirim");
  return res.json();
}
