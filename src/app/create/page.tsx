"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import MapView from "@/components/MapView";
import CoverArt from "@/components/illustrations/CoverArt";
import CategoryBadge from "@/components/CategoryBadge";
import { COVER_THEMES, towns } from "@/data/seed";
import { townPhoto } from "@/lib/photos";
import { draftStopToStop, useGranola } from "@/lib/store";
import type { DraftStop, IdealDay, StopCategory } from "@/lib/types";
import { STOP_CATEGORIES } from "@/lib/types";

type Step = 1 | 2 | 3 | 4;

function newDraftStop(lat: number, lng: number): DraftStop {
  return {
    tempId: `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: "",
    category: "food",
    note: "",
    lat,
    lng,
  };
}

export default function CreatePage() {
  const router = useRouter();
  const { addIdealDay, currentUserId } = useGranola();
  const [step, setStep] = useState<Step>(1);
  const [townId, setTownId] = useState<string | null>(null);
  const [stops, setStops] = useState<DraftStop[]>([]);
  const [editingStop, setEditingStop] = useState<DraftStop | null>(null);
  const [title, setTitle] = useState("");
  const [coverTheme, setCoverTheme] = useState<string>(COVER_THEMES[0]);

  const town = towns.find((t) => t.id === townId);

  function startAddStop() {
    if (!town) return;
    setEditingStop(newDraftStop(town.lat, town.lng));
  }

  function saveEditingStop() {
    if (!editingStop || !editingStop.name.trim()) return;
    const exists = stops.some((s) => s.tempId === editingStop.tempId);
    if (exists) {
      setStops((prev) => prev.map((s) => (s.tempId === editingStop.tempId ? editingStop : s)));
    } else {
      setStops((prev) => [...prev, editingStop]);
    }
    setEditingStop(null);
  }

  function moveStop(index: number, dir: -1 | 1) {
    setStops((prev) => {
      const next = [...prev];
      const j = index + dir;
      if (j < 0 || j >= next.length) return prev;
      [next[index], next[j]] = [next[j], next[index]];
      return next;
    });
  }

  function publish() {
    if (!town || !title.trim() || stops.length === 0) return;
    const dayId = `d-${Date.now()}`;
    const newStops = stops.map((s, i) => draftStopToStop(s, `s-new-${dayId}-${i}`));
    const day: IdealDay = {
      id: dayId,
      title: title.trim(),
      authorId: currentUserId,
      townId: town.id,
      stopIds: newStops.map((s) => s.id),
      coverImage: coverTheme,
      createdAt: new Date().toISOString(),
    };
    addIdealDay(day, newStops);
    router.push(`/day/${dayId}`);
  }

  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-center justify-between">
        <button type="button" onClick={() => router.back()} className="text-sm font-medium text-ink-faint">
          ← Back
        </button>
        <span className="rounded-full bg-spruce-light px-3 py-0.5 text-xs font-semibold text-spruce">
          Step {step}/4
        </span>
      </div>

      <h1 className="font-display text-2xl font-bold tracking-tight text-ink">Plan an ideal day</h1>

      {step === 1 ? (
        <div className="space-y-3">
          <p className="text-sm text-ink-soft">Which town is this day for?</p>
          {towns.map((t) => {
            const photo = townPhoto(t.slug);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTownId(t.id)}
                className={`flex w-full overflow-hidden rounded-2xl border text-left transition ${
                  townId === t.id
                    ? "border-spruce ring-2 ring-spruce/25"
                    : "border-spruce/15 hover:border-spruce/35"
                }`}
              >
                <span className="relative h-20 w-24 shrink-0">
                  <Image src={photo.src} alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span className="flex flex-1 flex-col justify-center bg-surface px-3 py-2">
                  <p className="font-display font-semibold text-ink">
                    {t.name}, {t.state}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-ink-faint">{t.blurb}</p>
                </span>
              </button>
            );
          })}
          <button
            type="button"
            disabled={!townId}
            onClick={() => setStep(2)}
            className="g-btn-primary w-full py-3 disabled:opacity-40"
          >
            Next: add stops →
          </button>
        </div>
      ) : null}

      {step === 2 && town ? (
        <div className="space-y-4">
          <p className="text-sm text-ink-soft">Add stops in {town.name}. Tap the map to place a pin.</p>
          {editingStop ? (
            <div className="space-y-3 rounded-xl border border-spruce/30 bg-spruce-light/40 p-4">
              <input
                placeholder="Stop name"
                value={editingStop.name}
                onChange={(e) => setEditingStop({ ...editingStop, name: e.target.value })}
                className="g-input"
              />
              <select
                value={editingStop.category}
                onChange={(e) =>
                  setEditingStop({ ...editingStop, category: e.target.value as StopCategory })
                }
                className="g-input"
              >
                {STOP_CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
              <textarea
                placeholder="Short note (why this stop?)"
                value={editingStop.note}
                onChange={(e) => setEditingStop({ ...editingStop, note: e.target.value })}
                rows={2}
                className="g-input"
              />
              <MapView
                center={[editingStop.lat, editingStop.lng]}
                zoom={13}
                pickMode
                pickMarker={{ lat: editingStop.lat, lng: editingStop.lng }}
                onPick={(lat, lng) => setEditingStop({ ...editingStop, lat, lng })}
                className="h-40 w-full overflow-hidden rounded-lg border border-stone-muted"
              />
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditingStop(null)} className="g-btn-ghost flex-1 py-2.5">
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveEditingStop}
                  disabled={!editingStop.name.trim()}
                  className="g-btn-primary flex-1 py-2.5 disabled:opacity-40"
                >
                  Save stop
                </button>
              </div>
            </div>
          ) : (
            <>
              <ul className="space-y-2">
                {stops.map((s) => (
                  <li
                    key={s.tempId}
                    className="flex items-center justify-between rounded-lg border border-stone-muted bg-surface px-3 py-2.5"
                  >
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <CategoryBadge category={s.category} size="sm" />
                      {s.name}
                    </span>
                    <button
                      type="button"
                      className="text-xs font-semibold text-spruce"
                      onClick={() => setEditingStop(s)}
                    >
                      Edit
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={startAddStop}
                className="w-full rounded-lg border border-dashed border-stone-muted py-3.5 text-sm font-medium text-ink-faint hover:border-spruce/40 hover:bg-spruce-light/50"
              >
                + Add a stop
              </button>
            </>
          )}
          <div className="flex gap-2">
            <button type="button" onClick={() => setStep(1)} className="g-btn-ghost flex-1 py-3">
              Back
            </button>
            <button
              type="button"
              disabled={stops.length === 0 || !!editingStop}
              onClick={() => setStep(3)}
              className="g-btn-primary flex-1 py-3 disabled:opacity-40"
            >
              Next: reorder →
            </button>
          </div>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="space-y-3">
          <p className="text-sm text-ink-soft">Order your stops — first is where the day starts.</p>
          <ol className="space-y-2">
            {stops.map((s, i) => (
              <li
                key={s.tempId}
                className="flex items-center gap-2 rounded-lg border border-stone-muted bg-surface px-3 py-2.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-spruce-light font-display text-sm font-semibold text-spruce">
                  {i + 1}
                </span>
                <span className="flex-1 text-sm font-medium">{s.name}</span>
                <button type="button" onClick={() => moveStop(i, -1)} disabled={i === 0} className="px-2 text-ink-faint disabled:opacity-25">
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => moveStop(i, 1)}
                  disabled={i === stops.length - 1}
                  className="px-2 text-ink-faint disabled:opacity-25"
                >
                  ↓
                </button>
              </li>
            ))}
          </ol>
          <div className="flex gap-2">
            <button type="button" onClick={() => setStep(2)} className="g-btn-ghost flex-1 py-3">
              Back
            </button>
            <button type="button" onClick={() => setStep(4)} className="g-btn-primary flex-1 py-3">
              Next: title →
            </button>
          </div>
        </div>
      ) : null}

      {step === 4 ? (
        <div className="space-y-4">
          <input
            placeholder="Title — e.g. My Ideal Mountain Day"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="g-input font-display text-lg font-semibold"
          />
          <div>
            <p className="mb-2 text-xs font-medium text-ink-faint">Cover</p>
            <div className="grid grid-cols-2 gap-2">
              {COVER_THEMES.map((theme) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setCoverTheme(theme)}
                  className={`overflow-hidden rounded-xl border transition ${
                    coverTheme === theme ? "border-spruce ring-2 ring-spruce/25" : "border-spruce/15"
                  }`}
                >
                  <CoverArt theme={theme} className="relative h-20 w-full" />
                  <span className="block bg-surface py-1 text-[10px] font-medium capitalize text-ink-soft">
                    {theme.replace("-", " ")}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setStep(3)} className="g-btn-ghost flex-1 py-3">
              Back
            </button>
            <button
              type="button"
              disabled={!title.trim()}
              onClick={publish}
              className="g-btn-primary flex-1 py-3 disabled:opacity-40"
            >
              Publish
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
