import type { LucideIcon } from "lucide-react";

interface BackgroundSymbolsProps {
  left: LucideIcon;
  right: LucideIcon;
}

/** Dois símbolos grandes e fixos ao fundo: ficam parados na tela enquanto a página rola. */
export function BackgroundSymbols({ left: Left, right: Right }: BackgroundSymbolsProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      <div className="absolute -right-[12vw] -top-[6vh] rotate-[-14deg] text-foreground opacity-[0.05]">
        <Right strokeWidth={1} className="h-[60vw] w-[60vw] max-h-[900px] max-w-[900px]" />
      </div>
      <div className="absolute -left-[14vw] -bottom-[14vh] rotate-[12deg] text-foreground opacity-[0.06]">
        <Left strokeWidth={1} className="h-[65vw] w-[65vw] max-h-[980px] max-w-[980px]" />
      </div>
    </div>
  );
}
