"use client";

import { useState, useEffect } from "react";

interface EditableProps {
  value: string;
  onSave: (val: string) => void;
  className?: string;
  stopPropagation?: boolean;
}

export default function Editable({
  value,
  onSave,
  className = "",
  stopPropagation = true,
}: EditableProps) {
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState(value);

  useEffect(() => setVal(value), [value]);

  if (editing) {
    return (
      <input
        autoFocus
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onBlur={() => {
          onSave(val);
          setEditing(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSave(val);
            setEditing(false);
          }
          if (e.key === "Escape") setEditing(false);
        }}
        onClick={(e) => stopPropagation && e.stopPropagation()}
        className={`${className} bg-surface3 border border-accent rounded px-1 outline-none font-[inherit] text-[inherit] font-[inherit] w-full`}
      />
    );
  }

  return (
    <span
      className={`${className} cursor-text border-b border-dashed border-transparent hover:border-muted transition-colors`}
      onClick={(e) => {
        stopPropagation && e.stopPropagation();
        setEditing(true);
      }}
      title="Click to rename"
    >
      {value}
    </span>
  );
}
