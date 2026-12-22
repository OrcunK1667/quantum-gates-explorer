import type { GateId } from '../quantum/gates';

export type Language = 'tr' | 'en';

export interface GateTranslation {
  name: string;
  shortRole: string;
  description: string;
  tooltip: string;
  axisLabel: string;
}

export interface Translations {
  appTitle: string;
  appSubtitle: string;
  badge: string;
  simulatorTitle: string;
  simulatorSubtitle: string;
  blochTitle: string;
  blochHint: string;
  resetView: string;
  controlsTitle: string;
  resetBtn: string;
  resetTooltip: string;
  undoBtn: string;
  undoTooltip: string;
  lastGateLabel: string;
  noGateSelected: string;
  mathTitle: string;
  unitaryMatrixLabel: string;
  inspectingLabel: string;
  stateVectorLabel: string;
  probabilitiesLabel: string;
  blochCoordsLabel: string;
  anglesLabel: string;
  circuitTitle: string;
  circuitSubtitle: string;
  circuitEmpty: string;
  circuitRemoveHint: string;
  clearCircuit: string;
  stepCount: (n: number) => string;
  codeTitle: string;
  copyCode: string;
  copiedCode: string;
  emptyCodeComment: string;
  learningTitle: string;
  learningSubtitle: string;
  applyFromCard: string;
  footerNote: string;
  gates: Record<GateId, GateTranslation>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  tr: {
    appTitle: 'Quantum Gates Explorer',
    appSubtitle: 'Tek kübit kuantum kapılarını görsel ve interaktif olarak keşfet',
    badge: 'İnteraktif Simülatör',
    simulatorTitle: 'Bloch Küresi Simülatörü',
    simulatorSubtitle: 'Bir kapıya tıkladığında durum vektörü ilgili dönme ekseni etrafında animasyonla döner.',
    blochTitle: '3B Bloch Küresi',
    blochHint: 'Döndürmek için sürükle',
    resetView: 'Açıyı Sıfırla',
    controlsTitle: 'Kuantum Kapıları',
    resetBtn: 'Sıfırla (|0⟩)',
    resetTooltip: 'Durum vektörünü |0⟩ başlangıç durumuna döndürür ve devreyi temizler',
    undoBtn: 'Geri Al',
    undoTooltip: 'Son eklenen kapıyı devreden kaldırır',
    lastGateLabel: 'Aktif Kapı',
    noGateSelected: 'Başlangıç |0⟩',
    mathTitle: 'Matematik ve Olasılıklar',
    unitaryMatrixLabel: '2×2 Üniter Matris',
    inspectingLabel: 'İncelenen Kapı',
    stateVectorLabel: 'Canlı Durum Vektörü',
    probabilitiesLabel: 'Ölçüm Olasılıkları',
    blochCoordsLabel: 'Bloch Koordinatları',
    anglesLabel: 'Küresel Açılar',
    circuitTitle: 'Devre Oluşturucu & Kod Üretici',
    circuitSubtitle: 'Uyguladığın kapılar sıraya dizilir; Python kodu anlık olarak güncellenir.',
    circuitEmpty: 'Henüz kapı eklenmedi. Yukarıdaki kapılara tıklayarak devreni oluştur.',
    circuitRemoveHint: 'Kaldırmak için kapıya tıkla',
    clearCircuit: 'Devreyi Temizle',
    stepCount: (n) => `${n} kapı`,
    codeTitle: 'Üretilen Python Kodu',
    copyCode: 'Kopyala',
    copiedCode: 'Kopyalandı!',
    emptyCodeComment: 'Devreye kapı ekleyin (ör. H, X, S, T)',
    learningTitle: 'Kısa Öğrenme Kartları',
    learningSubtitle: 'Her kapının kübit üzerinde ne yaptığını sade bir dille incele. Kartı tıklayarak kapıyı önizleyebilirsin.',
    applyFromCard: 'Uygula',
    footerNote: 'Tüm hesaplamalar tarayıcıda gerçek 2×2 üniter matris çarpımlarıyla yapılır.',
    gates: {
      X: {
        name: 'Pauli-X (NOT)',
        shortRole: 'Bit Çevirme',
        description:
          'Klasik NOT kapısının kuantum karşılığıdır. |0⟩ durumunu |1⟩, |1⟩ durumunu ise |0⟩ yapar.',
        tooltip: 'X ekseni etrafında 180° döndürür (bit flip).',
        axisLabel: 'X ekseni · 180°',
      },
      Y: {
        name: 'Pauli-Y',
        shortRole: 'Bit + Faz Çevirme',
        description:
          'Hem bit değerini hem de kuantum fazını çevirir. Bloch küresinde durum vektörünü Y ekseni etrafında 180° döndürür.',
        tooltip: 'Y ekseni etrafında 180° döndürür (bit ve faz flip).',
        axisLabel: 'Y ekseni · 180°',
      },
      Z: {
        name: 'Pauli-Z',
        shortRole: 'Faz Çevirme',
        description:
          '|0⟩ durumunu değiştirmezken |1⟩ durumunun işaretini eksi (-) yapar. Ölçüm olasılıklarını değiştirmeden fazı çevirir.',
        tooltip: 'Z ekseni etrafında 180° döndürür (phase flip).',
        axisLabel: 'Z ekseni · 180°',
      },
      H: {
        name: 'Hadamard',
        shortRole: 'Süperpozisyon',
        description:
          'Kübiti eşit süperpozisyon durumuna getirir; |0⟩ için ölçüm olasılıklarını %50 |0⟩ ve %50 |1⟩ yapar. İki kez uygulanırsa başa döner.',
        tooltip: '(X+Z)/√2 ekseni etrafında 180° döndürür (süperpozisyon).',
        axisLabel: '(X+Z)/√2 · 180°',
      },
      S: {
        name: 'Faz (S / √Z)',
        shortRole: 'π/2 Faz Kaydırma',
        description:
          '|1⟩ bileşenine 90° (π/2) faz kayması ekler ve çarpan olarak i getirir. Z kapısının karekökü gibidir.',
        tooltip: 'Z ekseni etrafında 90° (π/2) döndürür.',
        axisLabel: 'Z ekseni · 90°',
      },
      T: {
        name: 'T (π/8) Kapısı',
        shortRole: 'π/4 Faz Kaydırma',
        description:
          '|1⟩ bileşenine 45° (π/4) hassas faz kayması uygular. Evrensel kuantum hesaplamada kritik bir yapı taşıdır.',
        tooltip: 'Z ekseni etrafında 45° (π/4) döndürür.',
        axisLabel: 'Z ekseni · 45°',
      },
    },
  },
  en: {
    appTitle: 'Quantum Gates Explorer',
    appSubtitle: 'Explore single-qubit quantum gates visually and interactively',
    badge: 'Interactive Simulator',
    simulatorTitle: 'Bloch Sphere Simulator',
    simulatorSubtitle: 'Click a gate to animate the state vector rotating around its exact axis.',
    blochTitle: '3D Bloch Sphere',
    blochHint: 'Drag to orbit',
    resetView: 'Reset View',
    controlsTitle: 'Quantum Gates',
    resetBtn: 'Reset (|0⟩)',
    resetTooltip: 'Resets the qubit state back to |0⟩ and clears the circuit',
    undoBtn: 'Undo',
    undoTooltip: 'Removes the most recently applied gate from the circuit',
    lastGateLabel: 'Active Gate',
    noGateSelected: 'Initial |0⟩',
    mathTitle: 'Math & Probabilities',
    unitaryMatrixLabel: '2×2 Unitary Matrix',
    inspectingLabel: 'Inspecting Gate',
    stateVectorLabel: 'Live State Vector',
    probabilitiesLabel: 'Measurement Probabilities',
    blochCoordsLabel: 'Bloch Coordinates',
    anglesLabel: 'Spherical Angles',
    circuitTitle: 'Circuit Builder & Code Generator',
    circuitSubtitle: 'Applied gates line up automatically; Python code updates live.',
    circuitEmpty: 'No gates added yet. Click any gate above to build your circuit.',
    circuitRemoveHint: 'Click a gate to remove it',
    clearCircuit: 'Clear Circuit',
    stepCount: (n) => `${n} ${n === 1 ? 'gate' : 'gates'}`,
    codeTitle: 'Generated Python Code',
    copyCode: 'Copy',
    copiedCode: 'Copied!',
    emptyCodeComment: 'Add gates to the circuit (e.g. H, X, S, T)',
    learningTitle: 'Quick Learning Cards',
    learningSubtitle: 'Plain-language explanations of what each gate does. Click a card to inspect it.',
    applyFromCard: 'Apply',
    footerNote: 'All calculations run locally in your browser using exact 2×2 unitary matrix multiplication.',
    gates: {
      X: {
        name: 'Pauli-X (NOT)',
        shortRole: 'Bit Flip',
        description:
          'The quantum equivalent of a classical NOT gate. It flips |0⟩ to |1⟩ and |1⟩ back to |0⟩.',
        tooltip: 'Rotates 180° around the X axis (bit flip).',
        axisLabel: 'X axis · 180°',
      },
      Y: {
        name: 'Pauli-Y',
        shortRole: 'Bit + Phase Flip',
        description:
          'Flips both the bit value and the relative phase. Rotates the state vector 180° around the Y axis on the Bloch sphere.',
        tooltip: 'Rotates 180° around the Y axis (bit and phase flip).',
        axisLabel: 'Y axis · 180°',
      },
      Z: {
        name: 'Pauli-Z',
        shortRole: 'Phase Flip',
        description:
          'Leaves |0⟩ unchanged and negates the sign of |1⟩. It flips phase without changing measurement probabilities.',
        tooltip: 'Rotates 180° around the Z axis (phase flip).',
        axisLabel: 'Z axis · 180°',
      },
      H: {
        name: 'Hadamard',
        shortRole: 'Superposition',
        description:
          'Creates an equal superposition, turning |0⟩ into 50% |0⟩ and 50% |1⟩. Applying it twice returns to the starting state.',
        tooltip: 'Rotates 180° around the (X+Z)/√2 axis (superposition).',
        axisLabel: '(X+Z)/√2 · 180°',
      },
      S: {
        name: 'Phase (S / √Z)',
        shortRole: 'π/2 Phase Shift',
        description:
          'Adds a 90° (π/2) phase shift to the |1⟩ component by multiplying it by i. It acts like the square root of Z.',
        tooltip: 'Rotates 90° (π/2) around the Z axis.',
        axisLabel: 'Z axis · 90°',
      },
      T: {
        name: 'T (π/8) Gate',
        shortRole: 'π/4 Phase Shift',
        description:
          'Applies a fine 45° (π/4) phase shift to the |1⟩ component. It is a key building block for universal quantum computing.',
        tooltip: 'Rotates 45° (π/4) around the Z axis.',
        axisLabel: 'Z axis · 45°',
      },
    },
  },
};
