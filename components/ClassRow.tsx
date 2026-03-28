"use client";

import { useState } from "react";
import type { StudyClass } from "@/lib/types";
import Editable from "./Editable";

interface ClassRowProps {
  cls: StudyClass;
  index: number;
  onToggle: () => void;
  onDelete: () => void;
  onRename: (name: string) => void;
  onDateChange: (due: string) => void;
  onUrlChange: (url: string) => void;
}

function isPast(dateStr: string): boolean {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date(new Date().toDateString());
}

export default function ClassRow({
  cls,
  index,
  onToggle,
  onDelete,
  onRename,
  onDateChange,
  onUrlChange,
}: ClassRowProps) {
  const overdue = !cls.done && isPast(cls.due);
  const [editingUrl, setEditingUrl] = useState(false);
  const [urlVal, setUrlVal] = useState(cls.url ?? "");

  return (
    <div
      className={`flex items-center gap-2 py-[7px] px-1 border-b border-border last:border-b-0 transition-colors ${
        overdue ? "bg-danger/[0.07] rounded-md" : ""
      }`}
    >
      {/* Index */}
      <span className="text-[0.65rem] font-mono text-muted min-w-[20px] text-right shrink-0">
        {index + 1}
      </span>

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={cls.done}
        onChange={onToggle}
        className="w-[15px] h-[15px] accent-accent cursor-pointer shrink-0"
      />

      {/* Name + URL */}
      <div className="flex-1 flex items-center gap-2 min-w-0 overflow-hidden">
        {cls.url ? (
          <a
            href={cls.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-[5px] flex-1 min-w-0 rounded px-1 py-[2px] transition-colors hover:bg-accent/10 group"
            title="Watch on YouTube"
          >
            <span className="text-[0.62rem] text-red-500 shrink-0">▶</span>
            <Editable
              value={cls.name}
              onSave={onRename}
              className="text-[0.84rem] text-textMain group-hover:text-accent transition-colors truncate"
            />
          </a>
        ) : (
          <Editable
            value={cls.name}
            onSave={onRename}
            className="text-[0.84rem] text-textMain flex-1"
          />
        )}

        {editingUrl ? (
          <input
            autoFocus
            className="flex-1 bg-surface border border-accent rounded-md text-textMain font-mono text-[0.7rem] px-2 py-[3px] outline-none min-w-0"
            value={urlVal}
            placeholder="Paste YouTube URL…"
            onChange={(e) => setUrlVal(e.target.value)}
            onBlur={() => {
              onUrlChange(urlVal);
              setEditingUrl(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onUrlChange(urlVal);
                setEditingUrl(false);
              }
              if (e.key === "Escape") setEditingUrl(false);
            }}
          />
        ) : (
          <span
            className="text-[0.72rem] cursor-pointer opacity-30 hover:opacity-100 transition-opacity shrink-0"
            onClick={() => setEditingUrl(true)}
            title="Edit URL"
          >
            🔗
          </span>
        )}
      </div>

      {/* Due date */}
      <input
        type="date"
        value={cls.due ?? ""}
        onChange={(e) => onDateChange(e.target.value)}
        className="bg-transparent border border-border rounded-md text-muted font-mono text-[0.68rem] px-[5px] py-[3px] outline-none shrink-0 focus:border-accent focus:text-textMain transition-colors"
      />

      {/* Overdue badge */}
      {overdue && (
        <span className="text-[0.6rem] font-mono bg-danger text-white rounded px-[5px] py-[2px] shrink-0">
          Late
        </span>
      )}

      {/* Delete */}
      <button
        onClick={onDelete}
        className="text-muted text-[0.72rem] px-1 py-[2px] rounded hover:text-danger hover:bg-danger/10 transition-colors shrink-0"
        title="Delete class"
      >
        ✕
      </button>
    </div>
  );
}
