import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";

interface BackgroundSymbolsProps {
  left: LucideIcon;
  right: LucideIcon;
}

const wait = (ms: number, signal: { stop: boolean }) =>
  new Promise<void>((r) => setTimeout(() => r(), signal.stop ? 0 : ms));

/** Animates an icon: scattered pieces assemble, pulse, pause, scatter, repeat. */
function useAssembleLoop(ref: React.RefObject<HTMLDivElement>, startDelay: number) {
  useEffect(() => {
    const box = ref.current;
    const svg = box?.querySelector("svg");
    if (!box || !svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pieces = Array.from(svg.children) as SVGElement[];
    const signal = { stop: false };
    const running: Animation[] = [];
    const rnd = (a: number) => (Math.random() * 2 - 1) * a;
    const scattered = () =>
      pieces.map(() => `translate(${rnd(12)}px, ${rnd(12)}px) rotate(${rnd(120)}deg)`);
    pieces.forEach((p) => {
      p.style.transformBox = "fill-box";
      p.style.transformOrigin = "center";
    });
    let current = scattered();
    pieces.forEach((p, i) => { p.style.transform = current[i]; p.style.opacity = "0"; });

    const move = async (to: "in" | "out") => {
      const next = to === "out" ? scattered() : pieces.map(() => "none");
      const anims = pieces.map((p, i) => {
        const a = p.animate(
          [
            { transform: current[i], opacity: to === "in" ? 0 : 1 },
            { transform: next[i], opacity: to === "in" ? 1 : 0 },
          ],
          { duration: 1600, delay: i * (1400 / Math.max(1, pieces.length)), easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" },
        );
        running.push(a);
        return a.finished;
      });
      await Promise.all(anims).catch(() => {});
      current = next;
    };

    (async () => {
      await wait(startDelay, signal);
      while (!signal.stop) {
        await move("in");
        if (signal.stop) break;
        const pulse = box.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.04)" }, { transform: "scale(0.98)" }, { transform: "scale(1)" }],
          { duration: 1200, easing: "ease-in-out" },
        );
        running.push(pulse);
        await pulse.finished.catch(() => {});
        await wait(3500, signal);
        if (signal.stop) break;
        await move("out");
        await wait(800, signal);
        running.length = 0;
      }
    })();

    return () => {
      signal.stop = true;
      running.forEach((a) => a.cancel());
      pieces.forEach((p) => { p.style.transform = ""; p.style.opacity = ""; });
    };
  }, [ref, startDelay]);
}

/** Dois símbolos grandes e fixos ao fundo, que se montam e desmontam em ciclo. */
export function BackgroundSymbols({ left: Left, right: Right }: BackgroundSymbolsProps) {
  const rightRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  useAssembleLoop(rightRef, 0);
  useAssembleLoop(leftRef, 1800);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      <div className="absolute -right-[12vw] -top-[6vh] rotate-[-14deg] text-foreground opacity-[0.05]">
        <div ref={rightRef}>
          <Right strokeWidth={1} className="h-[60vw] w-[60vw] max-h-[900px] max-w-[900px] overflow-visible" />
        </div>
      </div>
      <div className="absolute -left-[14vw] -bottom-[14vh] rotate-[12deg] text-foreground opacity-[0.06]">
        <div ref={leftRef}>
          <Left strokeWidth={1} className="h-[65vw] w-[65vw] max-h-[980px] max-w-[980px] overflow-visible" />
        </div>
      </div>
    </div>
  );
}
