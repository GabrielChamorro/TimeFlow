import { useEffect, useRef, useState } from "react";
import { ENDPOINTS, apiFetch } from "../config/api_interaccion_backend.js";
import { getSessionEpoch } from "../config/session.js";

export default function HistoryView({ onOpenTask, refresh = 0 }) {
  const [draft, setDraft] = useState({ query: "", desde: "", hasta: "" });
  const [filters, setFilters] = useState(draft);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [data, setData] = useState({ content: [], totalElements: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [opening, setOpening] = useState(null);
  const detailRequest = useRef(null);
  useEffect(() => () => { detailRequest.current?.abort(); detailRequest.current = null; }, []);
  useEffect(() => {
    let cancelled = false, busy = false, failed = false, controller;
    const epoch = getSessionEpoch();
    const update = async () => {
      if (cancelled || busy) return;
      busy = true; controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 10000);
      try {
        const params = new URLSearchParams({ ...filters, page: String(page), size: String(size) });
        const response = await apiFetch(`${ENDPOINTS.TAREAS}/historial?${params}`, {signal:controller.signal});
        failed = response.status >= 500;
        const result = await response.json();
        if (!response.ok) { failed = response.status >= 500; throw new Error(result.message || "No se pudo consultar el historial."); }
        if (!Array.isArray(result.content)) { failed = true; throw new Error("Respuesta de historial inválida."); }
        failed = false;
        if (!cancelled && epoch === getSessionEpoch()) { setData(result); setError(""); }
      } catch (err) {
        if (err.name === "TypeError" || err.name === "AbortError" || err.name === "SyntaxError") failed = true;
        if (!cancelled && epoch === getSessionEpoch()) setError(err.message);
      } finally { window.clearTimeout(timeout); busy = false; if (!cancelled) setLoading(false); }
    };
    update();
    // El marcador de finalizadas dispara actualizaciones; solo sondear para recuperar un fallo de red/servidor.
    const retry = window.setInterval(() => { if (failed) update(); }, 5000);
    const visible = () => { if (!document.hidden) update(); };
    document.addEventListener("visibilitychange", visible);
    return () => { cancelled = true; controller?.abort(); window.clearInterval(retry); document.removeEventListener("visibilitychange", visible); };
  }, [filters, page, size, refresh]);
  const search = event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const submitted = Object.fromEntries(["query", "desde", "hasta"].map(key => [key, String(form.get(key) || "")]));
    if (submitted.desde && submitted.hasta && submitted.desde > submitted.hasta) { setError("La fecha Desde no puede ser posterior a Hasta."); return; }
    setLoading(true); setError(""); setPage(0); setDraft(submitted); setFilters(submitted);
  };
  const open = async id => {
    if (detailRequest.current) return;
    const controller = new AbortController();
    detailRequest.current = controller;
    const epoch = getSessionEpoch();
    setOpening(id); setError("");
    try {
      const response = await apiFetch(`${ENDPOINTS.TAREAS}/${id}`, { signal: controller.signal });
      if (!response.ok) throw new Error("No se pudo abrir el detalle de esta tarea.");
      const task = await response.json();
      if (!controller.signal.aborted && epoch === getSessionEpoch()) onOpenTask(task);
    } catch (err) { if (!controller.signal.aborted && epoch === getSessionEpoch()) setError(err.message); }
    finally { if (detailRequest.current === controller) { detailRequest.current = null; setOpening(null); } }
  };
  const fieldClass = "mt-2 block h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-normal text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100";
  return <section aria-label="Historial de tareas finalizadas" className="space-y-5 font-sans">
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <span className="inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-600">Registro del equipo</span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">Historial de tareas finalizadas</h2>
        <p className="mt-1.5 text-sm text-slate-500">Consulta el trabajo terminado y revisa sus detalles cuando lo necesites.</p>
      </div>
      <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-3 text-emerald-800">
        <svg aria-hidden="true" className="h-8 w-8 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <div><p className="text-2xl font-extrabold leading-none">{loading ? "…" : data.totalElements}</p><p className="mt-1 text-xs">{data.totalElements === 1 ? "tarea encontrada" : "tareas encontradas"}</p></div>
      </div>
    </header>
    <form onSubmit={search} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 xl:grid-cols-12">
        <label className="min-w-0 text-xs font-semibold text-slate-600 sm:col-span-2 xl:col-span-4">Buscar tarea, código o responsable<input name="query" type="search" placeholder="Escribe un nombre, código o responsable" className={fieldClass} maxLength={180} value={draft.query} onChange={e => setDraft(v => ({ ...v, query: e.target.value }))}/></label>
        <label className="min-w-0 text-xs font-semibold text-slate-600 xl:col-span-2">Desde (cierre UTC)<input name="desde" className={fieldClass} type="date" value={draft.desde} onChange={e => setDraft(v => ({ ...v, desde: e.target.value }))}/></label>
        <label className="min-w-0 text-xs font-semibold text-slate-600 xl:col-span-2">Hasta (cierre UTC)<input name="hasta" className={fieldClass} type="date" value={draft.hasta} onChange={e => setDraft(v => ({ ...v, hasta: e.target.value }))}/></label>
        <label className="min-w-0 text-xs font-semibold text-slate-600 xl:col-span-2">Registros por página<select className={fieldClass} value={size} onChange={e => { setLoading(true); setSize(Number(e.target.value)); setPage(0); }}><option value={10}>10</option><option value={20}>20</option><option value={50}>50</option></select></label>
        <button type="submit" className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 xl:col-span-2"><svg aria-hidden="true" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5" strokeLinecap="round"/></svg>Buscar historial</button>
      </div>
      <details className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500"><summary className="w-fit cursor-pointer font-medium text-slate-600">Cómo se muestran las fechas</summary><p className="mt-2 max-w-3xl leading-relaxed">Fechas de cierre en UTC. Los registros anteriores sin fecha de cierre verificable se muestran sin fecha y no aparecen al filtrar por un rango.</p></details>
    </form>
    {loading && <p role="status" className="rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm text-indigo-700">Cargando historial…</p>}
    {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{error}</p>}
    {!error && <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-busy={loading}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4"><h3 className="text-sm font-bold text-slate-900">Trabajo finalizado</h3><p className="text-xs text-slate-500">{data.totalElements} {data.totalElements === 1 ? "tarea finalizada" : "tareas finalizadas"}</p></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[850px] text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wide text-slate-500"><tr>{["Tarea", "Responsable", "Creación", "Cierre UTC", "Estado", "Detalle"].map(label => <th key={label} scope="col" className="px-5 py-3">{label}</th>)}</tr></thead>
        <tbody className="divide-y divide-slate-100">{data.content.map(task => <tr key={task.id} className="transition hover:bg-slate-50/80">
          <td className="max-w-72 px-5 py-5"><strong className="block break-words text-sm font-bold text-slate-900">{task.nombre}</strong><span className="mt-1 block break-all font-mono text-[10px] text-slate-400">{task.codigo}</span></td>
          <td className="px-5 py-5"><div className="flex items-center gap-2.5"><span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-50 text-[10px] font-bold text-indigo-600">{(task.responsable || "?").trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase()}</span><span className="max-w-40 text-xs font-medium text-slate-700">{task.responsable || "Sin responsable registrado"}</span></div></td><td className="whitespace-nowrap px-5 py-5 text-xs text-slate-500">{task.fechaCreacion || "No registrada"}</td>
          <td className="px-5 py-5 text-xs leading-relaxed text-slate-600">{task.finalizadaEnMs == null ? "Fecha no registrada" : new Date(task.finalizadaEnMs).toLocaleString("es-CL", { timeZone: "UTC" })}</td>
          <td className="px-5 py-5"><span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500"/>{task.estado}</span></td>
          <td className="px-5 py-5"><button type="button" disabled={opening != null || loading} className="whitespace-nowrap rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:cursor-wait disabled:opacity-50" aria-label={`Ver detalles ${task.nombre}`} onClick={() => open(task.id)}>{opening === task.id ? "Abriendo…" : "Ver detalles"}</button></td>
        </tr>)}</tbody>
      </table></div>
      {!loading && data.content.length === 0 && <div className="px-6 py-12 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-400"><svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3" strokeLinecap="round"/></svg></div><h3 className="mt-4 text-sm font-semibold text-slate-800">No hay tareas finalizadas para estos filtros.</h3><p className="mt-1 text-xs text-slate-500">Prueba con otra búsqueda o revisa el rango de fechas.</p></div>}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 text-xs">
        <span className="text-slate-500">Página <strong className="font-semibold text-slate-800">{page + 1}</strong> de {Math.max(1, data.totalPages)}</span>
        <div className="flex gap-2">
        <button type="button" aria-label="Página anterior del historial" className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40" disabled={loading || page === 0} onClick={() => { setLoading(true); setPage(v => v - 1); }}>Anterior</button>
        <button type="button" aria-label="Página siguiente del historial" className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40" disabled={loading || page + 1 >= data.totalPages} onClick={() => { setLoading(true); setPage(v => v + 1); }}>Siguiente</button>
        </div>
      </div>
    </div>}
  </section>;
}
