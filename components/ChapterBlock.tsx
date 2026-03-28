"use client";

import { useState } from "react";
import type { Chapter } from "@/lib/types";
import ClassRow from "./ClassRow";
import Editable from "./Editable";

interface ChapterBlockProps {
  chapter: Chapter;
  onDeleteChapter: () => void;
  onRenameChapter: (name: string) => void;
  onAddClass: (name: string) => void;
  onUpdateClass: (cid: string, patch: Partial<Chapter["classes"][0]>) => void;
  onDeleteClass: (cid: string) => void;
}

export default function ChapterBlock({
  chapter,
  onDeleteChapter,
  onRenameChapter,
  onAddClass,
  onUpdateClass,
  onDeleteClass,
}: ChapterBlockProps) {
  const [open, setOpen] = useState(true);
  const [newCls, setNewCls] = useState("");

  const visibleClasses = chapter.classes.filter((c) => !c.done);
  const total = chapter.classes.length;
  const done = chapter.classes.filter((c) => c.done).length;

  return (
    <div className="bg-surface3 rounded-lg mb-2 border border-border">
      {/* Header */}
      <div
        className="flex items-center gap-[6px] px-[10px] py-2 cursor-pointer"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="text-muted text-[0.75rem] shrink-0">
          {open ? "▾" : "▸"}
        </span>
        <Editable
          value={chapter.name}
          onSave={onRenameChapter}
          className="text-[0.88rem] font-semibold flex-1"
        />
        <span className="text-[0.7rem] font-mono text-muted bg-surface2 px-[7px] py-[2px] rounded-full">
          {done}/{total}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDeleteChapter();
          }}
          className="text-muted text-[0.72rem] px-1 py-[2px] rounded hover:text-danger hover:bg-danger/10 transition-colors shrink-0"
          title="Delete chapter"
        >
          ✕
        </button>
      </div>

      {/* Body */}
      {open && (
        <div className="px-[10px] pb-2">
          {visibleClasses.map((cls) => (
            <ClassRow
              key={cls.id}
              cls={cls}
              index={chapter.classes.indexOf(cls)}
              onToggle={() => onUpdateClass(cls.id, { done: !cls.done })}
              onDelete={() => onDeleteClass(cls.id)}
              onRename={(name) => onUpdateClass(cls.id, { name })}
              onDateChange={(due) => onUpdateClass(cls.id, { due })}
              onUrlChange={(url) => onUpdateClass(cls.id, { url })}
            />
          ))}

          {visibleClasses.length === 0 && done > 0 && (
            <p className="text-[0.8rem] text-success font-mono py-[10px] px-1">
              ✅ All {done} classes done!
            </p>
          )}

          {/* Add class */}
          <div className="flex gap-[6px] mt-2">
            <input
              placeholder="+ Add class…"
              value={newCls}
              onChange={(e) => setNewCls(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && newCls.trim()) {
                  onAddClass(newCls.trim());
                  setNewCls("");
                }
              }}
              className="flex-1 bg-transparent border border-dashed border-border rounded-md text-textMain text-[0.82rem] px-2 py-[5px] outline-none focus:border-accent focus:border-solid placeholder:text-muted transition-colors"
            />
            <button
              onClick={() => {
                if (newCls.trim()) {
                  onAddClass(newCls.trim());
                  setNewCls("");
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
