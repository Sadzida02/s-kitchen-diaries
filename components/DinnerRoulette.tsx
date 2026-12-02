"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { fireConfetti } from "@/lib/confetti";
import { getDictionary } from "@/lib/dictionaries";
import { localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import styles from "./DinnerRoulette.module.css";

type Pick = { slug: string; title: string; image: string; category: "sweet" | "salty" };
type Filter = "any" | "sweet" | "salty";

// A stand mixer drawn like the jars on the spice shelf: soft shading, thin outlines, a glass bowl, a cream
// label and a wooden plank under it. All of it is code (SVG shapes), animated with CSS.
function Mixer() {
  return (
    <svg className={styles.mixer} viewBox="0 24 260 238" aria-hidden="true">
      <defs>
        <linearGradient id="mixer-body" x1="0" x2="1">
          <stop offset="0" stopColor="#d9c6f1" />
          <stop offset="0.55" stopColor="#a888d3" />
          <stop offset="1" stopColor="#bfa3e4" />
        </linearGradient>
        <linearGradient id="mixer-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="mixer-wood" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d49a60" />
          <stop offset="1" stopColor="#a86a36" />
        </linearGradient>
        <clipPath id="mixer-bowl">
          <path d="M 99 154 C 99 208 133 236 170 236 C 207 236 241 208 241 154 Z" />
        </clipPath>
      </defs>

      {/* the wooden plank, like the spice shelf */}
      <rect x="4" y="243" width="252" height="6" rx="2" fill="#e2b57d" />
      <rect x="4" y="248" width="252" height="11" rx="2" fill="#b97d45" />
      <path className={styles.grain} d="M14 252 H90 M120 255 H206 M220 251 H248" />
      <ellipse cx="130" cy="242" rx="112" ry="4" fill="#3d2c1e" opacity="0.16" />

      {/* foot and column */}
      <path className={styles.line} fill="url(#mixer-body)" d="M 30 242 C 28 230 38 224 54 224 L 218 224 C 232 224 240 232 238 242 Z" />
      <path className={styles.line} fill="url(#mixer-body)" d="M 40 226 C 36 160 50 116 74 90 L 112 90 C 102 126 100 184 116 226 Z" />
      <path className={styles.shine} d="M 52 208 C 49 166 57 134 72 110" />

      {/* the label, like on the jars */}
      <rect x="55" y="152" width="40" height="46" rx="3" fill="#fbf6ea" stroke="#e3d6bb" strokeWidth="0.6" />
      <path d="M62 160 H88 M62 190 H88" stroke="#b9a37a" strokeWidth="0.5" />
      <text className={styles.label} x="75" y="173" textAnchor="middle">
        SWEET
      </text>
      <text className={styles.label} x="75" y="183" textAnchor="middle">
        SALTY
      </text>

      {/* inside the glass bowl: batter and whisk */}
      <ellipse cx="170" cy="154" rx="71" ry="12" fill="#eef4f4" opacity="0.8" />
      <g clipPath="url(#mixer-bowl)">
        <path className={styles.batter} d="M 90 190 C 120 180 140 198 170 190 C 200 182 220 198 250 188 L 250 240 L 90 240 Z" />
        <ellipse className={styles.swirl} cx="170" cy="198" rx="52" ry="7" />
      </g>
      <g className={styles.shaft}>
        <line x1="170" y1="110" x2="170" y2="146" />
        <g transform="translate(170 144)">
          <ellipse className={`${styles.loop} ${styles.loopA}`} cx="0" cy="30" rx="19" ry="32" />
          <ellipse className={`${styles.loop} ${styles.loopB}`} cx="0" cy="30" rx="11" ry="32" />
          <ellipse className={`${styles.loop} ${styles.loopC}`} cx="0" cy="30" rx="3.5" ry="32" />
        </g>
      </g>

      {/* the glass of the bowl, over what is inside */}
      <path className={styles.glass} d="M 99 154 C 99 208 133 236 170 236 C 207 236 241 208 241 154 Z" />
      <path fill="url(#mixer-glass)" d="M 99 154 C 99 208 133 236 170 236 C 207 236 241 208 241 154 Z" />
      <ellipse className={styles.rim} cx="170" cy="154" rx="72" ry="12.5" />
      <path d="M 110 168 C 114 194 128 214 146 222" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M 228 170 C 226 186 220 196 214 204" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45" />
      <rect x="146" y="234" width="48" height="8" rx="3" fill="url(#mixer-wood)" />

      {/* the head */}
      <g className={styles.head}>
        <path className={styles.line} fill="url(#mixer-body)" d="M 54 64 C 54 40 82 30 132 30 L 200 30 C 226 30 236 48 236 68 C 236 93 222 104 200 104 L 86 104 C 64 104 54 88 54 64 Z" />
        <path className={styles.shine} d="M 74 46 C 106 37 164 37 206 41" />
        <path d="M 60 88 C 100 94 180 94 232 84" stroke="url(#mixer-wood)" strokeWidth="5" fill="none" />
        <rect className={styles.line} x="150" y="103" width="40" height="11" rx="4" fill="#8a69bd" />
      </g>

      {/* drops that jump out of the bowl while it mixes */}
      <circle className={`${styles.drop} ${styles.dropA}`} cx="128" cy="152" r="3.4" />
      <circle className={`${styles.drop} ${styles.dropB}`} cx="210" cy="152" r="2.8" />
      <circle className={`${styles.drop} ${styles.dropC}`} cx="190" cy="148" r="3" />
    </svg>
  );
}

// "Mix up dinner": press the button on the mixer. It whirs while the names of the recipes flash by beside it,
// slows down and stops on one, with its photo and a button to cook it. People who asked for less motion get
// the answer straight away.
export default function DinnerRoulette({ lang, recipes }: { lang: Locale; recipes: Pick[] }) {
  const t = getDictionary(lang).home.roulette;
  const common = getDictionary(lang).common;
  const [filter, setFilter] = useState<Filter>("any");
  const [spinning, setSpinning] = useState(false);
  const [shown, setShown] = useState<Pick | null>(null);
  const [landed, setLanded] = useState(false);
  const [tick, setTick] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const pool = recipes.filter((recipe) => filter === "any" || recipe.category === filter);

  const spin = () => {
    if (spinning || pool.length === 0) return;
    const final = pool[Math.floor(Math.random() * pool.length)];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLanded(false);
    if (reduced) {
      setShown(final);
      setLanded(true);
      return;
    }

    setSpinning(true);
    const steps = 26;
    let step = 0;
    let previous = "";
    const next = () => {
      step++;
      if (step >= steps) {
        setShown(final);
        setTick((n) => n + 1);
        setSpinning(false);
        setLanded(true);
        fireConfetti(2600);
        return;
      }
      let pickOne = pool[Math.floor(Math.random() * pool.length)];
      if (pool.length > 1) while (pickOne.slug === previous || pickOne.slug === final.slug) pickOne = pool[Math.floor(Math.random() * pool.length)];
      previous = pickOne.slug;
      setShown(pickOne);
      setTick((n) => n + 1);
      // fast at first, slower and slower at the end
      timer.current = setTimeout(next, 55 + step * step * 0.8);
    };
    next();
  };

  const filters: { id: Filter; label: string }[] = [
    { id: "any", label: t.any },
    { id: "sweet", label: common.sweet },
    { id: "salty", label: common.salty },
  ];

  return (
    <div className={`${styles.layout} ${spinning ? styles.running : ""} ${landed ? styles.landed : ""}`}>
      <div className={`section-head ${styles.intro}`}>
        <p className="kicker">{t.kicker}</p>
        <h2>{t.title}</h2>
        <p>{t.text}</p>
      </div>

      <div className={styles.filters} role="radiogroup" aria-label={t.title}>
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={filter === item.id}
            className={filter === item.id ? styles.on : ""}
            disabled={spinning}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.stage}>
        <div className={styles.art}>
        <Mixer />
        {/* the real button, lying on the head of the mixer */}
        <button type="button" className={styles.power} onClick={spin} disabled={spinning || pool.length === 0} aria-label={landed ? t.again : t.spin}>
          {t.button}
        </button>
        </div>
      </div>

      {/* the answer box keeps one size: a place for the photo, and a row for the name with the arrow beside it */}
      <div className={styles.card} aria-live="polite">
        <span className={styles.dish}>
          {landed && shown ? (
            <Image src={shown.image} alt={shown.title} fill sizes="(max-width: 900px) 90vw, 420px" className={styles.image} />
          ) : (
            <span className={styles.waiting}>
              <span className={styles.question} aria-hidden="true">
                ?
              </span>
              {spinning ? t.spinning : t.hint}
            </span>
          )}
        </span>
        <div className={styles.nameRow}>
          <span key={tick} className={`${styles.title} ${spinning ? styles.flip : ""}`}>
            {shown?.title}
          </span>
          {landed && shown && (
            <Link href={localePath(lang, `/recipes/${shown.slug}`)} className={styles.go} data-sound="cook" aria-label={`${t.cook}: ${shown.title}`} title={t.cook}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
