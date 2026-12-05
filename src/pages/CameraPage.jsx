import { useState } from "react";
import { Nav } from "../components/Nav";

const streamUrl = import.meta.env.VITE_CV_STREAM_URL?.trim();

export function CameraPage() {
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);

  function reconnect() {
    setFailed(false);
    setAttempt((current) => current + 1);
  }

  return (
    <>
      <Nav />
      <section className="mx-auto max-w-6xl px-6" aria-labelledby="camera-title">
        <h1 id="camera-title" className="mb-4 text-2xl font-bold">Câmera do curral</h1>
        {streamUrl ? (
          <>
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
          </>
        ) : (
          <p role="status">A transmissão da câmera ainda não foi configurada.</p>
        )}
      </section>
    </>
  );
}
