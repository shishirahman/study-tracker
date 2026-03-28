"use client";

import { useState, useEffect, useCallback } from "react";
import type { Subject, Chapter, StudyClass } from "@/lib/types";
import { loadSubjects, saveSubjects } from "@/lib/storage";
import { SEED_DATA } from "@/lib/seed";
import SubjectCard from "@/components/SubjectCard";

function genId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export default function Home() {
  const [subjects, setSubjects] = useState<Subject[] | null>(null);
  const [newSubject, setNewSubject] = useState("");

  // Load on mount
  useEffect(() => {
    const saved = loadSubjects();
    setSubjects(saved.length > 0 ? saved : SEED_DATA);
  }, []);

  // Save on change
  useEffect(() => {
    if (subjects === null) return;
    saveSubjects(subjects);
  }, [subjects]);

  const updSubj = useCallback(
    (sid: string, fn: (s: Subject) => Subject) =>
      setSubjects((ss) => ss!.map((s) => (s.id === sid ? fn(s) : s))),
    []
  );

  const addSubject = () => {
    if (!newSubject.trim()) return;
    setSubjects((ss) => [
      ...(ss ?? []),
      { id: genId(), name: newSubject.trim(), papers: [] },
    ]);
    setNewSubject("");
  };

  const delSubject = (sid: string) =>
    setSubjects((ss) => ss!.filter((s) => s.id !== sid));

  const renameSubject = (sid: string, name: string) =>
    updSubj(sid, (s) => ({ ...s, name }));

  const addPaper = (sid: string, name: string) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: [...s.papers, { id: genId(), name, chapters: [] }],
    }));

  const delPaper = (sid: string, pid: string) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.filter((p) => p.id !== pid),
    }));

  const renamePaper = (sid: string, pid: string, name: string) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.map((p) => (p.id === pid ? { ...p, name } : p)),
    }));

  const addChapter = (sid: string, pid: string, name: string) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.map((p) =>
        p.id === pid
          ? { ...p, chapters: [...p.chapters, { id: genId(), name, classes: [] }] }
          : p
      ),
    }));

  const delChapter = (sid: string, pid: string, cid: string) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.map((p) =>
        p.id === pid
          ? { ...p, chapters: p.chapters.filter((c) => c.id !== cid) }
          : p
      ),
    }));

  const updateChapter = (
    sid: string,
    pid: string,
    cid: string,
    patch: Partial<Chapter>
  ) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.map((p) =>
        p.id === pid
          ? {
              ...p,
              chapters: p.chapters.map((c) =>
                c.id === cid ? { ...c, ...patch } : c
              ),
            }
          : p
      ),
    }));

  const addClass = (sid: string, pid: string, chid: string, name: string) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.map((p) =>
        p.id === pid
          ? {
              ...p,
              chapters: p.chapters.map((c) =>
                c.id === chid
                  ? {
                      ...c,
                      classes: [
                        ...c.classes,
                        { id: genId(), name, url: "", done: false, due: "" },
                      ],
                    }
                  : c
              ),
            }
          : p
      ),
    }));

  const delClass = (sid: string, pid: string, chid: string, cid: string) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.map((p) =>
        p.id === pid
          ? {
              ...p,
              chapters: p.chapters.map((c) =>
                c.id === chid
                  ? { ...c, classes: c.classes.filter((cl) => cl.id !== cid) }
                  : c
              ),
            }
          : p
      ),
    }));

  const updateClass = (
    sid: string,
    pid: string,
    chid: string,
    cid: string,
    patch: Partial<StudyClass>
  ) =>
    updSubj(sid, (s) => ({
      ...s,
      papers: s.papers.map((p) =>
        p.id === pid
          ? {
              ...p,
              chapters: p.chapters.map((c) =>
                c.id === chid
                  ? {
                      ...c,
                      classes: c.classes.map((cl) =>
                        cl.id === cid ? { ...cl, ...patch } : cl
                      ),
                    }
                  : c
              ),
            }
          : p
      ),
    }));

  if (subjects === null) {
    return (
      <div className="flex items-center justify-center h-screen text-muted font-mono text-sm">
        Loading…
      </div>
    );
  }

  return (
    <main className="max-w-[780px] mx-auto px-4 py-8 pb-24 min-h-screen">
      {/* Title */}
      <h1
        className="text-[2rem] font-extrabold tracking-tight mb-1"
        style={{
          background: "linear-gradient(135deg, #7c6af7, #f7a26a)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Study Tracker
      </h1>
      <p className="text-muted text-[0.8rem] font-mono mb-7">
        subject → paper → chapter → class · click class name to open video
      </p>

      {/* Add subject */}
      <div className="flex gap-2 mb-7">
        <input
          className="flex-1 bg-surface2 border border-border rounded-xl text-textMain text-[0.95rem] px-[14px] py-[10px] outline-none focus:border-accent placeholder:text-muted transition-colors font-[inherit]"
          placeholder="Add a new subject (e.g. Physics)…"
          value={newSubject}
          onChange={(e) => setNewSubject(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addSubject()}
        />
        <button
          onClick={addSubject}
          className="bg-accent text-white font-bold text-[0.9rem] px-5 py-[10px] rounded-xl hover:opacity-85 transition-opacity"
        >
          + Subject
        </button>
      </div>

      {subjects.length === 0 && (
        <p className="text-center text-muted font-mono text-[0.85rem] py-10">
          No subjects yet. Add one above!
        </p>
      )}

      {subjects.map((subj) => (
        <SubjectCard
          key={subj.id}
          subject={subj}
          onDelete={() => delSubject(subj.id)}
          onRename={(name) => renameSubject(subj.id, name)}
          onAddPaper={(name) => addPaper(subj.id, name)}
          onDeletePaper={(pid) => delPaper(subj.id, pid)}
          onRenamePaper={(pid, name) => renamePaper(subj.id, pid, name)}
          onAddChapter={(pid, name) => addChapter(subj.id, pid, name)}
          onUpdateChapter={(pid, cid, patch) =>
            updateChapter(subj.id, pid, cid, patch)
          }
          onDeleteChapter={(pid, cid) => delChapter(subj.id, pid, cid)}
          onAddClass={(pid, chid, name) => addClass(subj.id, pid, chid, name)}
          onUpdateClass={(pid, chid, cid, patch) =>
            updateClass(subj.id, pid, chid, cid, patch)
          }
          onDeleteClass={(pid, chid, cid) =>
            delClass(subj.id, pid, chid, cid)
          }
        />
      ))}
    </main>
  );
}
