import test from "node:test";
import assert from "node:assert/strict";
import { filterTasksByCollaborator } from "../src/utils/collaboratorFilter.js";

const people = [{ id: 1, nombre: "Administrador Principal", rol: "admin" }, { id: 2, nombre: "Gabriel", rol: "trabajador" }];
const tasks = Array.from({ length: 6 }, (_, i) => ({ id: i + 1, asignadoUsuarioId: i < 5 ? 1 : 2 }));

test("administrador y trabajador pueden filtrar sus propios nodos por identificador", () => {
  assert.deepEqual(filterTasksByCollaborator(tasks, people, "1").map(t => t.id), [1, 2, 3, 4, 5]);
  assert.deepEqual(filterTasksByCollaborator(tasks, people, "2").map(t => t.id), [6]);
  assert.equal(filterTasksByCollaborator(tasks, people, "todos").length, 6);
});

test("dos cuentas con el mismo nombre mantienen sus nodos separados", () => {
  const duplicates = people.map(person => ({ ...person, nombre: "Gabriel" }));
  const entries = [...tasks, { id: 7, asignadoA: "Gabriel" }];
  assert.equal(filterTasksByCollaborator(entries, duplicates, "1").length, 5);
  assert.equal(filterTasksByCollaborator(entries, duplicates, "2").length, 1);
});

test("cambiar el nombre no oculta tareas que ya tienen responsable identificado", () => {
  assert.equal(filterTasksByCollaborator([{ asignadoUsuarioId: "2", asignadoA: "Nombre antiguo" }], people, 2).length, 1);
});

test("tareas antiguas usan un nombre único y nunca reemplazan un identificador distinto", () => {
  const entries = [{ id: 1, asignadoA: " gabriel " }, { id: 2, asignadoUsuarioId: 1, asignadoA: "Gabriel" }];
  assert.deepEqual(filterTasksByCollaborator(entries, people, "2").map(t => t.id), [1]);
  assert.deepEqual(filterTasksByCollaborator(entries, people, "99"), []);
});
