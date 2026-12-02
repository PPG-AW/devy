"use client";

import { useSyncExternalStore, useCallback } from "react";

export type MenuProgress = Record<string, number>; // menuId -> persen 0..100

export type TopicProgress = {
  menus: MenuProgress;
  solved: string[]; // id soal yang sudah dijawab benar
  posts: Record<string, number>; // postId -> soal benar
  exit?: { score: number; max: number; at: string };
};

export type ProgressState = {
  name: string;
  absen: string;
  kelas: string;
  xp: number;
  badges: string[];
  topics: Record<string, TopicProgress>;
  activities: { text: string; at: string }[];
};

const KEY = "ai-arena-progress-v1";

const emptyTopic = (): TopicProgress => ({ menus: {}, solved: [], posts: {} });

const initial: ProgressState = {
  name: "",
  absen: "",
  kelas: "",
  xp: 0,
  badges: [],
  topics: {},
  activities: [],
};

let state: ProgressState = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...initial, ...JSON.parse(raw) };
  } catch {
    /* abaikan */
  }
}

function persist() {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  }
  listeners.forEach((l) => l());
}

function update(fn: (s: ProgressState) => ProgressState) {
  load();
  state = fn(state);
  persist();
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): ProgressState {
  load();
  return state;
}

function getServerSnapshot(): ProgressState {
  return initial;
}

export const BADGES: { id: string; name: string; icon: string; desc: string }[] = [
  { id: "penjelajah", name: "Penjelajah Awal", icon: "🧭", desc: "Membuka materi pertamamu" },
  { id: "pemecah", name: "Pemecah Pola", icon: "🧩", desc: "Menjawab 5 soal dengan benar" },
  { id: "penakluk-pos", name: "Penakluk Pos", icon: "📍", desc: "Menuntaskan satu pos misi" },
  { id: "juara-peta", name: "Juara Peta Salatiga", icon: "🏅", desc: "Menuntaskan 4 pos dalam satu subbab" },
  { id: "kolaborator", name: "Kolaborator", icon: "🤝", desc: "Mengirim LKPD digital" },
  { id: "rajin", name: "Rajin Berlatih", icon: "🏠", desc: "Menyelesaikan Tugas Rumah" },
  { id: "reflektif", name: "Pembelajar Reflektif", icon: "💭", desc: "Mengirim refleksi" },
  { id: "tuntas", name: "Tuntas Exit Ticket", icon: "🎫", desc: "Mengerjakan Exit Ticket" },
  { id: "xp-500", name: "Kolektor XP", icon: "⭐", desc: "Mengumpulkan 500 XP" },
];

export function useProgress() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setName = useCallback((name: string) => {
    update((s) => ({ ...s, name }));
  }, []);

  const setProfile = useCallback(
    (p: { name: string; absen: string; kelas: string }) => {
      update((s) => ({
        ...s,
        ...p,
        activities: [
          { text: `${p.name} (Absen ${p.absen} · ${p.kelas}) masuk ke RuangMatika`, at: new Date().toISOString() },
          ...s.activities,
        ].slice(0, 12),
      }));
    },
    [],
  );

  const log = useCallback((text: string) => {
    update((s) => ({
      ...s,
      activities: [{ text, at: new Date().toISOString() }, ...s.activities].slice(0, 12),
    }));
  }, []);

  const award = useCallback((id: string) => {
    update((s) => (s.badges.includes(id) ? s : { ...s, badges: [...s.badges, id] }));
  }, []);

  const addXp = useCallback((amount: number) => {
    update((s) => {
      const xp = s.xp + amount;
      const badges = xp >= 500 && !s.badges.includes("xp-500") ? [...s.badges, "xp-500"] : s.badges;
      return { ...s, xp, badges };
    });
  }, []);

  const setMenuProgress = useCallback((slug: string, menu: string, pct: number) => {
    update((s) => {
      const t = s.topics[slug] ?? emptyTopic();
      const current = t.menus[menu] ?? 0;
      return {
        ...s,
        topics: {
          ...s.topics,
          [slug]: { ...t, menus: { ...t.menus, [menu]: Math.max(current, Math.round(pct)) } },
        },
      };
    });
  }, []);

  const solveQuestion = useCallback(
    (slug: string, qid: string, points: number, postId?: string) => {
      update((s) => {
        const t = s.topics[slug] ?? emptyTopic();
        if (t.solved.includes(qid)) return s;
        const posts = postId
          ? { ...t.posts, [postId]: (t.posts[postId] ?? 0) + 1 }
          : t.posts;
        const xp = s.xp + points;
        const badges = [...s.badges];
        const totalSolved = Object.values(s.topics).reduce((n, tp) => n + tp.solved.length, 0) + 1;
        if (totalSolved >= 5 && !badges.includes("pemecah")) badges.push("pemecah");
        if (xp >= 500 && !badges.includes("xp-500")) badges.push("xp-500");
        return {
          ...s,
          xp,
          badges,
          topics: { ...s.topics, [slug]: { ...t, solved: [...t.solved, qid], posts } },
        };
      });
    },
    [],
  );

  const saveExit = useCallback((slug: string, score: number, max: number) => {
    update((s) => {
      const t = s.topics[slug] ?? emptyTopic();
      return {
        ...s,
        topics: {
          ...s.topics,
          [slug]: { ...t, exit: { score, max, at: new Date().toISOString() } },
        },
      };
    });
  }, []);

  const reset = useCallback(() => {
    update(() => ({ ...initial }));
  }, []);

  // Keluar: hapus identitas saja, progres belajar tetap tersimpan di perangkat ini.
  const logout = useCallback(() => {
    update((s) => ({ ...s, name: "", absen: "", kelas: "" }));
  }, []);

  const topicProgress = useCallback(
    (slug: string): TopicProgress => snap.topics[slug] ?? emptyTopic(),
    [snap],
  );

  const topicPercent = useCallback(
    (slug: string, menuIds: string[]) => {
      const t = snap.topics[slug] ?? emptyTopic();
      const total = menuIds.reduce((sum, m) => sum + (t.menus[m] ?? 0), 0);
      return Math.round(total / menuIds.length);
    },
    [snap],
  );

  return {
    state: snap,
    setName,
    setProfile,
    log,
    award,
    addXp,
    setMenuProgress,
    solveQuestion,
    saveExit,
    reset,
    logout,
    topicProgress,
    topicPercent,
  };
}
