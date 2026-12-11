// @ts-nocheck -- generated from the approved design under its JS runtime contract; not hand-written TypeScript.
/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";

import * as UI from "@/lib/ui";
import { Icons } from "@/lib/icons";
import { brand } from "@/lib/brand";
import { useNavigate } from "@/lib/navigate";

const { Button, Empty } = UI;

const {
  Plus,
  Search,
  Check,
  ChevronDown,
  Users,
  FileText,
  Clock,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  CheckCircle,
} = Icons;

const PRODUCT = "notes react flask";
const INK = "rgb(20, 18, 23)";
const MUTED = "rgba(20, 18, 23, 0.68)";
const HAIR = "rgba(20, 18, 23, 0.14)";
const SHADOW = "3px 3px 0px 0px rgb(20, 18, 23)";
const SHADOW_LG = "4px 5px 0px 0px rgb(20, 18, 23)";
const EASE = "cubic-bezier(0.2, 0.9, 0.2, 1.04)";

const LEDGER = [
  { label: "Where", value: "IndexedDB, this browser" },
  { label: "Database", value: "notes-react-flask" },
  { label: "Notes stored", value: "47" },
  { label: "Space used", value: "128 KB" },
  { label: "Last write", value: "11 Dec 2026, 09:42" },
  { label: "Sent to the server", value: "0 bytes" },
];

const FACTS = [
  {
    id: "device",
    icon: "file",
    title: "Kept in this browser",
    body: "Every note is written straight into the browser's own database. It stays on this computer, in this browser profile, under your own user account.",
  },
  {
    id: "nosync",
    icon: "users",
    title: "No account, no sync",
    body: "There is nothing to sign in to, so there is nothing to sync. Open the app on your phone and you get a fresh, empty list, not these notes.",
  },
  {
    id: "free",
    icon: "check",
    title: "Free, with nothing to buy",
    body: "Writing, editing, searching and deleting are all free. No plan, no trial counter, no card details, no upgrade screen anywhere in the app.",
  },
];

const FAQ = [
  {
    id: "cost",
    q: "Will I ever be asked to pay?",
    a:
      "No. There is no billing in " +
      PRODUCT +
      " at all: no paid tier, no card form, no limit that unlocks for money. If a page ever asks you for payment details, it is not this app.",
  },
  {
    id: "phone",
    q: "Can I read these notes on my phone?",
    a: "Not these ones. Notes stay in the browser that wrote them, so the list on this computer will not appear on a phone, a second browser or another profile. Cross-device sync and cloud backup are not part of the app.",
  },
  {
    id: "clear",
    q: "What happens if I clear my browsing data?",
    a: "The notes go with it. Clearing site data, cookies or 'everything' removes the notes database, and there is no server copy to restore from. Paste anything you cannot lose into a file you keep yourself.",
  },
  {
    id: "server",
    q: "Does any note text reach a server?",
    a: "No. The server hands your browser the page and answers a health check, nothing more. Note text is saved locally and is never put in a request.",
  },
  {
    id: "private",
    q: "What about a private window?",
    a: "Notes written in a private or incognito window are thrown away when you close that window. Use an ordinary window if you want them tomorrow.",
  },
];

const STATES = [
  { key: "ready", label: "In storage" },
  { key: "empty", label: "First use" },
  { key: "loading", label: "Checking" },
  { key: "stale", label: "Last read" },
  { key: "error", label: "Cannot read" },
  { key: "blocked", label: "Blocked" },
];

