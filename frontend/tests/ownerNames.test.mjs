import test from 'node:test';
import assert from 'node:assert/strict';
import { withCurrentOwnerNames, mergeTaskSyncMetadata, completedTaskSignature } from '../src/utils/taskSyncState.js';

test('renombrar una cuenta cambia las tareas vinculadas por ID y no las de homónimos', () => {
  const tasks = [{ id: 1, asignadoUsuarioId: 2, asignadoA: 'Anterior', version: 3 }, { id: 2, asignadoUsuarioId: 3, asignadoA: 'Anterior' }, { id: 3, asignadoA: 'Anterior' }];
  const result = withCurrentOwnerNames(tasks, [{ id: '2', nombre: 'Gabriel Chamorro' }]);
  assert.equal(result[0].asignadoA, 'Gabriel Chamorro');
  assert.equal(result[0].version, 3);
  assert.equal(result[1], tasks[1]);
  assert.equal(result[2], tasks[2]);
  assert.equal(tasks[0].asignadoA, 'Anterior');
});

test('la sincronización actualiza el nombre aunque la versión de la tarea no cambie', () => {
  const tasks = [{ id: 1, version: 3, asignadoA: 'Anterior', ultimoRegistroId: 7, bitacora: 'Mi borrador' }];
  const result = mergeTaskSyncMetadata(tasks, [{ id: 1, version: 3, asignadoA: 'Nombre actual', ultimoRegistroId: 7 }]);
  assert.equal(result[0].asignadoA, 'Nombre actual');
  assert.equal(result[0].bitacora, 'Mi borrador');
  assert.equal(mergeTaskSyncMetadata(result, [{ ...result[0] }]), result);
});

test('metadatos obsoletos y respuestas antiguas no borran el nombre ni los cambios', () => {
  const tasks = [{ id: 1, version: 3, asignadoA: 'Actual', ultimoRegistroId: 7 }];
  assert.equal(mergeTaskSyncMetadata(tasks, [{ id: 1, version: 2, asignadoA: 'Viejo', ultimoRegistroId: 6 }]), tasks);
  assert.equal(mergeTaskSyncMetadata(tasks, [{ id: 1, version: 3, ultimoRegistroId: 7 }]), tasks);
});

test('el cambio de responsable visible actualiza también la consulta del historial', () => {
  const tasks = [{ id: 1, estado: 'Finalizada', asignadoA: 'Anterior' }];
  assert.notEqual(completedTaskSignature(tasks), completedTaskSignature([{ ...tasks[0], asignadoA: 'Actual' }]));
});
