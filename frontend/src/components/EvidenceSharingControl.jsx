import React, { useState } from "react";
import { apiFetch } from "../config/api_interaccion_backend.js";
import useEvidenceSharing, { evidenceSharingUrl } from "../hooks/useEvidenceSharing.js";

export default function EvidenceSharingControl({ currentUser, compact = false }) {
  const policy = useEvidenceSharing(currentUser.id);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const change = async () => {
    if (!policy.ready || saving) return;
    setSaving(true); setError(""); setMessage("");
    try {
      const response = await apiFetch(evidenceSharingUrl, {
        method: "PUT", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ compartirEvidencias: !policy.allowed }),
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (typeof data.compartirEvidencias !== "boolean") throw new Error();
      window.dispatchEvent(new Event("timeflow-evidence-policy-changed"));
      setMessage(data.compartirEvidencias ? "Los trabajadores pueden consultar las evidencias del equipo." : "Cada trabajador puede consultar solo las evidencias de sus propias tareas.");
    } catch { setError("No se guardó el cambio. Comprueba la conexión e inténtalo de nuevo."); }
    finally { setSaving(false); }
  };
  if (currentUser.rol !== "admin") return null;
  return <section aria-label="Visibilidad de evidencias" className="min-w-0 shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-3">
    <div className={`flex items-center justify-between gap-4 ${compact ? "" : "flex-wrap"}`}>
      <div className="min-w-0"><h3 id="evidence-sharing-label" className="text-sm font-semibold text-slate-900">Compartir evidencias entre trabajadores</h3>
        <p id="evidence-sharing-help" className="mt-1 text-xs text-slate-600">Permite ver y descargar archivos de otras tareas desde el mapa. El administrador conserva siempre el acceso.</p></div>
      <button type="button" role="switch" aria-checked={policy.allowed} aria-labelledby="evidence-sharing-label" aria-describedby="evidence-sharing-help"
        disabled={!policy.ready || saving} onClick={change}
        className={`inline-flex shrink-0 items-center gap-3 rounded-full border px-3 py-2 text-xs font-semibold disabled:opacity-50 ${policy.allowed ? "bg-indigo-50 border-indigo-300 text-indigo-800" : "bg-slate-50 border-slate-300 text-slate-700"}`}>
        <span aria-hidden="true" className={`flex h-5 w-9 items-center rounded-full p-0.5 ${policy.allowed ? "bg-indigo-600 justify-end" : "bg-slate-400 justify-start"}`}><span className="h-4 w-4 rounded-full bg-white"/></span>
        {saving ? "Guardando..." : !policy.ready ? "Consultando..." : policy.allowed ? "Activado" : "Desactivado"}
      </button>
    </div>
    {message && <p role="status" className="mt-2 text-xs text-emerald-700">{message}</p>}
    {(error || policy.error) && <p role="alert" className="mt-2 text-xs text-rose-700">{error || policy.error}</p>}
  </section>;
}
