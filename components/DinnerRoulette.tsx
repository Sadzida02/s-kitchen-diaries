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

// A stand mixer drawn in the colours of the site. While it mixes the whisk spins, the head buzzes, the batter
// swirls and drops jump out of the bowl.
function Mixer() {
  return (
    <svg className={styles.mixer} viewBox="0 0 260 260" aria-hidden="true">
      {/* base and column */}
      <rect className={styles.base} x="26" y="224" width="208" height="22" rx="11" />
      <path className={styles.column} d="M 38 226 C 36 160 50 116 74 88 L 112 88 C 102 124 100 184 118 226 Z" />
      <path className={styles.shine} d="M 62 200 C 60 160 66 132 80 108" />

      {/* the bowl: back rim, batter, whisk, then the front wall */}
      <ellipse className={styles.inside} cx="170" cy="152" rx="72" ry="13" />
      <ellipse className={styles.batter} cx="170" cy="153" rx="62" ry="9" />
      <ellipse className={styles.swirl} cx="170" cy="153" rx="46" ry="6" />
      <g className={styles.shaft}>
        <line x1="170" y1="108" x2="170" y2="136" />
        <g transform="translate(170 132)">
          <ellipse className={`${styles.loop} ${styles.loopA}`} cx="0" cy="22" rx="17" ry="27" />
          <ellipse className={`${styles.loop} ${styles.loopB}`} cx="0" cy="22" rx="9" ry="27" />
          <ellipse className={`${styles.loop} ${styles.loopC}`} cx="0" cy="22" rx="3" ry="27" />
        </g>
      </g>
      <path className={styles.bowl} d="M 98 152 A 72 13 0 0 0 242 152 C 242 208 208 238 170 238 C 132 238 98 208 98 152 Z" />
      <path className={styles.rimLight} d="M 112 176 C 118 204 140 222 160 226" />

      {/* the head */}
      <g className={styles.head}>
        <path className={styles.headShape} d="M 54 62 C 54 40 80 32 130 32 L 198 32 C 224 32 232 48 232 68 C 232 92 220 102 198 102 L 84 102 C 62 102 54 86 54 62 Z" />
        <path className={styles.shine} d="M 80 48 C 110 42 160 42 200 46" />
        <rect className={styles.nozzle} x="150" y="100" width="40" height="12" rx="5" />
        <circle className={styles.knob} cx="78" cy="72" r="8" />
        <circle className={styles.knobDot} cx="78" cy="72" r="2.5" />
      </g>

      {/* drops that jump out of the bowl while it mixes */}
      <circle className={`${styles.drop} ${styles.dropA}`} cx="136" cy="146" r="4" />
      <circle className={`${styles.drop} ${styles.dropB}`} cx="196" cy="148" r="3.2" />
      <circle className={`${styles.drop} ${styles.dropC}`} cx="170" cy="144" r="3.6" />
    </svg>
  );
}

// "Mix up dinner": the stand mixer whirs while the titles of the recipes flash by, slow down, and stop on one.
// The dish pops out of the bowl with confetti and a button to cook it. People who asked for less motion get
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
    <div className={styles.wrap}>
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

      <div className={`${styles.machine} ${spinning ? styles.running : ""} ${landed ? styles.landed : ""}`}>
        <div className={styles.stage}>
          <Mixer />
          {landed && shown && (
            <span className={styles.dish}>
              <Image src={shown.image} alt={shown.title} fill sizes="130px" className={styles.image} />
            </span>
          )}
        </div>

        <div className={styles.side}>
          <div className={styles.window} aria-live="polite">
            <span key={tick} className={`${styles.title} ${spinning ? styles.flip : ""}`}>
              {shown ? shown.title : "?"}
            </span>
          </div>
          {landed && shown && (
            <Link href={localePath(lang, `/recipes/${shown.slug}`)} className={styles.cook} data-sound="cook">
              {t.cook}
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          )}
          <button type="button" className={styles.spin} onClick={spin} disabled={spinning || pool.length === 0}>
            {spinning ? t.spinning : landed ? t.again : t.spin}
          </button>
        </div>
      </div>
    </div>
  );
}
