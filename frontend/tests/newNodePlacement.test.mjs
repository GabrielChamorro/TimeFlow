import test from 'node:test';
import assert from 'node:assert/strict';
import { createDefaultPositions, NODE_WIDTH, NODE_HEIGHT, NODE_HEADER_HEIGHT, fitNodes } from '../src/utils/mapLayout.js';

const overlap = (a, b) => a.x < b.x + NODE_WIDTH && a.x + NODE_WIDTH > b.x
  && a.y - NODE_HEADER_HEIGHT < b.y + NODE_HEIGHT && a.y + NODE_HEIGHT > b.y - NODE_HEADER_HEIGHT;

test('una tarea nueva evita el lugar ocupado por un nodo movido manualmente', () => {
  const tasks = [{ id: 1, posicionX: 338, posicionY: 110 }, { id: 2 }];
  const positions = createDefaultPositions(tasks);
  assert.deepEqual(positions['1'], { x: 338, y: 110 });
  assert.equal(overlap(positions['1'], positions['2']), false);
  assert.deepEqual(tasks[1], { id: 2 });
});

test('las nuevas dependientes evitan nodos existentes y conservan las posiciones guardadas', () => {
  const tasks = [{ id: 1, posicionX: 362, posicionY: 110 }, { id: 2, dependenciaIds: [1] }, { id: 3, dependenciaIds: [1] }];
  const positions = createDefaultPositions(tasks);
  assert.deepEqual(positions['1'], { x: 362, y: 110 });
  for (const [a, b] of [[1, 2], [1, 3], [2, 3]]) assert.equal(overlap(positions[a], positions[b]), false);
});

test('se respeta la posición local de un nodo mientras se arrastra', () => {
  const positions = createDefaultPositions([{ id: 1, posicionX: -400, posicionY: -200 }, { id: 2 }], { 1: { x: 338, y: 110 } });
  assert.deepEqual(positions['1'], { x: 338, y: 110 });
  assert.equal(overlap(positions['1'], positions['2']), false);
});

test('cien altas sucesivas no superponen tarjetas ni sus cabeceras y no desplazan las anteriores', () => {
  const tasks = [{ id: 1, posicionX: 338, posicionY: 110 }];
  let previous = createDefaultPositions(tasks);
  for (let id = 2; id <= 100; id++) {
    tasks.unshift({ id });
    const positions = createDefaultPositions(tasks);
    for (const [key, position] of Object.entries(previous)) assert.deepEqual(positions[key], position);
    for (const [key, position] of Object.entries(previous)) assert.equal(overlap(positions[id], position), false, `Colisión entre ${id} y ${key}`);
    previous = positions;
  }
});

test('el cálculo es determinista y no mueve posiciones guardadas que ya estaban superpuestas', () => {
  const tasks = [{ id: 1, posicionX: 338, posicionY: 110 }, { id: 2, posicionX: 338, posicionY: 110 }, { id: 3 }];
  const positions = createDefaultPositions(tasks);
  assert.deepEqual(positions, createDefaultPositions([...tasks].reverse()));
  assert.deepEqual(positions['1'], positions['2']);
  assert.equal(overlap(positions['1'], positions['3']), false);
});

test('encajar el mapa también deja visible la cabecera superior', () => {
  const node = { id: 1, x: 100, y: 0 };
  const view = fitNodes([node], { width: 1200, height: 640 });
  assert.ok((node.y - NODE_HEADER_HEIGHT) * view.zoom + view.pan.y >= 0);
});
