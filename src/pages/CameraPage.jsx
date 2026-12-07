import { useEffect, useState } from "react";
import { Nav } from "../components/Nav";

const streamUrl = "/api/camera-stream";
const statusUrl = "/api/camera-status";

export function CameraPage() {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  const [monitor, setMonitor] = useState(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function refreshMonitor() {
      try {
        const response = await fetch(statusUrl, {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Métricas indisponíveis");
        const status = await response.json();
        if (active) setMonitor(status.available ? status : null);
      } catch {
        if (active) setMonitor(null);
      }
    }

    refreshMonitor();
    const interval = window.setInterval(refreshMonitor, 1000);
    return () => {
      active = false;
      controller.abort();
      window.clearInterval(interval);
    };
  }, []);

  function reconnect() {
    setFailed(false);
    setAttempt((current) => current + 1);
  }

  return (
    <>
      <Nav />
      <section className="mx-auto max-w-6xl px-6" aria-labelledby="camera-title">
        <h1 id="camera-title" className="mb-4 text-2xl font-bold">Monitoramento geral</h1>
        <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Resumo do monitoramento">
          {[
            ["Animais detectados", monitor?.detections],
            ["Entradas", monitor?.entries],
            ["Saídas", monitor?.exits],
          ].map(([label, value]) => (
            <article key={label} className="rounded-lg border-2 border-zinc-900 bg-white p-4 shadow-[3px_3px_0px_0px_#18181b]">
              <h2 className="text-sm font-semibold text-zinc-600">{label}</h2>
              <p className="mt-1 text-3xl font-black tabular-nums" aria-live="polite">
                {Number.isInteger(value) ? value : "—"}
              </p>
            </article>
          ))}
        </div>
        <h2 className="mb-3 text-lg font-bold">Câmera do curral</h2>
        <div className="grid aspect-video place-items-center overflow-hidden rounded-lg bg-zinc-900">
          {failed ? (
            <p role="status" className="px-6 text-center text-white">
              O sinal da câmera está indisponível. Tente reconectar.
            </p>
          ) : (
            <img
              key={attempt}
              src={streamUrl}
              alt="Quadros anotados pelo sistema de visão computacional"
              className="h-full w-full object-contain"
              onError={() => setFailed(true)}
            />
          )}
        </div>
        <button
          type="button"
          onClick={reconnect}
          className="mt-4 rounded-lg border-2 border-zinc-900 bg-white px-4 py-2 text-sm font-bold hover:bg-zinc-50"
        >
          Reconectar câmera
        </button>
      </section>
    </>
  );
}
