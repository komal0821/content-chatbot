"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import NicheSelector from "./NicheSelector";
import { NICHES } from "@/lib/trends/niches";

interface Props {
  onSend: (message: string, niche: string, photo: File | null) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [text, setText] = useState("");
  const [niche, setNiche] = useState<string>(NICHES[0]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setPhoto(f);
    setPreview(f ? URL.createObjectURL(f) : null);
  }

  function clearPhoto() {
    setPhoto(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() && !photo) return;
    onSend(text.trim(), niche, photo);
    setText("");
    clearPhoto();
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-border">
      <div className="max-w-3xl mx-auto p-4 space-y-2">
        {preview && (
          <div className="relative inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Selected" className="h-20 rounded" />
            <button
              type="button"
              onClick={clearPhoto}
              className="absolute -top-2 -right-2 bg-brand text-white rounded-full w-5 h-5 text-xs leading-none"
            >
              ×
            </button>
          </div>
        )}
        <div className="flex items-center gap-2">
          <NicheSelector value={niche} onChange={setNiche} />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            id="chat-photo-input"
          />
          <label
            htmlFor="chat-photo-input"
            className="cursor-pointer border border-border rounded px-2 py-2 text-sm shrink-0 hover:bg-background"
            title="Attach a photo"
          >
            📷
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Describe what you want, or attach a photo..."
            className="flex-1 min-w-0 border border-border rounded px-3 py-2 text-sm bg-surface text-foreground"
            disabled={disabled}
          />
          <button
            type="submit"
            disabled={disabled || (!text.trim() && !photo)}
            className="shrink-0 px-4 py-2 rounded bg-brand text-white hover:bg-brand-hover disabled:opacity-50 text-sm"
          >
            Send
          </button>
        </div>
      </div>
    </form>
  );
}
