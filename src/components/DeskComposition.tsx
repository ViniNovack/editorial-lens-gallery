import { useEffect, useRef, useState } from "react";
import { darkDesk, lightDesk } from "@/data/desk-composition";
import workspaceAsset from "@/assets/workspace-setup-v2.jpg.asset.json";
import lightReference from "@/assets/Capa_modo_claro.png";

/** Static, lossless assembly of the reference's independently masked objects. */
export default function DeskComposition({ light }: { light: boolean }) {
  const composition = light ? lightDesk : darkDesk;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    const images = composition.layers.map((layer) => {
      const image = new Image();
      image.src = layer.src;
      return image.decode().then(() => ({ image, layer }));
    });

    Promise.all(images).then((loaded) => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context) return;
      // Assemble at native resolution before scaling the finished scene once.
      // This avoids interpolation seams between neighboring transparent pieces.
      context.clearRect(0, 0, canvas.width, canvas.height);
      loaded.forEach(({ image, layer }) => {
        context.drawImage(image, layer.x, layer.y, layer.width, layer.height);
      });
      setReady(true);
    }).catch(() => {
      // The exact reference remains visible if any fragment fails to load.
    });

    return () => { cancelled = true; };
  }, [composition]);

  return (
    <div
      className="absolute inset-0"
      data-desk-theme={light ? "light" : "dark"}
      data-desk-ready={ready}
      data-desk-layers={composition.layers.length}
    >
      <img
        src={light ? lightReference : workspaceAsset.url}
        alt="Mesa de trabalho com notebook, equipamentos de computação e cadernos de matemática"
        className="desk-composition-image absolute inset-0"
        fetchPriority="high"
      />
      <canvas
        ref={canvasRef}
        width={composition.width}
        height={composition.height}
        aria-hidden="true"
        className={`desk-composition-image absolute inset-0 ${ready ? "visible" : "invisible"}`}
      />
    </div>
  );
}