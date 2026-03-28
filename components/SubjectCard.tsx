"use client";

import { useState } from "react";
import type { Subject, Paper, Chapter, StudyClass } from "@/lib/types";
import PaperBlock from "./PaperBlock";
import Editable from "./Editable";

interface SubjectCardProps {
  subject: Subject;
  onDelete: () => void;
  onRename: (name: string) => void;
  onAddPaper: (name: string) => void;
  onDeletePaper: (pid: string) => void;
  onRenamePaper: (pid: string, name: string) => void;
  onAddChapter: (pid: string, name: string) => void;
  onUpdateChapter: (pid: string, cid: string, patch: Partial<Chapter>) => void;
  onDeleteChapter: (pid: string, cid: string) => void;
  onAddClass: (pid: string, chid: string, name: string) => void;
  onUpdateClass: (pid: string, chid: string, cid: string, patch: Partial<StudyClass>) => void;
  onDeleteClass: (pid: string, chid: string, cid: string) => void;
}

function countClasses(papers: Paper[]): { total: number; done: number } {
  let total = 0,
    done = 0;
  for (const p of papers)
    for (const ch of p.chapters)
      for (const cls of ch.classes) {
        total++;
        if (cls.done) done++;
      }
  return { total, done };
}

export default function SubjectCard({
  subject,
  onDelete,
  onRename,
  onAddPaper,
  onDeletePaper,
  onRenamePaper,
  onAddChapter,
  onUpdateChapter,
  onDeleteChapter,
  onAddClass,
  onUpdateClass,
  onDeleteClass,
}: SubjectCardProps) {
  const [open, setOpen] = useState(true);
  const [newPaper, setNewPaper] = useState("");

  const { total, done } = countClasses(subject.papers);
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="bg-surface border border-border rounded-2xl mb-[18px] overflow-hidden hover:border-accent transition-colors">
      {/* Header */}
      <div className="px-[18px] pt-4 pb-[10px]">
        <div
          className="flex items-center gap-2 cursor-pointer mb-[10px]"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="text-muted text-[0.75rem] shrink-0">
            {open ? "▾" : "▸"}
          </span>
          <Editable
            value={subject.name}
            onSave={onRename}
            className="text-[1.15rem] font-extrabold flex-1"
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="text-muted text-[0.72rem] px-1 py-[2px] rounded hover:text-danger hover:bg-danger/10 transition-colors shrink-0"
            title="Delete subject"
          >
            ✕
          </button>
        </div>

        {/* Progress bar */}
        <div className="h-[5px] bg-surface3 rounded-full overflow-hidden mb-[6px]">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: "linear-gradient(90deg, #7c6af7, #f7a26a)",
            }}
          />
        </div>
        <p className="text-[0.72rem] font-mono text-muted">
          {done}/{total} classes done — {pct}%
        </p>
      </div>

      {/* Body */}
      {open && (
        <div className="px-3 pb-3">
          {subject.papers.map((p) => (
            <PaperBlock
              key={p.id}
              paper={p}
              onDeletePaper={() => onDeletePaper(p.id)}
              onRenamePaper={(name) => onRenamePaper(p.id, name)}
              onAddChapter={(name) => onAddChapter(p.id, name)}
              onUpdateChapter={(cid, patch) => onUpdateChapter(p.id, cid, patch)}
              onDeleteChapter={(cid) => onDeleteChapter(p.id, cid)}
              onAddClass={(chid, name) => onAddClass(p.id, chid, name)}
              onUpdateClass={(chid, cid, patch) => onUpdateClass(p.id, chid, cid, patch)}
              onDeleteClass={(chid, cid) => onDeleteClass(p.id, chid, cid)}
            />
          ))}

          {/* Add paper */}
          <div className="flex gap-[6px] mt-1 pl-[2px]">
            <input
              placeholder="+ Add paper…"
              value={newPaper}
              onChange={(e) => setNewPaper(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newPaper.trim()) {
                  onAddPaper(newPaper.trim());
                  setNewPaper("");
                }
              }}
              className="flex-1 bg-transparent border border-dashed border-border rounded-md text-textMain text-[0.82rem] px-2 py-[5px] outline-none focus:border-accent focus:border-solid placeholder:text-muted transition-colors"
            />
            <button
              onClick={() => {
                if (newPaper.trim()) {
                  onAddPaper(newPaper.trim());
                  setNewPaper("");
                }
              }}
              className="bg-surface border border-border text-accent font-bold text-[0.78rem] px-[10px] py-1 rounded-md hover:bg-accent hover:text-white transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
