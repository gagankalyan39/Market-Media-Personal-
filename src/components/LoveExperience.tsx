"use client";

import React, { useEffect, useState } from "react";
import {
  AFFECTION_WHISPERS,
  DEFAULT_LETTER,
  DEFAULT_MOMENTS,
  DEFAULT_REASONS,
  DEFAULT_SINCE_DATE,
  LoveLetterData,
  LoveMoment,
  LoveReason,
} from "@/data/loveDefaults";
import { usePersistentState } from "@/hooks/usePersistentState";
import { BurstParticle, FloatingPetals } from "./FloatingPetals";
import { CalendarIcon, HeartIcon, SparkleIcon } from "./Icons";
import { LoveLetter } from "./LoveLetter";
import { MomentsTimeline } from "./MomentsTimeline";
import { ReasonsDeck } from "./ReasonsDeck";

function computeDaysTogether(sinceDate: string): number | null {
  const parsed = new Date(`${sinceDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const now = new Date();
  const diffMs = now.getTime() - parsed.getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

export function LoveExperience() {
  const [petalsEnabled, setPetalsEnabled] = usePersistentState<boolean>(
    "velvet-petals-enabled",
    true
  );
  const [heartbeats, setHeartbeats] = usePersistentState<number>("velvet-heartbeats", 128);
  const [sinceDate, setSinceDate] = usePersistentState<string>(
    "velvet-since-date",
    DEFAULT_SINCE_DATE
  );
  const [letter, setLetter] = usePersistentState<LoveLetterData>(
    "velvet-letter",
    DEFAULT_LETTER
  );
  const [reasons, setReasons] = usePersistentState<LoveReason[]>(
    "velvet-reasons",
    DEFAULT_REASONS
  );
  const [moments, setMoments] = usePersistentState<LoveMoment[]>(
    "velvet-moments",
    DEFAULT_MOMENTS
  );

  const [letterOpen, setLetterOpen] = useState(false);
  const [editingDate, setEditingDate] = useState(false);
  const [whisperIndex, setWhisperIndex] = useState(0);
  const [daysTogether, setDaysTogether] = useState<number | null>(null);
  const [bursts, setBursts] = useState<BurstParticle[]>([]);

  useEffect(() => {
    setDaysTogether(computeDaysTogether(sinceDate));
  }, [sinceDate]);

  const handleSendHeartbeat = () => {
    setHeartbeats((count) => count + 1);
    setWhisperIndex((idx) => (idx + 1) % AFFECTION_WHISPERS.length);

    const timestamp = Date.now();
    const nextBursts: BurstParticle[] = Array.from({ length: 7 }, (_, i) => ({
      id: timestamp + i,
      xOffset: (i - 3) * 26 + ((i % 2 === 0 ? 1 : -1) * 10),
      yOffset: -80 - (i % 3) * 34,
      scale: 0.75 + (i % 3) * 0.25,
    }));
    setBursts(nextBursts);

    window.setTimeout(() => {
      setBursts((current) =>
        current.filter((item) => !nextBursts.some((added) => added.id === item.id))
      );
    }, 1100);
  };

  const handleOpenLetterFromHero = () => {
    setLetterOpen(true);
    const el = document.getElementById("letter");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAddReason = (nextReason: Omit<LoveReason, "id">) => {
    setReasons((prev) => [...prev, { ...nextReason, id: `r-${Date.now()}` }]);
  };

  const handleAddMoment = (nextMoment: Omit<LoveMoment, "id">) => {
    setMoments((prev) => [...prev, { ...nextMoment, id: `m-${Date.now()}` }]);
  };

  const handleResetDefaults = () => {
    setSinceDate(DEFAULT_SINCE_DATE);
    setLetter(DEFAULT_LETTER);
    setReasons(DEFAULT_REASONS);
    setMoments(DEFAULT_MOMENTS);
    setHeartbeats(128);
  };

  return (
    <div className="page-shell">
      <FloatingPetals enabled={petalsEnabled} bursts={bursts} />

      <header className="top-nav">
        <div className="nav-inner">
          <a href="#" className="brand-mark">
            <HeartIcon className="brand-heart" filled />
            <span>Velvet &amp; Verse</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            <a href="#letter">Letter</a>
            <a href="#reasons">Reasons</a>
            <a href="#moments">Moments</a>
          </nav>

          <div className="nav-utilities">
            <button
              type="button"
              className="pill-toggle"
              onClick={() => setPetalsEnabled((prev) => !prev)}
              aria-pressed={petalsEnabled}
            >
              <SparkleIcon className="btn-icon" />
              {petalsEnabled ? "Petals On" : "Petals Off"}
            </button>
            <div className="heartbeat-badge" title="Heartbeats sent">
              <HeartIcon className="badge-heart" filled />
              <span>{heartbeats}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-eyebrow-row">
            <span className="eyebrow">A Digital Keepsake</span>
            <span className="dot-sep" aria-hidden="true">
              ·
            </span>
            {!editingDate ? (
              <button
                type="button"
                className="since-pill"
                onClick={() => setEditingDate(true)}
                title="Change start date"
              >
                <CalendarIcon className="btn-icon" />
                {daysTogether !== null
                  ? `${daysTogether.toLocaleString()} days of us`
                  : "Set our date"}
              </button>
            ) : (
              <form
                className="date-inline-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setEditingDate(false);
                }}
              >
                <input
                  type="date"
                  className="date-input"
                  aria-label="Anniversary or start date"
                  value={sinceDate}
                  onChange={(e) => setSinceDate(e.target.value)}
                />
                <button type="submit" className="btn-ghost-sm">
                  Done
                </button>
              </form>
            )}
          </div>

          <h1 id="hero-title" className="hero-title">
            For the quiet magic
            <br />
            <em>of loving you.</em>
          </h1>

          <p className="hero-lead">
            An intimate corner of the web crafted to hold love letters, small reasons, and chapters
            you never want to forget.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn-primary btn-lg" onClick={handleOpenLetterFromHero}>
              Open Love Letter
            </button>
            <button
              type="button"
              className="btn-heartbeat btn-lg"
              onClick={handleSendHeartbeat}
            >
              <HeartIcon className="btn-icon pulse-icon" filled />
              Send a Heartbeat
            </button>
          </div>

          <p className="whisper-banner" aria-live="polite">
            &ldquo;{AFFECTION_WHISPERS[whisperIndex]}&rdquo;
          </p>
        </section>

        <LoveLetter
          letter={letter}
          onChangeLetter={setLetter}
          isOpen={letterOpen}
          onToggleOpen={() => setLetterOpen((prev) => !prev)}
        />

        <ReasonsDeck reasons={reasons} onAddReason={handleAddReason} />

        <MomentsTimeline moments={moments} onAddMoment={handleAddMoment} />
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-note">
            Crafted with warmth for Vercel · Velvet &amp; Verse Sample UI
          </p>
          <button type="button" className="btn-link" onClick={handleResetDefaults}>
            Restore sample notes
          </button>
        </div>
      </footer>
    </div>
  );
}
