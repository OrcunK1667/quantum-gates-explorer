import { complex, type Complex } from './complex';

export type GateId = 'X' | 'Y' | 'Z' | 'H' | 'S' | 'T';

export type Vec3 = [number, number, number];

export interface QuantumGate {
  id: GateId;
  symbol: string;
  matrix: [[Complex, Complex], [Complex, Complex]];
  displayMatrix: [[string, string], [string, string]];
  /** Optional factor displayed in front of the matrix, e.g. "1/√2" */
  matrixPrefix?: string;
  /** Unit rotation axis on the Bloch sphere */
  rotationAxis: Vec3;
  /** Rotation angle in radians */
  rotationAngle: number;
  /** Accent gradient / color classes for UI */
  accentHex: string;
  badgeClass: string;
  qiskitMethod: string;
  cirqGate: string;
}

const INV_SQRT2 = 1 / Math.SQRT2;

export const GATES: Record<GateId, QuantumGate> = {
  X: {
    id: 'X',
    symbol: 'X',
    matrix: [
      [complex(0), complex(1)],
      [complex(1), complex(0)],
    ],
    displayMatrix: [
      ['0', '1'],
      ['1', '0'],
    ],
    rotationAxis: [1, 0, 0],
    rotationAngle: Math.PI,
    accentHex: '#d946ef',
    badgeClass: 'from-fuchsia-500/25 to-purple-600/25 border-fuchsia-400/50 text-fuchsia-200',
    qiskitMethod: 'x',
    cirqGate: 'cirq.X',
  },
  Y: {
    id: 'Y',
    symbol: 'Y',
    matrix: [
      [complex(0), complex(0, -1)],
      [complex(0, 1), complex(0)],
    ],
    displayMatrix: [
      ['0', '-i'],
      ['i', '0'],
    ],
    rotationAxis: [0, 1, 0],
    rotationAngle: Math.PI,
    accentHex: '#c084fc',
    badgeClass: 'from-purple-500/25 to-violet-600/25 border-purple-400/50 text-purple-200',
    qiskitMethod: 'y',
    cirqGate: 'cirq.Y',
  },
  Z: {
    id: 'Z',
    symbol: 'Z',
    matrix: [
      [complex(1), complex(0)],
      [complex(0), complex(-1)],
    ],
    displayMatrix: [
      ['1', '0'],
      ['0', '-1'],
    ],
    rotationAxis: [0, 0, 1],
    rotationAngle: Math.PI,
    accentHex: '#a855f7',
    badgeClass: 'from-violet-500/25 to-purple-700/25 border-violet-400/50 text-violet-200',
    qiskitMethod: 'z',
    cirqGate: 'cirq.Z',
  },
  H: {
    id: 'H',
    symbol: 'H',
    matrix: [
      [complex(INV_SQRT2), complex(INV_SQRT2)],
      [complex(INV_SQRT2), complex(-INV_SQRT2)],
    ],
    displayMatrix: [
      ['1', '1'],
      ['1', '-1'],
    ],
    matrixPrefix: '1/√2',
    rotationAxis: [INV_SQRT2, 0, INV_SQRT2],
    rotationAngle: Math.PI,
    accentHex: '#e879f9',
    badgeClass: 'from-fuchsia-500/30 to-pink-500/20 border-fuchsia-300/60 text-fuchsia-100',
    qiskitMethod: 'h',
    cirqGate: 'cirq.H',
  },
  S: {
    id: 'S',
    symbol: 'S',
    matrix: [
      [complex(1), complex(0)],
      [complex(0), complex(0, 1)],
    ],
    displayMatrix: [
      ['1', '0'],
      ['0', 'i'],
    ],
    rotationAxis: [0, 0, 1],
    rotationAngle: Math.PI / 2,
    accentHex: '#9333ea',
    badgeClass: 'from-purple-600/25 to-indigo-600/25 border-purple-400/45 text-purple-200',
    qiskitMethod: 's',
    cirqGate: 'cirq.S',
  },
  T: {
    id: 'T',
    symbol: 'T',
    matrix: [
      [complex(1), complex(0)],
      [complex(0), complex(INV_SQRT2, INV_SQRT2)],
    ],
    displayMatrix: [
      ['1', '0'],
      ['0', 'e^(iπ/4)'],
    ],
    rotationAxis: [0, 0, 1],
    rotationAngle: Math.PI / 4,
    accentHex: '#8b5cf6',
    badgeClass: 'from-violet-600/25 to-fuchsia-600/20 border-violet-400/45 text-violet-100',
    qiskitMethod: 't',
    cirqGate: 'cirq.T',
  },
};

export const GATE_ORDER: GateId[] = ['X', 'Y', 'Z', 'H', 'S', 'T'];
