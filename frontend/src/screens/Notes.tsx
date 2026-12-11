// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.

import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";
import { DataForm } from "@/blocks";

const { Button, Input, Textarea, Label, Empty } = UI;

const { Plus, Search, Check, X, ChevronRight, Clock, Trash, Edit, AlertCircle, CheckCircle } =
  Icons;

const MIN = 60000;
const HOUR = 3600000;
const DAY = 86400000;
const NOW = Date.now();
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const SEED_NOTES = [
  {
    id: "n-914",
    body: "Dentist moved to Thursday 9:40. Bring the new insurance card, the one in the green folder, not the wallet.",
    updatedAt: NOW - 18 * MIN,
  },
  {
    id: "n-913",
    body: "Gift ideas for Mum: seed kit for the balcony, the Kate Atkinson paperback, wool socks size 38.",
    updatedAt: NOW - 2 * HOUR,
  },
  {
    id: "n-911",
    body: "Flat 3B viewing: radiator in the back room stays cold, landlord says the boiler was serviced in March. Ask for that in writing before signing anything.",
    updatedAt: NOW - 5 * HOUR,
  },
  {
    id: "n-908",
    body: "Standup: import script is finished, still blocked on staging access, picking up the CSV column mapping after lunch.",
    updatedAt: NOW - 1 * DAY - 3 * HOUR,
  },
  {
    id: "n-905",
    body: "Sourdough: 80 g starter, 350 g water, 500 g flour, 10 g salt. Fold every 30 minutes for two hours, then cold proof overnight.",
    updatedAt: NOW - 1 * DAY - 7 * HOUR,
  },
  {
    id: "n-901",
    body: "Rear left tyre is losing pressure again. Garage on Rossmarkt opens at 7:30 on Saturday. Service book is in the glovebox.",
    updatedAt: NOW - 3 * DAY,
  },
  {
    id: "n-896",
    body: "Read next: Piranesi, The Overstory, and the Icelandic crime one Nadia kept talking about at dinner.",
    updatedAt: NOW - 5 * DAY,
  },
  {
    id: "n-890",
    body: "Cabin: wifi is written on the fridge note. Bins go out Sunday night, recycling every second week. Key goes back under the blue pot.",
    updatedAt: NOW - 9 * DAY,
  },
];

const rel = (ts) => {
  const diff = Date.now() - ts;
  if (diff < MIN) return "just now";
  if (diff < HOUR) return Math.max(1, Math.round(diff / MIN)) + " min ago";
  if (diff < DAY) return Math.max(1, Math.round(diff / HOUR)) + " h ago";
  if (diff < 2 * DAY) return "yesterday";
  if (diff < 7 * DAY) return Math.round(diff / DAY) + " days ago";
  const d = new Date(ts);
  return MONTHS[d.getMonth()] + " " + d.getDate();
};

const Highlight = ({ text, term }) => {
  if (!term) return text;
  const lower = text.toLowerCase();
  const q = term.toLowerCase();
  const out = [];
  let i = 0;
  let n = 0;
  while (i <= text.length) {
    const idx = lower.indexOf(q, i);
    if (idx < 0) {
      out.push(text.slice(i));
      break;
    }
    out.push(text.slice(i, idx));
    out.push(
      <mark key={"m" + n++} className="kite-mark">
        {text.slice(idx, idx + q.length)}
      </mark>,
    );
    i = idx + q.length;
  }
  return out;
};

