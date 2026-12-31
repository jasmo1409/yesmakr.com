'use client';

import { useEffect, useState } from 'react';
import { buildShareUrl, getFont, TEMPLATES } from '@/lib/templates';
import { track } from '@/lib/track';

const TEMPLATE = TEMPLATES.valentines;

const QUESTIONS: Array<{ label: string; ask: (name: string) => string }> = [
  { label: 'Be my Valentine', ask: (n) => `Will you be my Valentine${n}? 💌` },
  { label: "Valentine's dinner", ask: (n) => `Will you have dinner with me on Valentine's Day${n}? 🌹` },
  { label: 'Be my Galentine', ask: (n) => `Will you be my Galentine${n}? 🥂` },
  { label: 'Be mine again', ask: (n) => `Will you be my Valentine again this year${n}? ❤️` },
];

// Places the No button jumps to, as percentages of the free space. None overlap the Yes button.
const SPOTS = [[84, 4], [6, 96], [92, 92], [4, 6], [30, 2], [70, 98]];

export default function ValentineMaker() {
  const [name, setName] = useState('');
  const [question, setQuestion] = useState(0);
  const [paletteId, setPaletteId] = useState(TEMPLATE.defaultPalette);
  const [dodges, setDodges] = useState(0);
  const [saidYes, setSaidYes] = useState(false);
  const [copied, setCopied] = useState(false);

  const palette = TEMPLATE.palettes.find((p) => p.id === paletteId) ?? TEMPLATE.palettes[0];
  const font = getFont(palette.font);
  const trimmed = name.trim();
  const text = QUESTIONS[question].ask(trimmed ? `, ${trimmed}` : '');
  const path = buildShareUrl({ template: 'valentines', question: text, palette: palette.id, font: palette.font });
  const spot = dodges ? SPOTS[(dodges - 1) % SPOTS.length] : null;

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${font.url}&display=swap`;
    document.head.appendChild(link);
    return () => link.remove();
  }, [font.url]);

  const change = (update: () => void) => {
    update();
    setDodges(0);
    setSaidYes(false);
    setCopied(false);
  };

  const copy = async () => {
    const url = `${window.location.origin}${path}&via=valentines`;
    track('link_copy', { template: 'valentines' });
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      window.prompt('Copy your link:', url);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 pt-6 pb-16 grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16 items-start">
      <div>
        <h1 className="font-display font-extrabold tracking-tight text-4xl sm:text-6xl leading-[1.05]">
          Will you be my Valentine?
        </h1>
        <p className="mt-4 text-xl leading-relaxed max-w-[34ch] text-[#6B2532]">
          Send a page where the No button runs away. Add their name, copy the link, and wait for the yes.
        </p>

        <div className="mt-8 space-y-6 max-w-lg">
          <div>
            <label htmlFor="valentine-name" className="block font-bold">Their name <span className="font-normal text-[#6B2532]">(optional)</span></label>
            <input
              id="valentine-name"
              value={name}
              maxLength={30}
              autoComplete="off"
              onChange={(e) => change(() => setName(e.target.value))}
              className="mt-2 w-full rounded-xl border-2 border-[#B80F2E] bg-white px-4 py-3 text-lg outline-none focus:ring-4 focus:ring-[#B80F2E]/25"
            />
          </div>

          <fieldset>
            <legend className="font-bold">What are you asking?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {QUESTIONS.map((q, i) => (
                <button
                  key={q.label}
                  type="button"
                  aria-pressed={i === question}
                  onClick={() => change(() => setQuestion(i))}
                  className={`rounded-full border-2 border-[#B80F2E] px-4 py-2 font-semibold ${i === question ? 'bg-[#B80F2E] text-white' : 'bg-white text-[#8A0B22]'}`}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="font-bold">Look</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {TEMPLATE.palettes.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={p.id === palette.id}
                  onClick={() => change(() => setPaletteId(p.id))}
                  className={`flex items-center gap-2 rounded-full border-2 bg-white py-1.5 pl-1.5 pr-4 font-semibold ${p.id === palette.id ? 'border-[#B80F2E]' : 'border-[#4A0713]/20'}`}
                >
                  <span aria-hidden className="h-7 w-7 rounded-full border border-black/10" style={{ background: `linear-gradient(135deg, ${p.bg} 50%, ${p.primary} 50%)` }} />
                  {p.name}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={copy} className="rounded-xl bg-[#B80F2E] px-8 py-4 text-lg font-bold text-white hover:bg-[#980B25]">
              {copied ? 'Link copied. Now send it' : 'Copy my link'}
            </button>
            <a href={path} target="_blank" rel="noopener" className="font-semibold underline underline-offset-4">Open the full page</a>
          </div>
        </div>
      </div>

      <div
        className="relative h-[460px] overflow-hidden rounded-3xl p-6 text-center shadow-[0_24px_60px_-20px_rgba(74,7,19,0.45)]"
        style={{ background: `linear-gradient(135deg, ${palette.bgGradientFrom}, ${palette.bgGradientTo})`, color: palette.text, fontFamily: font.family }}
        aria-label="Preview of your page"
        role="group"
      >
        {saidYes ? (
          <div className="flex h-full flex-col items-center justify-center">
            <div className="text-7xl">💌</div>
            <p className="mt-4 text-4xl font-bold">It&apos;s a date!</p>
            <button type="button" onClick={() => change(() => {})} className="mt-6 underline underline-offset-4">Try again</button>
          </div>
        ) : (
          <>
            <div className="text-6xl pt-1">💌</div>
            <p className="mt-3 flex h-[130px] items-center justify-center break-words text-[1.7rem] font-bold leading-tight [overflow-wrap:anywhere]">{text}</p>
            <div className="relative mt-3 h-[200px]">
              <button
                type="button"
                onClick={() => setSaidYes(true)}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-2xl px-9 py-3.5 text-xl font-bold shadow-lg"
                style={{ backgroundColor: palette.primary, color: palette.primaryForeground }}
              >
                Yes! 💌
              </button>
              <button
                type="button"
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setDodges((d) => d + 1); }}
                onClick={() => setDodges((d) => d + 1)}
                className="absolute whitespace-nowrap rounded-2xl px-6 py-2.5 text-lg font-bold shadow-md transition-[left,top] duration-200 motion-reduce:transition-none"
                style={{
                  backgroundColor: palette.secondary,
                  color: palette.secondaryForeground,
                  left: `${spot ? spot[0] : 50}%`,
                  top: `${spot ? spot[1] : 100}%`,
                  transform: `translate(-${spot ? spot[0] : 50}%, -${spot ? spot[1] : 100}%)`,
                }}
              >
                No
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
