import { useEffect, useRef } from "react";
import PresenceDot from "./PresenceDot.jsx";

export default function TeamPresenceList({ members }) {
  const listRef = useRef(null);
  useEffect(() => {
    const list = listRef.current;
    const scrollWithWheel = event => {
      if (event.ctrlKey) return;
      const max = list.scrollWidth - list.clientWidth;
      if (max <= 0) return;
      const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? list.clientWidth : 1;
      const next = Math.max(0, Math.min(max, list.scrollLeft + delta * unit));
      if (Math.abs(next - list.scrollLeft) < 0.5) return;
      // Cancelar solo el desplazamiento que realmente consume esta lista.
      event.preventDefault();
      list.scrollLeft = next;
    };
    list.addEventListener("wheel", scrollWithWheel, { passive: false });
    return () => list.removeEventListener("wheel", scrollWithWheel);
  }, []);

  return <div ref={listRef} role="list" aria-label="Presencia laboral de colaboradores" tabIndex={0}
    className="tf-presence-list mt-2 flex min-w-0 gap-2 overflow-x-scroll overflow-y-hidden pb-2 focus-visible:outline-2 focus-visible:outline-indigo-500"
    title="Arrastra la barra inferior o usa la rueda del ratón para ver más personas">
    {members.map(member => <span role="listitem" key={member.id} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 px-2 py-1">
      <PresenceDot value={member.presente} name={member.nombre}/>{member.nombre}
    </span>)}
  </div>;
}
