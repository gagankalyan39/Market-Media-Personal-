"use client";

import React, { useState } from "react";
import { LoveLetterData } from "@/data/loveDefaults";
import { FeatherIcon, HeartIcon } from "./Icons";

interface LoveLetterProps {
  letter: LoveLetterData;
  onChangeLetter: (next: LoveLetterData) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
}

export function LoveLetter({
  letter,
  onChangeLetter,
  isOpen,
  onToggleOpen,
}: LoveLetterProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState<LoveLetterData>(letter);

  const handleOpenEdit = () => {
    setDraft(letter);
    setIsEditing(true);
  };

  const handleSaveEdit = (event: React.FormEvent) => {
    event.preventDefault();
    onChangeLetter({
      recipient: draft.recipient.trim() || "My Favorite Person",
      sender: draft.sender.trim() || "Always Yours",
      body: draft.body.trim() || letter.body,
    });
    setIsEditing(false);
  };

  const handleCopy = async () => {
    const formatted = `Dearest ${letter.recipient},\n\n${letter.body}\n\nForever yours,\n${letter.sender}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <section id="letter" className="section-block" aria-labelledby="letter-heading">
      <div className="section-header">
        <span className="eyebrow">Sealed Note</span>
        <h2 id="letter-heading" className="section-title">
          A Letter Kept for You
        </h2>
        <p className="section-subtitle">
          Tap the crimson wax seal to unfold the keepsake, or personalize the words to make it yours.
        </p>
      </div>

      {!isOpen ? (
        <div className="envelope-stage">
          <button
            type="button"
            className="envelope-card"
            onClick={onToggleOpen}
            aria-expanded={false}
          >
            <span className="envelope-flap" aria-hidden="true" />
            <span className="envelope-content">
              <span className="envelope-to">For {letter.recipient}</span>
              <span className="wax-seal" aria-hidden="true">
                <HeartIcon className="wax-heart" filled />
              </span>
              <span className="envelope-hint">Break seal to read</span>
            </span>
          </button>
        </div>
      ) : (
        <article className="letter-sheet" aria-live="polite">
          <div className="letter-topline">
            <span className="letter-date-mark">Keepsake Edition</span>
            <div className="letter-actions">
              {!isEditing && (
                <>
                  <button type="button" className="btn-ghost" onClick={handleCopy}>
                    {copied ? "Copied!" : "Copy Note"}
                  </button>
                  <button type="button" className="btn-ghost" onClick={handleOpenEdit}>
                    <FeatherIcon className="btn-icon" />
                    Personalize
                  </button>
                </>
              )}
              <button
                type="button"
                className="btn-ghost"
                onClick={() => {
                  setIsEditing(false);
                  onToggleOpen();
                }}
              >
                Seal Again
              </button>
            </div>
          </div>

          {isEditing ? (
            <form className="letter-form" onSubmit={handleSaveEdit}>
              <div className="form-row">
                <label className="field-label">
                  To
                  <input
                    type="text"
                    className="field-input"
                    value={draft.recipient}
                    onChange={(e) => setDraft({ ...draft, recipient: e.target.value })}
                    maxLength={60}
                    required
                  />
                </label>
                <label className="field-label">
                  From
                  <input
                    type="text"
                    className="field-input"
                    value={draft.sender}
                    onChange={(e) => setDraft({ ...draft, sender: e.target.value })}
                    maxLength={60}
                    required
                  />
                </label>
              </div>
              <label className="field-label">
                Message
                <textarea
                  className="field-textarea"
                  rows={5}
                  value={draft.body}
                  onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                  maxLength={700}
                  required
                />
              </label>
              <div className="form-actions">
                <button type="button" className="btn-ghost" onClick={() => setIsEditing(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Keepsake
                </button>
              </div>
            </form>
          ) : (
            <div className="letter-prose">
              <p className="letter-salutation">Dearest {letter.recipient},</p>
              <p className="letter-body">{letter.body}</p>
              <p className="letter-signoff">
                Forever yours,
                <span>{letter.sender}</span>
              </p>
            </div>
          )}
        </article>
      )}
    </section>
  );
}
