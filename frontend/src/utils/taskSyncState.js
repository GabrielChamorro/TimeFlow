// Una lectura completa conserva los objetos que no cambiaron, incluidos sus marcadores locales.
// Se comparan también campos privados: una respuesta redactada nunca reutiliza el detalle previo.
function sameTask(previous, incoming) {
  if (previous.version !== incoming.version) return false;
  const keys = Object.keys(incoming).filter(key => key !== "ultimoRegistroId");
  if (Object.keys(previous).filter(key => key !== "ultimoRegistroId").length !== keys.length) return false;
  return keys.every(key => previous[key] === incoming[key] ||
    (Array.isArray(previous[key]) && Array.isArray(incoming[key]) && previous[key].length === incoming[key].length && previous[key].every((v, i) => v === incoming[key][i])));
}
export function reuseUnchangedTasks(previous, incoming) {
  const byId = new Map(previous.map(task => [String(task.id), task]));
  const merged = incoming.map(task => {
    const old = byId.get(String(task.id));
    return old && sameTask(old, task) ? old : task;
  });
  return previous.length === merged.length && merged.every((task, i) => task === previous[i]) ? previous : merged;
}
export function completedTaskSignature(tasks = []) {
  return tasks.filter(task => task.estado === "Finalizada").map(task => JSON.stringify([String(task.id), task.asignadoA ?? null])).sort().join(",");
}

export function mergeTaskSyncMetadata(tasks, remote) {
  const byId = new Map(remote.map(task => [String(task.id), task]));
  const merged = tasks.map(task => {
    const row = byId.get(String(task.id));
    if (!row || row.version < task.version) return task;
    const name = typeof row.asignadoA === "string" ? row.asignadoA : task.asignadoA;
    return task.ultimoRegistroId === row.ultimoRegistroId && task.asignadoA === name ? task
      : { ...task, ultimoRegistroId: row.ultimoRegistroId, asignadoA: name };
  });
  return merged.every((task, index) => task === tasks[index]) ? tasks : merged;
}

export function withCurrentOwnerNames(tasks, users) {
  const names = new Map(users.map(user => [String(user.id), user.nombre]));
  const merged = tasks.map(task => {
    const name = task.asignadoUsuarioId != null ? names.get(String(task.asignadoUsuarioId)) : null;
    return typeof name === "string" && name !== task.asignadoA ? { ...task, asignadoA: name } : task;
  });
  return merged.every((task, index) => task === tasks[index]) ? tasks : merged;
}
