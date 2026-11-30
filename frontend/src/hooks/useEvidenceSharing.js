import { useEffect, useState } from "react";
import { API_URL, apiFetch } from "../config/api_interaccion_backend.js";

export const evidenceSharingUrl = `${API_URL}/api/configuracion/evidencias`;

// El servidor vuelve a comprobar el permiso al listar y al abrir cada archivo.
export default function useEvidenceSharing(userId) {
  const [state, setState] = useState({ allowed: false, ready: false, error: "" });
  useEffect(() => {
    let active = true, inFlight = false;
    const controller = new AbortController();
    setState({ allowed: false, ready: false, error: "" });
    const refresh = async () => {
      if (inFlight) return;
      inFlight = true;
      try {
        const response = await apiFetch(evidenceSharingUrl, { signal: controller.signal });
        if (!response.ok) throw new Error();
        const data = await response.json();
        if (typeof data.compartirEvidencias !== "boolean") throw new Error();
        if (active) setState({ allowed: data.compartirEvidencias, ready: true, error: "" });
      } catch {
        if (active) setState({ allowed: false, ready: false, error: "No se pudo consultar la visibilidad de las evidencias." });
      } finally { inFlight = false; }
    };
    refresh();
    const timer = window.setInterval(refresh, 5000);
    window.addEventListener("focus", refresh);
    window.addEventListener("timeflow-evidence-policy-changed", refresh);
    return () => {
      active = false; controller.abort(); window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("timeflow-evidence-policy-changed", refresh);
    };
  }, [userId]);
  return state;
}
