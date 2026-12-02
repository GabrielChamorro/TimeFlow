const normalizedName = (name) => String(name ?? "").trim().toLocaleLowerCase("es");

export function filterTasksByCollaborator(tasks, collaborators, selectedId) {
  if (selectedId === "todos") return tasks;
  const collaborator = collaborators.find((person) => String(person.id) === String(selectedId));
  if (!collaborator) return [];
  const name = normalizedName(collaborator.nombre);
  const uniqueName = name && collaborators.filter((person) => normalizedName(person.nombre) === name).length === 1;
  return tasks.filter((task) => {
    if (task.asignadoUsuarioId != null) return String(task.asignadoUsuarioId) === String(selectedId);
    // Compatibilidad con tareas antiguas que todavía no tienen identificador de responsable.
    return Boolean(uniqueName && normalizedName(task.asignadoA) === name);
  });
}
