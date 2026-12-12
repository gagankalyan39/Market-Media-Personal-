"use client";

import React, { useState } from "react";
import { LoveReason } from "@/data/loveDefaults";
import { HeartIcon, PlusIcon, ShuffleIcon } from "./Icons";

interface ReasonsDeckProps {
  reasons: LoveReason[];
  onAddReason: (reason: Omit<LoveReason, "id">) => void;
}

export function ReasonsDeck({ reasons, onAddReason }: ReasonsDeckProps) {
  const [index, setIndex] = useState(0);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [showAdd, setShowAdd] = useState(false);
  const [tag, setTag] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const safeIndex = reasons.length > 0 ? index % reasons.length : 0;
  const current = reasons[safeIndex];

  const handleNext = () => setIndex((prev) => (prev + 1) % reasons.length);
  const handlePrev = () => setIndex((prev) => (prev - 1 + reasons.length) % reasons.length);

  const handleShuffle = () => {
    if (reasons.length <= 1) return;
    let next = safeIndex;
    while (next === safeIndex) {
      next = Math.floor(Math.random() * reasons.length);
    }
    setIndex(next);
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onAddReason({
      tag: tag.trim() || "Always",
      title: title.trim(),
      body: body.trim(),
    });
    setTag("");
    setTitle("");
    setBody("");
    setShowAdd(false);
    setIndex(reasons.length);
  };

  return (
    <section id="reasons" className="section-block" aria-labelledby="reasons-heading">
      <div className="section-header">
        <span className="eyebrow">Keepsake Deck</span>
        <h2 id="reasons-heading" className="section-title">
          Little Reasons I Adore You
        </h2>
        <p className="section-subtitle">
          Flip through the cards or tuck a new note into the stack whenever a moment strikes.
        </p>
      </div>

      {current && (
        <div className="deck-shell">
          <div className="deck-backdrop deck-backdrop-back" aria-hidden="true" />
          <div className="deck-backdrop deck-backdrop-mid" aria-hidden="true" />

          <article className="reason-card" key={current.id}>
            <div className="reason-card-top">
              <span className="reason-pill">{current.tag}</span>
              <span className="reason-counter">
                {String(safeIndex + 1).padStart(2, "0")} / {String(reasons.length).padStart(2, "0")}
              </span>
            </div>

            <h3 className="reason-title">{current.title}</h3>
            <p className="reason-body">{current.body}</p>

            <div className="reason-card-footer">
              <button
                type="button"
                className={`like-pill ${likedIds[current.id] ? "is-liked" : ""}`}
                onClick={() => toggleLike(current.id)}
                aria-pressed={Boolean(likedIds[current.id])}
              >
                <HeartIcon className="btn-icon" filled={Boolean(likedIds[current.id])} />
                {likedIds[current.id] ? "Cherished" : "Cherish"}
              </button>

              <div className="deck-controls">
                <button type="button" className="btn-ghost" onClick={handlePrev}>
                  Prev
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleShuffle}
                  aria-label="Shuffle reason card"
                >
                  <ShuffleIcon className="btn-icon" />
                  Shuffle
                </button>
                <button type="button" className="btn-primary" onClick={handleNext}>
                  Next Card
                </button>
              </div>
            </div>
          </article>
        </div>
      )}

      <div className="deck-add-wrap">
        {!showAdd ? (
          <button type="button" className="btn-ghost" onClick={() => setShowAdd(true)}>
            <PlusIcon className="btn-icon" />
            Add a Reason Card
          </button>
        ) : (
          <form className="inline-add-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="field-label">
                Tag
                <input
                  type="text"
                  className="field-input"
                  placeholder="e.g., Mornings"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  maxLength={24}
                />
              </label>
              <label className="field-label">
                Headline
                <input
                  type="text"
                  className="field-input"
                  placeholder="The way you laugh..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={70}
                  required
                />
              </label>
            </div>
            <label className="field-label">
              Note
              <textarea
                className="field-textarea"
                rows={3}
                placeholder="Write a small truth worth keeping..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                maxLength={280}
                required
              />
            </label>
            <div className="form-actions">
              <button type="button" className="btn-ghost" onClick={() => setShowAdd(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Add to Stack
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
