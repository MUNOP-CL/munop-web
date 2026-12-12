"use client";

import { useState, type SubmitEvent } from "react";
import { CONTACT_EMAIL } from "../lib/site";

type State = "idle" | "sending" | "sent" | "error";

/** MesaLibre pilot interest form. Posts to /api/mesalibre-interest. */
export default function PilotInterestForm() {
  const [state, setState] = useState<State>("idle");
  const [startedAt] = useState(() => Date.now());

  async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/mesalibre-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(form), startedAt }),
      });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="pilot-form-done" role="status">
        <strong>¡GRACIAS!</strong>
        <p>Recibimos tus datos. Te contactaremos antes del inicio del piloto.</p>
      </div>
    );
  }

  return (
    <form className="pilot-form" onSubmit={onSubmit}>
      <label>RESTAURANTE<input name="restaurant" required maxLength={120} autoComplete="organization" /></label>
      <label>NOMBRE DE CONTACTO<input name="name" required maxLength={120} autoComplete="name" /></label>
      <label>TELÉFONO<input name="phone" type="tel" required maxLength={40} autoComplete="tel" placeholder="+56 9 …" /></label>
      <label>EMAIL<input name="email" type="email" required maxLength={160} autoComplete="email" /></label>
      <label className="pilot-form-wide">COMENTARIOS (OPCIONAL)<textarea name="message" rows={3} maxLength={2000} /></label>

      {/* Honeypot: hidden from people, bots fill it in. */}
      <input className="pilot-form-hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <p className="pilot-form-note pilot-form-wide">
        Usaremos estos datos solo para contactarte sobre el piloto de MesaLibre.
      </p>

      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "ENVIANDO…" : "QUIERO SUMAR MI RESTAURANTE"} <i>→</i>
      </button>

      {state === "error" && (
        <p className="pilot-form-error pilot-form-wide" role="alert">
          No pudimos enviar el formulario. Escríbenos a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      )}
    </form>
  );
}
