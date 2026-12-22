import { cAbsSq, cAdd, cClean, cConj, cMul, complex, type Complex } from './complex';
import { GATES, type GateId, type Vec3 } from './gates';

export interface QubitState {
  alpha: Complex;
  beta: Complex;
}

export interface BlochCoords {
  x: number;
  y: number;
  z: number;
  theta: number; // polar angle in radians [0, π]
  phi: number; // azimuthal angle in radians [0, 2π)
}

export const INITIAL_STATE: QubitState = {
  alpha: complex(1, 0),
  beta: complex(0, 0),
};

export function applyGate(state: QubitState, gateId: GateId): QubitState {
  const m = GATES[gateId].matrix;
  const alpha = cClean(cAdd(cMul(m[0][0], state.alpha), cMul(m[0][1], state.beta)));
  const beta = cClean(cAdd(cMul(m[1][0], state.alpha), cMul(m[1][1], state.beta)));

  // Normalize defensively to avoid floating-point drift over long circuits
  const norm = Math.sqrt(cAbsSq(alpha) + cAbsSq(beta)) || 1;
  return {
    alpha: cClean(complex(alpha.re / norm, alpha.im / norm)),
    beta: cClean(complex(beta.re / norm, beta.im / norm)),
  };
}

export function simulateCircuit(circuit: GateId[]): QubitState {
  return circuit.reduce((state, gateId) => applyGate(state, gateId), INITIAL_STATE);
}

export function getProbabilities(state: QubitState): { p0: number; p1: number } {
  const raw0 = cAbsSq(state.alpha);
  const raw1 = cAbsSq(state.beta);
  const total = raw0 + raw1 || 1;
  return {
    p0: (raw0 / total) * 100,
    p1: (raw1 / total) * 100,
  };
}

/**
 * Converts a single-qubit state vector α|0⟩ + β|1⟩ to Bloch sphere coordinates:
 *   x = 2 Re(α* β)
 *   y = 2 Im(α* β)
 *   z = |α|² - |β|²
 */
export function stateToBloch(state: QubitState): BlochCoords {
  const prod = cMul(cConj(state.alpha), state.beta);
  const x = Math.abs(2 * prod.re) < 1e-9 ? 0 : 2 * prod.re;
  const y = Math.abs(2 * prod.im) < 1e-9 ? 0 : 2 * prod.im;
  const zRaw = cAbsSq(state.alpha) - cAbsSq(state.beta);
  const z = Math.abs(zRaw) < 1e-9 ? 0 : Math.max(-1, Math.min(1, zRaw));

  const theta = Math.acos(z);
  let phi = Math.atan2(y, x);
  if (Math.abs(phi) < 1e-9) phi = 0;
  if (phi < 0) phi += Math.PI * 2;
  // At poles, azimuthal angle is undefined; display 0
  if (Math.abs(z) > 1 - 1e-6) phi = 0;

  return { x, y, z, theta, phi };
}

/**
 * Rotates a 3D vector v around a unit axis k by angle (radians) using Rodrigues' formula.
 */
export function rotateAroundAxis(v: Vec3, axis: Vec3, angle: number): Vec3 {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dot = axis[0] * v[0] + axis[1] * v[1] + axis[2] * v[2];
  const cross: Vec3 = [
    axis[1] * v[2] - axis[2] * v[1],
    axis[2] * v[0] - axis[0] * v[2],
    axis[0] * v[1] - axis[1] * v[0],
  ];
  return [
    v[0] * cos + cross[0] * sin + axis[0] * dot * (1 - cos),
    v[1] * cos + cross[1] * sin + axis[1] * dot * (1 - cos),
    v[2] * cos + cross[2] * sin + axis[2] * dot * (1 - cos),
  ];
}

export function generateQiskitCode(circuit: GateId[], commentEmpty: string): string {
  const lines = [
    'from qiskit import QuantumCircuit',
    'from qiskit.quantum_info import Statevector',
    '',
    'qc = QuantumCircuit(1, 1)',
  ];

  if (circuit.length === 0) {
    lines.push(`# ${commentEmpty}`);
  } else {
    for (const g of circuit) {
      lines.push(`qc.${GATES[g].qiskitMethod}(0)`);
    }
  }

  lines.push(
    '',
    'state = Statevector.from_instruction(qc)',
    'print("Statevector:", state)',
    'print("Probabilities:", state.probabilities_dict())',
    '',
    'qc.measure(0, 0)',
    'print(qc.draw())'
  );

  return lines.join('\n');
}

export function generateCirqCode(circuit: GateId[], commentEmpty: string): string {
  const lines = [
    'import cirq',
    '',
    'q = cirq.LineQubit(0)',
    'circuit = cirq.Circuit(',
  ];

  if (circuit.length === 0) {
    lines.push(`    # ${commentEmpty}`);
  } else {
    for (const g of circuit) {
      lines.push(`    ${GATES[g].cirqGate}(q),`);
    }
  }

  lines.push(
    ')',
    '',
    'simulator = cirq.Simulator()',
    'result = simulator.simulate(circuit)',
    'print("Statevector:", result.final_state_vector)',
    '',
    'circuit.append(cirq.measure(q, key="m"))',
    'print(circuit)'
  );

  return lines.join('\n');
}