export default function Screen() {
  const navigate = useNavigate();
  const fg = brand.primaryColor;
  const muted = brand.neutralColor;
  const accent = brand.accentColor;
  const hairline = "color-mix(in srgb, " + fg + " 14%, transparent)";
  const num = { fontVariantNumeric: "tabular-nums" };

  const [notes, setNotes] = React.useState(SEED_NOTES);
  const [query, setQuery] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [storage, setStorage] = React.useState("checking");
  const [editingId, setEditingId] = React.useState(null);
  const [draft, setDraft] = React.useState("");
  const [draftError, setDraftError] = React.useState("");
  const [confirmId, setConfirmId] = React.useState(null);
  const [composerKey, setComposerKey] = React.useState(0);
  const [pulse, setPulse] = React.useState(false);
  const [toast, setToast] = React.useState(null);

  const timers = React.useRef([]);
  const later = (fn, ms) => {
    const t = setTimeout(fn, ms);
    timers.current.push(t);
    return t;
  };
  React.useEffect(() => {
    later(() => {
      setLoading(false);
      setStorage("saved");
    }, 700);
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const touchStorage = () => {
    setStorage("saving");
    later(() => setStorage("saved"), 300);
  };
  const say = (msg) => {
    setToast(msg);
    later(() => setToast(null), 2600);
  };

  const addNote = (values) => {
    const body = String((values && values.body) || "").trim();
    if (!body) return;
    setNotes((prev) => [
      { id: "n-" + Math.round(Math.random() * 9000 + 950), body, updatedAt: Date.now() },
      ...prev,
    ]);
    setQuery("");
    touchStorage();
    later(() => setComposerKey((k) => k + 1), 900);
  };

  const startEdit = (note) => {
    setConfirmId(null);
    setDraftError("");
    setEditingId(note.id);
    setDraft(note.body);
  };
  const saveEdit = (id) => {
    if (!draft.trim()) {
      setDraftError("A note needs some text. Add a line, or delete the note instead.");
      return;
    }
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, body: draft.trim(), updatedAt: Date.now() } : n)),
    );
    setEditingId(null);
    setDraftError("");
    touchStorage();
    say("Note updated. It moved to the top.");
  };
  const removeNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    setConfirmId(null);
    touchStorage();
    say("Note deleted from this browser.");
  };

  const term = query.trim();
  const filtered = notes
    .filter((n) => (term ? n.body.toLowerCase().includes(term.toLowerCase()) : true))
    .slice()
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const CHIP = {
    checking: { label: "Reading this browser's storage", Icon: Clock },
    saving: { label: "Saving to this browser", Icon: Clock },
    saved: { label: "Saved on this device", Icon: CheckCircle },
    blocked: { label: "This browser blocked storage", Icon: AlertCircle },
  };
  const chip = CHIP[storage];
  const ChipIcon = chip.Icon;

  const card = {
    backgroundColor: "color-mix(in srgb, " + brand.backgroundColor + " 35%, white)",
    borderColor: fg,
    boxShadow: "3px 3px 0 0 " + fg,
  };
  const pill =
    "inline-flex items-center justify-center gap-[8px] rounded-full text-[14px] font-medium kite-lift";

  return (
    <div
      data-kite
      className="min-h-full w-full"
      style={{ backgroundColor: brand.backgroundColor, color: fg, fontFamily: brand.fontBody }}
    >
      <style>{`
        [data-kite] :is(button,input,textarea,a,[tabindex]):focus-visible{outline:3px solid ${fg};outline-offset:2px;border-radius:16px}
        .kite-mark{background-color:color-mix(in srgb, ${accent} 42%, transparent);color:inherit;border-radius:3px;padding:0 3px}
        .kite-lift{transition:transform 180ms cubic-bezier(0.2,0.9,0.2,1.04),box-shadow 180ms cubic-bezier(0.2,0.9,0.2,1.04)}
        .kite-lift:hover{transform:translate(-1px,-1px)}
        .kite-lift:active{transform:translate(1px,1px)}
        @keyframes kite-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .kite-in{animation:kite-in 300ms cubic-bezier(0.2,0.9,0.2,1.04)}
        @keyframes kite-breathe{0%,100%{opacity:1}50%{opacity:.45}}
        .kite-skel{animation:kite-breathe 900ms cubic-bezier(0.2,0.9,0.2,1.04) infinite}
        @keyframes kite-ring{0%,100%{box-shadow:4px 5px 0 0 ${fg}}50%{box-shadow:4px 5px 0 0 ${accent}}}
        .kite-pulse{animation:kite-ring 900ms cubic-bezier(0.2,0.9,0.2,1.04) 2}
        @media (prefers-reduced-motion: reduce){[data-kite] *{animation:none !important;transition:none !important}}
      `}</style>

      <div className="mx-auto w-full max-w-[1400px] px-[16px] md:px-[24px] py-[24px]">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
          <div className="lg:col-span-5">
            <p
              className="inline-flex items-center gap-[8px] rounded-full border px-[12px] py-[8px] text-[14px]"
              style={{
                borderColor: fg,
                backgroundColor: "color-mix(in srgb, " + accent + " 18%, transparent)",
              }}
              aria-live="polite"
            >
              <ChipIcon size={16} aria-hidden="true" />
              {chip.label}
            </p>
            <h1
              className="text-[24px] md:text-[80px] leading-[0.95] mt-[12px]"
              style={{ fontFamily: brand.fontHeading }}
            >
              Notes.
            </h1>
            <p
              className="text-[18px] leading-[1.5] mt-[12px] max-w-[46ch]"
              style={{ color: muted }}
            >
              Plain text, kept in this browser on this device. No account, no sync, nothing sent to
              a server.
            </p>
          </div>

          <section
            aria-labelledby="composer-heading"
            className={
              "lg:col-span-7 rounded-[24px] border p-[16px] md:p-[24px] " +
              (pulse ? "kite-pulse" : "")
            }
            style={{ ...card, boxShadow: "4px 5px 0 0 " + fg }}
          >
            <h2
              id="composer-heading"
              className="text-[20px]"
              style={{ fontFamily: brand.fontHeading }}
            >
              Write a note
            </h2>
            <p className="text-[14px] mt-[8px] mb-[16px]" style={{ color: muted }}>
              Just text. No title, no formatting, nothing to tidy up afterwards.
            </p>
            <DataForm
              key={composerKey}
              fields={[
                {
                  key: "body",
                  label: "Note text",
                  type: "textarea",
                  required: true,
                  placeholder: "Bins out Sunday night, recycling every second week.",
                },
              ]}
              submitLabel="Save note"
              successMessage="Saved to this browser."
              onSubmit={addNote}
            />
          </section>
        </header>

        <section aria-labelledby="list-heading" className="mt-[24px]">
          <div className="flex flex-wrap items-end justify-between gap-[16px]">
            <div>
              <h2
                id="list-heading"
                className="text-[24px]"
                style={{ fontFamily: brand.fontHeading }}
              >
                All notes
              </h2>
              <p className="text-[14px] mt-[8px]" style={{ color: muted, ...num }}>
                {term
                  ? "Showing " +
                    filtered.length +
                    " of " +
                    notes.length +
                    " notes for “" +
                    term +
                    "”"
                  : notes.length +
                    (notes.length === 1 ? " note" : " notes") +
                    ", newest activity first"}
              </p>
            </div>

            <div className="w-full sm:w-[340px]">
              <Label htmlFor="note-search" className="block text-[14px] mb-[8px]">
                Search inside notes
              </Label>
              <div className="relative">
                <Search
                  size={16}
                  aria-hidden="true"
                  className="absolute left-[12px] top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ color: muted }}
                />
                <Input
                  id="note-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="tyre, sourdough, Thursday"
                  className="w-full h-[44px] rounded-full pl-[36px] pr-[16px] text-[16px] border"
                  style={{
                    borderColor: fg,
                    backgroundColor: "color-mix(in srgb, " + brand.backgroundColor + " 25%, white)",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="h-px my-[16px]" style={{ backgroundColor: hairline }} />

          {loading ? (
            <div>
              <p className="sr-only" role="status">
                Opening your notes from this browser's storage.
              </p>
              <ul
                className="columns-1 md:columns-2 xl:columns-3"
                style={{ columnGap: "16px" }}
                aria-hidden="true"
              >
                {[96, 132, 72].map((h, i) => (
                  <li key={i} className="break-inside-avoid mb-[16px]">
                    <div
                      className="kite-skel rounded-[16px] border p-[16px]"
                      style={{ ...card, height: h }}
                    >
                      <div
                        className="h-[16px] rounded-[3px]"
                        style={{ backgroundColor: hairline }}
                      />
                      <div
                        className="h-[16px] mt-[12px] w-2/3 rounded-[3px]"
                        style={{ backgroundColor: hairline }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : notes.length === 0 ? (
            <Empty
              title="No notes on this device yet"
              description="Write the first one in the box above. It saves straight into this browser, and stays here."
              action={
                <Button
                  className={pill + " h-[44px] px-[16px] border"}
                  style={{
                    backgroundColor: accent,
                    color: fg,
                    borderColor: fg,
                    boxShadow: "3px 3px 0 0 " + fg,
                  }}
                  onClick={() => {
                    setPulse(true);
                    later(() => setPulse(false), 1800);
                  }}
                >
                  <Plus size={16} aria-hidden="true" /> Start a note
                </Button>
              }
            />
          ) : filtered.length === 0 ? (
            <Empty
              title={"Nothing matches “" + term + "”"}
              description="Search reads the text inside every note. Try a shorter word, or clear the search to see all of them again."
              action={
                <Button
                  className={pill + " h-[44px] px-[16px] border"}
                  style={{
                    backgroundColor: accent,
                    color: fg,
                    borderColor: fg,
                    boxShadow: "3px 3px 0 0 " + fg,
                  }}
                  onClick={() => setQuery("")}
                >
                  <X size={16} aria-hidden="true" /> Clear search
                </Button>
              }
            />
          ) : (
            <ul className="columns-1 md:columns-2 xl:columns-3" style={{ columnGap: "16px" }}>
              {filtered.map((note) => {
                const isEditing = editingId === note.id;
                const isConfirming = confirmId === note.id;
                return (
                  <li key={note.id} className="break-inside-avoid mb-[16px] kite-in">
                    <article className="rounded-[16px] border p-[16px]" style={card}>
                      {isEditing ? (
                        <div>
                          <Label htmlFor={"edit-" + note.id} className="block text-[14px] mb-[8px]">
                            Edit note text
                          </Label>
                          <Textarea
                            id={"edit-" + note.id}
                            rows={5}
                            value={draft}
                            onChange={(e) => {
                              setDraft(e.target.value);
                              if (draftError) setDraftError("");
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Escape") setEditingId(null);
                            }}
                            className="w-full rounded-[16px] border p-[12px] text-[16px] leading-[1.5]"
                            style={{
                              borderColor: fg,
                              backgroundColor:
                                "color-mix(in srgb, " + brand.backgroundColor + " 20%, white)",
                            }}
                          />
                          {draftError ? (
                            <p
                              role="alert"
                              className="flex items-start gap-[8px] text-[14px] mt-[8px] pl-[12px] border-l-[3px]"
                              style={{ borderColor: accent }}
                            >
                              <AlertCircle size={16} aria-hidden="true" />
                              {draftError}
                            </p>
                          ) : (
                            <p className="text-[14px] mt-[8px]" style={{ color: muted, ...num }}>
                              {draft.trim().length} characters. Saving moves this note to the top.
                            </p>
                          )}
                          <div className="flex flex-wrap gap-[8px] mt-[16px]">
                            <Button
                              className={pill + " h-[44px] px-[16px] border"}
                              style={{
                                backgroundColor: accent,
                                color: fg,
                                borderColor: fg,
                                boxShadow: "3px 3px 0 0 " + fg,
                              }}
                              onClick={() => saveEdit(note.id)}
                            >
                              <Check size={16} aria-hidden="true" /> Save changes
                            </Button>
                            <Button
                              className={pill + " h-[44px] px-[16px] border bg-transparent"}
                              style={{ borderColor: fg, color: fg }}
                              onClick={() => {
                                setEditingId(null);
                                setDraftError("");
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-[16px] leading-[1.5] whitespace-pre-wrap">
                          <Highlight text={note.body} term={term} />
                        </p>
                      )}

                      {!isEditing && (
                        <div
                          className="mt-[16px] pt-[12px] border-t"
                          style={{ borderColor: hairline }}
                        >
                          {isConfirming ? (
                            <div>
                              <p className="text-[14px]" role="alert">
                                Delete this note? It is removed from this browser for good.
                              </p>
                              <div className="flex flex-wrap gap-[8px] mt-[12px]">
                                <Button
                                  className={pill + " h-[44px] px-[16px] border"}
                                  style={{
                                    backgroundColor: fg,
                                    color: brand.backgroundColor,
                                    borderColor: fg,
                                  }}
                                  onClick={() => removeNote(note.id)}
                                >
                                  <Trash size={16} aria-hidden="true" /> Delete note
                                </Button>
                                <Button
                                  className={pill + " h-[44px] px-[16px] border bg-transparent"}
                                  style={{ borderColor: fg, color: fg }}
                                  onClick={() => setConfirmId(null)}
                                >
                                  Keep it
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-wrap items-center justify-between gap-[8px]">
                              <span
                                className="inline-flex items-center gap-[8px] text-[14px]"
                                style={{ color: muted, ...num }}
                              >
                                <Clock size={14} aria-hidden="true" /> Edited {rel(note.updatedAt)}
                              </span>
                              <span className="flex items-center gap-[8px]">
                                <Button
                                  className={pill + " h-[44px] px-[12px] border bg-transparent"}
                                  style={{ borderColor: fg, color: fg }}
                                  onClick={() => startEdit(note)}
                                >
                                  <Edit size={14} aria-hidden="true" /> Edit
                                </Button>
                                <Button
                                  className={pill + " h-[44px] px-[12px] border bg-transparent"}
                                  style={{ borderColor: hairline, color: fg }}
                                  onClick={() => {
                                    setEditingId(null);
                                    setConfirmId(note.id);
                                  }}
                                >
                                  <Trash size={14} aria-hidden="true" /> Delete
                                </Button>
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <footer
          className="mt-[24px] rounded-[24px] border p-[16px] md:p-[24px] grid gap-[16px] md:grid-cols-[1fr_auto] md:items-center"
          style={{
            borderColor: fg,
            backgroundColor: "color-mix(in srgb, " + accent + " 16%, transparent)",
          }}
        >
          <p className="text-[16px] leading-[1.5] max-w-[70ch]">
            Everything here lives in this browser's storage, on this device. Notes survive a reload
            or a restart, they do not travel to another device, and clearing site data wipes them.
          </p>
          <Button
            className={pill + " h-[44px] px-[16px] border"}
            style={{ backgroundColor: fg, color: brand.backgroundColor, borderColor: fg }}
            onClick={() => navigate("about")}
          >
            How storage works <ChevronRight size={16} aria-hidden="true" />
          </Button>
        </footer>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed left-1/2 -translate-x-1/2 bottom-[24px] kite-in inline-flex items-center gap-[8px] rounded-full border px-[16px] py-[12px] text-[14px]"
          style={{
            backgroundColor: fg,
            color: brand.backgroundColor,
            borderColor: fg,
            boxShadow: "3px 3px 0 0 " + accent,
          }}
        >
          <CheckCircle size={16} aria-hidden="true" />
          {toast}
        </div>
      )}
    </div>
  );
}
