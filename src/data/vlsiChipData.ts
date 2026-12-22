export type VlsiViewMode = 'assembled' | 'exploded' | 'gdsii'

export interface MacroBlock {
  id: string
  label: string
  metric: string
  pos: [number, number]
  size: [number, number, number]
  color: string
  emissive: string
}

export const IP_MACROS: MacroBlock[] = [
  {
    id: 'can-bus',
    label: 'CAN_ANOMALY_ENG',
    metric: '260 Cells • 73 FFs • 0 DRC',
    pos: [-0.46, 0.44],
    size: [0.68, 0.065, 0.56],
    color: '#0891b2',
    emissive: '#22d3ee',
  },
  {
    id: 'zynq-gan',
    label: 'ZYNQ_GAN_ACCEL',
    metric: 'Zynq-7000 • PyTorch RTL',
    pos: [0.38, 0.42],
    size: [0.78, 0.085, 0.6],
    color: '#4f46e5',
    emissive: '#818cf8',
  },
  {
    id: 'rtl-core',
    label: 'RTL_CTRL_CORE',
    metric: 'Verilog HDL • OpenROAD',
    pos: [-0.04, -0.02],
    size: [0.56, 0.075, 0.32],
    color: '#7c3aed',
    emissive: '#a78bfa',
  },
  {
    id: 'tinyml-npu',
    label: 'TINYML_PWR_NPU',
    metric: 'STM32 • 3.5 KB INT8 • 97%',
    pos: [-0.46, -0.46],
    size: [0.66, 0.07, 0.5],
    color: '#059669',
    emissive: '#34d399',
  },
  {
    id: 'osat-ai',
    label: 'OSAT_FAULT_AI',
    metric: 'Xilinx Vivado • 94.2% Acc',
    pos: [0.42, -0.44],
    size: [0.72, 0.075, 0.54],
    color: '#d97706',
    emissive: '#fbbf24',
  },
  {
    id: 'sram-fifo',
    label: 'SRAM_FIFO_BANK',
    metric: '6T SRAM • Dual-Port',
    pos: [0.58, -0.01],
    size: [0.38, 0.055, 0.28],
    color: '#0d9488',
    emissive: '#2dd4bf',
  },
  {
    id: 'clock-pll',
    label: 'CLK_PLL_IO',
    metric: '250 MHz • H-Tree CTS',
    pos: [-0.62, -0.01],
    size: [0.32, 0.055, 0.28],
    color: '#db2777',
    emissive: '#f472b6',
  },
]
