"use client";

import React, { useState } from "react";
import { LoveMoment } from "@/data/loveDefaults";
import { PlusIcon } from "./Icons";

interface MomentsTimelineProps {
  moments: LoveMoment[];
  onAddMoment: (moment: Omit<LoveMoment, "id">) => void;
}

export function MomentsTimeline({ moments, onAddMoment }: MomentsTimelineProps) {
  const [showForm, setShowForm] = useState(false);
  const [dateLabel, setDateLabel] = useState("");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !note.trim()) return;
    onAddMoment({
      dateLabel: dateLabel.trim() || `Chapter ${moments.length + 1}`,
      title: title.trim(),
      note: note.trim(),
    });
    setDateLabel("");
    setTitle("");
    setNote("");
    setShowForm(false);
  };

  return (
    <section id="moments" className="section-block" aria-labelledby="moments-heading">
      <div className="section-header">
        <span className="eyebrow">Our Timeline</span>
        <h2 id="moments-heading" className="section-title">
          Chapters Worth Remembering
        </h2>
        <p className="section-subtitle">
          A quiet anthology of the milestones, rainy walks, and small evenings that brought us here.
        </p>
      </div>

      <ol className="timeline-list">
        {moments.map((moment) => (
          <li key={moment.id} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <div className="timeline-card">
              <span className="timeline-date">{moment.dateLabel}</span>
              <h3 className="timeline-title">{moment.title}</h3>
              <p className="timeline-note">{moment.note}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="deck-add-wrap">
        {!showForm ? (
          <button type="button" className="btn-ghost" onClick={() => setShowForm(true)}>
            <PlusIcon className="btn-icon" />
            Record a New Moment
          </button>
        ) : (
          <form className="inline-add-card" onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="field-label">
                Chapter or Date
                <input
                  type="text"
                  className="field-input"
                  placeholder="e.g., Autumn · Paris"
                  value={dateLabel}
                  onChange={(e) => setDateLabel(e.target.value)}
                  maxLength={40}
                />
              </label>
              <label className="field-label">
                Moment Title
                <input
                  type="text"
                  className="field-input"
                  placeholder="Late-night stargazing"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={70}
                  required
                />
              </label>
            </div>
            <label className="field-label">
              Memory
              <textarea
                className="field-textarea"
                rows={3}
                placeholder="Describe what made this moment unforgettable..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={320}
                required
              />
            </label>
            <div className="form-actions">
              <button type="button" className="btn-ghost" onClick={() => setShowForm(false)}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Save Moment
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
