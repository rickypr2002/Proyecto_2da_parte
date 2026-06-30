

import * as THREE from 'three';
import { World } from './World.js';
import { Agent } from './Agent.js';

/* ══════════════════════════════════════════════════════════
   1. MUNDO BASE
══════════════════════════════════════════════════════════ */
const world = new World(document.body);

/* ══════════════════════════════════════════════════════════
   2. CONFIGURACIÓN DEL ENJAMBRE
══════════════════════════════════════════════════════════ */

const BOUNDS = { x: 26, y: 14, z: 26 };

const PALETTE = [
  0x44ccff,
  0x8844ff,
  0xff4488,
  0x44ff88,
  0xffaa22,
  0xff6644,
  0x22aaff,
  0xcc44ff,
  0x44ffcc,
  0xffff44,
];

function randomPosition(margin = 2) {
  return new THREE.Vector3(
    (Math.random() - 0.5) * (BOUNDS.x * 2 - margin * 2),
    (Math.random() - 0.5) * (BOUNDS.y * 2 - margin * 2),
    (Math.random() - 0.5) * (BOUNDS.z * 2 - margin * 2)
  );
}

function randomRotation() {
  return new THREE.Euler(
    (Math.random() - 0.5) * Math.PI,
    Math.random() * Math.PI * 2,
    0
  );
}

/* ───────────────────────────────────────────────────────────
   CREAR 100 AGENTES
─────────────────────────────────────────────────────────── */

const NUM_AGENTS = 100;

const agents = [];

for (let i = 0; i < NUM_AGENTS; i++) {

  const agent = new Agent({

    position: randomPosition(),

    rotation: randomRotation(),

    speed: 1.2 + Math.random() * 1.2,

    scale: 0.55 + Math.random() * 0.55,

    tintColor: new THREE.Color().setHSL(
      i / NUM_AGENTS,
      0.75,
      0.60
    ),

    phase: (i / NUM_AGENTS) * Math.PI * 2,

    bounds: BOUNDS,

  });

  agent.addTo(world.scene);

  agents.push(agent);

}

/* ══════════════════════════════════════════════════════════
   3. HUD
══════════════════════════════════════════════════════════ */

const hudAgentCount = document.getElementById('hud-count');
const hudFps        = document.getElementById('hud-fps');
const hudSpeed      = document.getElementById('hud-speed');

let globalSpeedMult = 1.0;
let _fpsFrames = 0;
let _fpsAccum = 0;

document.getElementById('speed-slider').addEventListener('input', e => {
  globalSpeedMult = parseFloat(e.target.value);
  document.getElementById('speed-val').textContent =
    globalSpeedMult.toFixed(2) + '×';
});

let paused = false;

document.getElementById('btn-pause').addEventListener('click', e => {
  paused = !paused;
  e.target.textContent = paused ? '▶ Reanudar' : '⏸ Pausar';
  e.target.classList.toggle('active', paused);
});

document.getElementById('btn-home').addEventListener('click', () => {
  world.camera.position.set(0, 8, 32);
  world.controls.target.set(0, 0, 0);
  world.controls.update();
});

/* Mostrar cantidad de agentes */

if (hudAgentCount)
  hudAgentCount.textContent = NUM_AGENTS;

/* ══════════════════════════════════════════════════════════
   4. LOOP
══════════════════════════════════════════════════════════ */

world.onTick((dt) => {

  if (paused) return;

  const scaledDt = dt * globalSpeedMult;

  agents.forEach(agent => agent.update(scaledDt));

  _fpsAccum += dt;
  _fpsFrames++;

  if (_fpsFrames >= 30) {

    const fps = Math.round(_fpsFrames / _fpsAccum);

    if (hudFps)
      hudFps.textContent = fps;

    _fpsFrames = 0;
    _fpsAccum = 0;

  }

});


world.start();