function Panel({ children, className = "", style }) {
  return (
    <div
      className={"border " + className}
      style={{
        backgroundColor: brand.primaryColor,
        borderColor: INK,
        borderRadius: "16px",
        boxShadow: SHADOW,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export default function Screen() {
  const navigate = useNavigate();
  const [state, setState] = React.useState("ready");
  const [openId, setOpenId] = React.useState("clear");
  const [checkedAt, setCheckedAt] = React.useState("09:42");

  React.useEffect(() => {
    if (state !== "loading") return undefined;
    const t = setTimeout(() => {
      setCheckedAt("just now");
      setState("ready");
    }, 900);
    return () => clearTimeout(t);
  }, [state]);

  const pill = {
    ready: { word: "Saved here", icon: "check" },
    empty: { word: "Empty", icon: "clock" },
    loading: { word: "Checking", icon: "clock" },
    stale: { word: "Last read 09:42", icon: "clock" },
    error: { word: "Could not read", icon: "alert" },
    blocked: { word: "Saving blocked", icon: "alert" },
  }[state];

  const Pill = (
    <span
      className="inline-flex shrink-0 items-center gap-[8px] rounded-full border px-[12px] py-[8px] text-[14px]"
      style={{ borderColor: INK, backgroundColor: brand.backgroundColor }}
    >
      {pill.icon === "check" ? (
        <CheckCircle size={16} aria-hidden="true" />
      ) : pill.icon === "alert" ? (
        <AlertCircle size={16} aria-hidden="true" />
      ) : (
        <Clock size={16} aria-hidden="true" />
      )}
      {pill.word}
    </span>
  );

  return (
    <div
      className="mx-auto w-full max-w-[1400px] px-[16px] py-[24px] lg:px-[24px]"
      style={{ backgroundColor: brand.backgroundColor, color: INK, fontFamily: brand.fontBody }}
    >
      <style>{`
        @keyframes kiteIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        @keyframes kitePulse { 0%, 100% { opacity: 0.35; } 50% { opacity: 0.7; } }
        .kite-in { animation: kiteIn 300ms ${EASE} both; }
        .kite-quick { animation: kiteIn 180ms ${EASE} both; }
        .kite-skel { animation: kitePulse 900ms ${EASE} infinite; }
        .kite-press { transition: transform 180ms ${EASE}, box-shadow 180ms ${EASE}, background-color 180ms ${EASE}; }
        .kite-press:hover { transform: translate(-1px, -1px); }
        .kite-press:active { transform: translate(2px, 2px); box-shadow: 0 0 0 0 ${INK} !important; }
        .kite-focus:focus-visible { outline: 3px solid ${brand.accentColor}; outline-offset: 3px; }
        .kite-rot { transition: transform 180ms ${EASE}; }
        @media (prefers-reduced-motion: reduce) {
          .kite-in, .kite-quick, .kite-skel, .kite-press, .kite-rot { animation: none !important; transition: none !important; }
        }
      `}</style>

      <section className="grid gap-[24px] lg:grid-cols-12 lg:gap-[24px]">
        <div className="lg:col-span-7">
          <h1
            className="text-[24px] leading-[1.1] lg:text-[80px] lg:leading-[0.95]"
            style={{ fontFamily: brand.fontHeading }}
          >
            Your notes stay in this browser.
          </h1>
          <p className="mt-[16px] max-w-[62ch] text-[18px] leading-[1.5]" style={{ color: MUTED }}>
            {PRODUCT} saves what you type into this device's own storage. There is no account, no
            copy on a server and no bill. Here is exactly what that buys you, and what it costs you.
          </p>
          <div className="mt-[16px] flex flex-wrap gap-[8px]">
            {["No account", "No sync", "No cost"].map((c) => (
              <span
                key={c}
                className="rounded-full border px-[12px] py-[8px] text-[14px]"
                style={{ borderColor: INK, backgroundColor: brand.primaryColor }}
              >
                {c}
              </span>
            ))}
          </div>
          <div className="mt-[24px] flex flex-wrap gap-[12px]">
            <Button
              className="kite-press kite-focus rounded-full border px-[24px] py-[12px] text-[16px]"
              style={{
                backgroundColor: brand.accentColor,
                color: INK,
                borderColor: INK,
                boxShadow: SHADOW,
                fontFamily: brand.fontBody,
              }}
              onClick={() => navigate("notes")}
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to my notes
            </Button>
            <Button
              className="kite-press kite-focus rounded-full border px-[24px] py-[12px] text-[16px]"
              style={{
                backgroundColor: brand.primaryColor,
                color: INK,
                borderColor: INK,
                boxShadow: SHADOW,
                fontFamily: brand.fontBody,
              }}
              onClick={() => setState("loading")}
            >
              <Search size={16} aria-hidden="true" /> Check storage now
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Panel
            className="kite-in p-[16px] lg:p-[24px]"
            style={{ borderRadius: "24px", boxShadow: SHADOW_LG }}
          >
            <div className="flex flex-wrap items-start justify-between gap-[12px]">
              <h2 className="text-[20px]" style={{ fontFamily: brand.fontHeading }}>
                Storage on this device
              </h2>
              {Pill}
            </div>

            {state === "loading" ? (
              <div className="mt-[16px] space-y-[12px]" aria-busy="true" aria-live="polite">
                <p className="text-[14px]" style={{ color: MUTED }}>
                  Reading the notes database.
                </p>
                {LEDGER.map((row) => (
                  <div
                    key={row.label}
                    className="kite-skel h-[20px] rounded-[3px]"
                    style={{ backgroundColor: HAIR }}
                  />
                ))}
              </div>
            ) : state === "empty" ? (
              <div className="mt-[16px]">
                <Empty
                  title="Nothing in storage yet"
                  description="The notes database for this browser is empty. The first note you write lands here and stays here."
                  action={
                    <Button
                      className="kite-press kite-focus rounded-full border px-[20px] py-[12px] text-[16px]"
                      style={{
                        backgroundColor: brand.accentColor,
                        color: INK,
                        borderColor: INK,
                        boxShadow: SHADOW,
                      }}
                      onClick={() => navigate("notes")}
                    >
                      <Plus size={16} aria-hidden="true" /> Write the first note
                    </Button>
                  }
                />
              </div>
            ) : state === "error" ? (
              <div className="mt-[16px] kite-quick">
                <p className="text-[16px] leading-[1.5]">
                  The browser would not report its storage figures. The notes themselves are
                  untouched: this panel is the only thing that came back blank.
                </p>
                <Button
                  className="kite-press kite-focus mt-[16px] rounded-full border px-[20px] py-[12px] text-[16px]"
                  style={{
                    backgroundColor: brand.primaryColor,
                    color: INK,
                    borderColor: INK,
                    boxShadow: SHADOW,
                  }}
                  onClick={() => setState("loading")}
                >
                  Read storage again
                </Button>
              </div>
            ) : state === "blocked" ? (
              <div className="mt-[16px] kite-quick">
                <p className="text-[16px] leading-[1.5]">
                  This browser is blocking site data for {PRODUCT}, so nothing can be saved.
                  Anything you type now disappears when the tab closes.
                </p>
                <p className="mt-[12px] text-[14px] leading-[1.5]" style={{ color: MUTED }}>
                  Only you can change this, in your own browser settings: allow site data for this
                  address, or leave private browsing. Then read the storage again.
                </p>
                <Button
                  className="kite-press kite-focus mt-[16px] rounded-full border px-[20px] py-[12px] text-[16px]"
                  style={{
                    backgroundColor: brand.primaryColor,
                    color: INK,
                    borderColor: INK,
                    boxShadow: SHADOW,
                  }}
                  onClick={() => setState("loading")}
                >
                  Read storage again
                </Button>
              </div>
            ) : (
              <div className="kite-quick">
                {state === "stale" ? (
                  <p
                    className="mt-[12px] flex items-start gap-[8px] rounded-[16px] border px-[12px] py-[8px] text-[14px] leading-[1.5]"
                    style={{ borderColor: HAIR, backgroundColor: brand.backgroundColor }}
                  >
                    <Clock size={16} className="mt-[3px] shrink-0" aria-hidden="true" />
                    Figures below were read at 09:42 today. Run the check for current numbers.
                  </p>
                ) : null}
                <dl className="mt-[16px] space-y-[12px] text-[16px]">
                  {LEDGER.map((row) => (
                    <div key={row.label} className="flex items-baseline gap-[8px]">
                      <dt className="shrink-0" style={{ color: MUTED }}>
                        {row.label}
                      </dt>
                      <span
                        aria-hidden="true"
                        className="min-w-[12px] flex-1 translate-y-[-4px] border-b border-dotted"
                        style={{ borderColor: "rgba(20, 18, 23, 0.3)" }}
                      />
                      <dd
                        className="shrink-0 text-right"
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-[16px] text-[14px]" style={{ color: MUTED }}>
                  Read {state === "stale" ? "at 09:42" : checkedAt} from this browser. Nothing here
                  was fetched from a server.
                </p>
              </div>
            )}
          </Panel>
        </div>
      </section>

      <section className="mt-[24px]">
        <h2 className="text-[24px]" style={{ fontFamily: brand.fontHeading }}>
          What local only means
        </h2>
        <ul className="mt-[16px] grid gap-[16px] md:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.id}>
              <Panel className="h-full p-[16px] lg:p-[24px]">
                {f.icon === "file" ? (
                  <FileText size={24} aria-hidden="true" />
                ) : f.icon === "users" ? (
                  <Users size={24} aria-hidden="true" />
                ) : (
                  <CheckCircle size={24} aria-hidden="true" />
                )}
                <h3 className="mt-[12px] text-[20px]" style={{ fontFamily: brand.fontHeading }}>
                  {f.title}
                </h3>
                <p className="mt-[8px] text-[16px] leading-[1.5]" style={{ color: MUTED }}>
                  {f.body}
                </p>
              </Panel>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-[24px]">
        <Panel
          className="p-[16px] lg:p-[24px]"
          style={{
            backgroundColor: "rgba(255, 106, 19, 0.14)",
            borderRadius: "24px",
            boxShadow: SHADOW_LG,
          }}
        >
          <div className="flex items-start gap-[12px]">
            <AlertCircle size={24} className="mt-[3px] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-[24px]" style={{ fontFamily: brand.fontHeading }}>
                Clearing browser data erases your notes
              </h2>
              <p className="mt-[8px] max-w-[70ch] text-[18px] leading-[1.5]">
                Site data, cookies and history tools all reach the same database. When it goes, the
                notes go with it, and there is no copy anywhere else to put back. The same is true
                if you use a different browser, a different profile or a new computer.
              </p>
            </div>
          </div>
        </Panel>
      </section>

      <section className="mt-[24px] grid gap-[24px] lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-[24px]" style={{ fontFamily: brand.fontHeading }}>
            Questions worth answering
          </h2>
          <p className="mt-[8px] text-[16px] leading-[1.5]" style={{ color: MUTED }}>
            Five things people ask before they trust an app with a note.
          </p>
        </div>
        <div className="lg:col-span-8">
          <Panel className="px-[16px] lg:px-[24px]">
            <ul>
              {FAQ.map((item, i) => {
                const open = openId === item.id;
                return (
                  <li
                    key={item.id}
                    style={i === 0 ? undefined : { borderTop: "1px solid " + HAIR }}
                  >
                    <h3>
                      <button
                        type="button"
                        className="kite-focus flex w-full items-center justify-between gap-[12px] py-[16px] text-left text-[18px]"
                        aria-expanded={open}
                        aria-controls={"faq-" + item.id}
                        id={"faq-btn-" + item.id}
                        onClick={() => setOpenId(open ? null : item.id)}
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          size={20}
                          className="kite-rot shrink-0"
                          aria-hidden="true"
                          style={{ transform: open ? "rotate(180deg)" : "none" }}
                        />
                      </button>
                    </h3>
                    {open ? (
                      <div
                        id={"faq-" + item.id}
                        role="region"
                        aria-labelledby={"faq-btn-" + item.id}
                        className="kite-quick pb-[16px]"
                      >
                        <p
                          className="max-w-[70ch] text-[16px] leading-[1.5]"
                          style={{ color: MUTED }}
                        >
                          {item.a}
                        </p>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </section>

      <section className="mt-[24px]">
        <Panel
          className="flex flex-wrap items-center justify-between gap-[16px] p-[16px] lg:p-[24px]"
          style={{ borderRadius: "24px" }}
        >
          <div>
            <h2 className="text-[20px]" style={{ fontFamily: brand.fontHeading }}>
              That is the whole arrangement
            </h2>
            <p className="mt-[8px] text-[16px]" style={{ color: MUTED }}>
              Free to use, private to this browser, yours to look after.
            </p>
          </div>
          <Button
            className="kite-press kite-focus rounded-full border px-[24px] py-[12px] text-[16px]"
            style={{
              backgroundColor: brand.accentColor,
              color: INK,
              borderColor: INK,
              boxShadow: SHADOW,
            }}
            onClick={() => navigate("notes")}
          >
            Back to my notes <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </Panel>
      </section>

      <div className="mt-[24px]">
        <div style={{ borderTop: "1px solid " + HAIR }} />
        <p className="mt-[16px] text-[14px]" style={{ color: MUTED }} id="state-preview-label">
          Preview the storage panel
        </p>
        <div
          className="mt-[8px] flex flex-wrap gap-[8px]"
          role="group"
          aria-labelledby="state-preview-label"
        >
          {STATES.map((s) => {
            const on = state === s.key;
            return (
              <button
                key={s.key}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setState(s.key);
                  if (s.key === "ready") setCheckedAt("just now");
                }}
                className="kite-press kite-focus rounded-full border px-[16px] py-[8px] text-[14px]"
                style={{
                  borderColor: INK,
                  backgroundColor: on ? INK : brand.primaryColor,
                  color: on ? brand.primaryColor : INK,
                  boxShadow: on ? "none" : SHADOW,
                }}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
