"use client";

import { useState } from "react";
import type { Paper, Chapter, StudyClass } from "@/lib/types";
import ChapterBlock from "./ChapterBlock";
import Editable from "./Editable";

interface PaperBlockProps {
  paper: Paper;
  onDeletePaper: () => void;
  onRenamePaper: (name: string) => void;
  onAddChapter: (name: string) => void;
  onUpdateChapter: (cid: string, patch: Partial<Chapter>) => void;
  onDeleteChapter: (cid: string) => void;
  onAddClass: (chid: string, name: string) => void;
  onUpdateClass: (chid: string, cid: string, patch: Partial<StudyClass>) => void;
  onDeleteClass: (chid: string, cid: string) => void;
}

export default function PaperBlock({
  paper,
  onDeletePaper,
  onRenamePaper,
  onAddChapter,
  onUpdateChapter,
  onDeleteChapter,
  onAddClass,
  onUpdateClass,
  onDeleteClass,
}: PaperBlockProps) {
  const [open, setOpen] = useState(true);
  const [newCh, setNewCh] = useState("");

  return (
    <div className="bg-surface2 rounded-[10px] mb-[10px] border border-border overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center gap-2 px-3 py-[10px] cursor-pointer"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="text-muted text-[0.75rem] shrink-0">
          {open ? "▾" : "▸"}
        </span>
        <Editable
          value={paper.name}
          onSave={onRenamePaper}
          className="text-[0.95rem] font-bold flex-1 text-accent2"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDeletePaper();
          }}
          className="text-muted text-[0.72rem] px-1 py-[2px] rounded hover:text-danger hover:bg-danger/10 transition-colors shrink-0"
          title="Delete paper"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      {open && (
        <div className="px-[10px] pb-[10px]">
          {paper.chapters.map((ch) => (
            <ChapterBlock
              key={ch.id}
              chapter={ch}
              onDeleteChapter={() => onDeleteChapter(ch.id)}
              onRenameChapter={(name) => onUpdateChapter(ch.id, { name })}
              onAddClass={(name) => onAddClass(ch.id, name)}
              onUpdateClass={(cid, patch) => onUpdateClass(ch.id, cid, patch)}
              onDeleteClass={(cid) => onDeleteClass(ch.id, cid)}
            />
          ))}

          {/* Add chapter */}
          <div className="flex gap-[6px] mt-1">
            <input
              placeholder="+ Add chapter…"
              value={newCh}
              onChange={(e) => setNewCh(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newCh.trim()) {
                  onAddChapter(newCh.trim());
                  setNewCh("");
                }
              }}
              className="flex-1 bg-transparent border border-dashed border-border rounded-md text-textMain text-[0.82rem] px-2 py-[5px] outline-none focus:border-accent focus:border-solid placeholder:text-muted transition-colors"
            />
            <button
              onClick={() => {
                if (newCh.trim()) {
                  onAddChapter(newCh.trim());
                  setNewCh("");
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
