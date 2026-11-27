"use client";

import { useState, type SubmitEvent } from "react";

export default function QuoteForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setMessage("");

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      setMessage(result.message);
      if (response.ok) form.reset();
    } catch {
      setMessage("No fue posible conectar con el servidor. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit} aria-busy={pending}>
      <p>Completa tus datos para registrar una solicitud de cotización. No se envían notificaciones por correo todavía.</p>
      <label htmlFor="name">Nombre</label>
      <input id="name" name="name" autoComplete="name" required maxLength={100} />

      <label htmlFor="email">Correo electrónico</label>
      <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} />

      <label htmlFor="location">Ubicación de la finca</label>
      <input id="location" name="location" required maxLength={200} />

      <label htmlFor="crop">Cultivo</label>
      <input id="crop" name="crop" required maxLength={100} />

      <label htmlFor="hectares">Área aproximada (hectáreas)</label>
      <input id="hectares" name="hectares" type="number" min="0.01" max="1000000" step="0.01" required />

      <button className="button" type="submit" disabled={pending}>
        {pending ? "Enviando…" : "Solicitar cotización"}
      </button>
      <p role="status" aria-live="polite">{message}</p>
    </form>
  );
}
