import {
  pgTable,
  serial,
  text,
  timestamp,
  jsonb,
  integer,
  uuid,
  real,
  boolean,
  index,
  unique,
} from "drizzle-orm/pg-core";

/* ===================== TABEL LAMA (dipertahankan) ===================== */

// Kiriman siswa dari alur lama (LKPD, Tugas, Refleksi, Exit Ticket).
export const submissions = pgTable("submissions", {
  id: serial("id").primaryKey(),
  studentName: text("student_name").notNull().default("Siswa"),
  topicSlug: text("topic_slug").notNull(),
  kind: text("kind").notNull(),
  level: text("level"),
  score: integer("score"),
  maxScore: integer("max_score"),
  payload: jsonb("payload").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export type Submission = typeof submissions.$inferSelect;

export const groups = pgTable("groups", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  level: text("level").notNull().default("mandiri"),
  orderNo: integer("order_no").notNull().default(0),
});
export type Group = typeof groups.$inferSelect;

/* ===================== MODE GURU ===================== */

/**
 * Konfigurasi aplikasi yang disimpan di SISI SERVER (bukan browser/localStorage).
 * Dipakai untuk menyimpan kredensial Supabase yang dimasukkan guru lewat UI.
 * Nilai rahasia tidak pernah dikirim kembali ke browser.
 */
export const appConfig = pgTable("app_config", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  isSecret: boolean("is_secret").notNull().default(false),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/** Profil pengguna + peran. Peran TIDAK dapat diubah sendiri oleh pengguna. */
export const profiles = pgTable(
  "profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    role: text("role").notNull().default("student"), // teacher | student
    fullName: text("full_name").notNull(),
    email: text("email").unique(),
    // Hanya untuk guru: hash kata sandi (scrypt). Tidak pernah dikirim ke klien.
    passwordHash: text("password_hash"),
    absen: text("absen"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("profiles_role_idx").on(t.role)],
);
export type Profile = typeof profiles.$inferSelect;

/** Sesi login guru (cookie httpOnly menyimpan token ini). */
export const sessions = pgTable("sessions", {
  token: text("token").primaryKey(),
  profileId: uuid("profile_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

/** Kelas yang dikelola seorang guru. */
export const classes = pgTable(
  "classes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    description: text("description").default(""),
    joinCode: text("join_code").notNull().unique(),
    teacherId: uuid("teacher_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    archived: boolean("archived").notNull().default(false),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("classes_teacher_idx").on(t.teacherId)],
);
export type Class = typeof classes.$inferSelect;

/** Relasi siswa ↔ kelas. */
export const classMembers = pgTable(
  "class_members",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
    studentId: uuid("student_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    joinedAt: timestamp("joined_at").defaultNow().notNull(),
  },
  (t) => [
    unique("class_members_unique").on(t.classId, t.studentId),
    index("class_members_class_idx").on(t.classId),
  ],
);

/** Sesi permainan siswa — satu baris per percobaan. */
export const gameSessions = pgTable(
  "game_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    // Kunci idempotensi dari klien agar pengiriman ulang tidak menggandakan data.
    clientKey: text("client_key").notNull().unique(),
    studentId: uuid("student_id").references(() => profiles.id, { onDelete: "set null" }),
    studentName: text("student_name").notNull(),
    className: text("class_name"),
    classId: uuid("class_id").references(() => classes.id, { onDelete: "set null" }),
    gameId: text("game_id").notNull(),
    gameName: text("game_name").notNull(),
    topicSlug: text("topic_slug").notNull(),
    score: integer("score").notNull(),
    maxScore: integer("max_score").notNull(),
    accuracy: real("accuracy"),
    correctCount: integer("correct_count"),
    wrongCount: integer("wrong_count"),
    durationSec: integer("duration_sec"),
    attemptNo: integer("attempt_no").notNull().default(1),
    status: text("status").notNull().default("selesai"),
    startedAt: timestamp("started_at"),
    finishedAt: timestamp("finished_at").defaultNow().notNull(),
  },
  (t) => [
    index("gs_topic_idx").on(t.topicSlug),
    index("gs_student_idx").on(t.studentId),
    index("gs_class_idx").on(t.classId),
  ],
);
export type GameSession = typeof gameSessions.$inferSelect;

/** Detail jawaban per misi (hanya diisi bila game menyediakannya). */
export const gameAnswers = pgTable(
  "game_answers",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sessionId: uuid("session_id")
      .notNull()
      .references(() => gameSessions.id, { onDelete: "cascade" }),
    questionId: text("question_id").notNull(),
    isCorrect: boolean("is_correct").notNull(),
    attempts: integer("attempts").notNull().default(1),
    hintsUsed: integer("hints_used").notNull().default(0),
  },
  (t) => [index("ga_session_idx").on(t.sessionId)],
);

/** Tugas rumah yang dibuat guru. */
export const assignments = pgTable(
  "assignments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    teacherId: uuid("teacher_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    description: text("description").default(""),
    instructions: text("instructions").default(""),
    objective: text("objective").default(""),
    topicSlug: text("topic_slug").notNull(),
    difficulty: text("difficulty").notNull().default("mandiri"),
    maxScore: integer("max_score").notNull().default(100),
    allowRetake: boolean("allow_retake").notNull().default(true),
    status: text("status").notNull().default("draft"), // draft | published | archived
    publishedAt: timestamp("published_at"),
    dueAt: timestamp("due_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("asg_teacher_idx").on(t.teacherId), index("asg_status_idx").on(t.status)],
);
export type Assignment = typeof assignments.$inferSelect;

/** Kelas penerima tugas. */
export const assignmentRecipients = pgTable(
  "assignment_recipients",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    assignmentId: uuid("assignment_id")
      .notNull()
      .references(() => assignments.id, { onDelete: "cascade" }),
    classId: uuid("class_id")
      .notNull()
      .references(() => classes.id, { onDelete: "cascade" }),
  },
  (t) => [unique("asg_recipient_unique").on(t.assignmentId, t.classId)],
);

/** Pengumpulan tugas oleh siswa. */
export const assignmentSubmissions = pgTable(
  "assignment_submissions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    assignmentId: uuid("assignment_id")
      .notNull()
      .references(() => assignments.id, { onDelete: "cascade" }),
    studentId: uuid("student_id").references(() => profiles.id, { onDelete: "set null" }),
    studentName: text("student_name").notNull(),
    className: text("class_name"),
    answers: jsonb("answers").notNull().default({}),
    autoScore: integer("auto_score"),
    maxScore: integer("max_score"),
    attemptNo: integer("attempt_no").notNull().default(1),
    status: text("status").notNull().default("dikumpulkan"),
    isLate: boolean("is_late").notNull().default(false),
    startedAt: timestamp("started_at"),
    submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  },
  (t) => [
    index("asub_assignment_idx").on(t.assignmentId),
    index("asub_student_idx").on(t.studentId),
  ],
);
export type AssignmentSubmission = typeof assignmentSubmissions.$inferSelect;

/** Nilai akhir & umpan balik guru. Riwayat perubahan disimpan di kolom history. */
export const grades = pgTable(
  "grades",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    submissionId: uuid("submission_id")
      .notNull()
      .references(() => assignmentSubmissions.id, { onDelete: "cascade" })
      .unique(),
    teacherId: uuid("teacher_id").references(() => profiles.id, { onDelete: "set null" }),
    score: integer("score"),
    maxScore: integer("max_score").notNull().default(100),
    feedback: text("feedback").default(""),
    returned: boolean("returned").notNull().default(false),
    history: jsonb("history").notNull().default([]),
    gradedAt: timestamp("graded_at").defaultNow().notNull(),
  },
);
export type Grade = typeof grades.$inferSelect;

/** Catatan aktivitas belajar. */
export const activityLogs = pgTable(
  "learning_activity_logs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    studentId: uuid("student_id").references(() => profiles.id, { onDelete: "set null" }),
    studentName: text("student_name").notNull(),
    className: text("class_name"),
    topicSlug: text("topic_slug"),
    activity: text("activity").notNull(),
    detail: text("detail").default(""),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("log_created_idx").on(t.createdAt)],
);
