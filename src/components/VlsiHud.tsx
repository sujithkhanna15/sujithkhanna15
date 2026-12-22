import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getScrollElement } from '../utils/scrollStore'
import { IP_MACROS, type VlsiViewMode } from '../data/vlsiChipData'

interface VlsiHudProps {
  viewMode: VlsiViewMode
  autoSync: boolean
  activeMacroIndex: number | null
  onChangeViewMode: (mode: VlsiViewMode) => void
  onToggleAutoSync: () => void
  onChangeActiveMacro: (index: number | null) => void
}

const FLOW_STAGES = [
  { id: '01', name: 'RTL SPEC', tool: 'Verilog HDL' },
  { id: '02', name: 'SYNTHESIS', tool: 'Yosys / ABC' },
  { id: '03', name: 'FLOORPLAN', tool: 'SoC Macros' },
  { id: '04', name: 'PLACEMENT', tool: '260 Cells' },
  { id: '05', name: 'CTS', tool: '73 Flip-Flops' },
  { id: '06', name: 'ROUTING', tool: 'OpenROAD' },
  { id: '07', name: 'DRC / LVS', tool: '0 Violations' },
  { id: '08', name: 'GDSII SIGNOFF', tool: 'KLayout' },
]

const VIEW_MODES: { id: VlsiViewMode; label: string }[] = [
  { id: 'assembled', label: 'SoC' },
  { id: 'exploded', label: 'Exploded' },
  { id: 'gdsii', label: 'GDSII' },
]

function getAutoViewMode(offset: number): VlsiViewMode {
  if (offset < 0.3) return 'assembled'
  if (offset < 0.68) return 'exploded'
  return 'gdsii'
}

export default function VlsiHud({
  viewMode,
  autoSync,
  activeMacroIndex,
  onChangeViewMode,
  onToggleAutoSync,
  onChangeActiveMacro,
}: VlsiHudProps) {
  const [stageIndex, setStageIndex] = useState(0)
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const updateStage = () => {
      const scrollEl = getScrollElement()
      if (!scrollEl) return
      const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight
      const offset = maxScroll > 0 ? Math.min(1, Math.max(0, scrollEl.scrollTop / maxScroll)) : 0
      const idx = Math.min(
        FLOW_STAGES.length - 1,
        Math.floor(offset * FLOW_STAGES.length),
      )
      setStageIndex(idx)

      if (autoSync) {
        const nextMode = getAutoViewMode(offset)
        if (nextMode !== viewMode) {
          onChangeViewMode(nextMode)
        }
        const macroIdx = Math.min(
          IP_MACROS.length - 1,
          Math.floor(offset * IP_MACROS.length),
        )
        if (macroIdx !== activeMacroIndex) {
          onChangeActiveMacro(macroIdx)
        }
      }
    }

    const interval = setInterval(updateStage, 120)
    return () => clearInterval(interval)
  }, [autoSync, viewMode, activeMacroIndex, onChangeViewMode, onChangeActiveMacro])

  const currentStage = FLOW_STAGES[stageIndex]
  const currentMacro = activeMacroIndex !== null ? IP_MACROS[activeMacroIndex] : IP_MACROS[0]

  const cycleMacro = () => {
    if (autoSync) onToggleAutoSync()
    const next = activeMacroIndex === null ? 0 : (activeMacroIndex + 1) % IP_MACROS.length
    onChangeActiveMacro(next)
  }

  return (
    <motion.aside
      className={`vlsi-hud ${collapsed ? 'vlsi-hud--collapsed' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.5, duration: 0.5, ease: 'easeOut' }}
      aria-label="VLSI Silicon Die Inspector"
    >
      <div className="vlsi-hud__header">
        <div className="vlsi-hud__status">
          <span className="vlsi-hud__dot" />
          <span className="vlsi-hud__title">RTL-TO-GDSII FLOW</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            type="button"
            className={`vlsi-hud__auto-btn ${autoSync ? 'vlsi-hud__auto-btn--active' : ''}`}
            onClick={onToggleAutoSync}
            title="Automatically switch 3D die layers while scrolling"
          >
            AUTO
          </button>
          <button
            type="button"
            className="vlsi-hud__toggle"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand VLSI HUD' : 'Collapse VLSI HUD'}
          >
            {collapsed ? '+' : '−'}
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="vlsi-hud__body">
          {/* Active Stage Readout */}
          <div className="vlsi-hud__stage">
            <span className="vlsi-hud__stage-id">{currentStage.id}</span>
            <div className="vlsi-hud__stage-info">
              <span className="vlsi-hud__stage-name">{currentStage.name}</span>
              <span className="vlsi-hud__stage-tool">{currentStage.tool}</span>
            </div>
          </div>

          {/* Pipeline Progress Bar */}
          <div className="vlsi-hud__pipeline" role="presentation">
            {FLOW_STAGES.map((stage, i) => (
              <span
                key={stage.id}
                className={`vlsi-hud__pip ${i <= stageIndex ? 'vlsi-hud__pip--active' : ''}`}
                title={`${stage.id} ${stage.name} (${stage.tool})`}
              />
            ))}
          </div>

          {/* Active IP Macro Inspector (click to cycle IP blocks on the 3D die) */}
          <button
            type="button"
            className="vlsi-hud__macro"
            onClick={cycleMacro}
            title="Click to inspect next IP macro block on the 3D Silicon Die"
          >
            <div className="vlsi-hud__macro-top">
              <span
                className="vlsi-hud__macro-dot"
                style={{ backgroundColor: currentMacro.emissive, boxShadow: `0 0 8px ${currentMacro.emissive}` }}
              />
              <span className="vlsi-hud__macro-name">{currentMacro.label}</span>
              <span className="vlsi-hud__macro-cycle">↻</span>
            </div>
            <span className="vlsi-hud__macro-metric">{currentMacro.metric}</span>
          </button>

          {/* 3D Die View Mode Switcher */}
          <div className="vlsi-hud__modes">
            {VIEW_MODES.map((mode) => (
              <button
                key={mode.id}
                type="button"
                className={`vlsi-hud__mode-btn ${viewMode === mode.id ? 'vlsi-hud__mode-btn--active' : ''}`}
                onClick={() => {
                  if (autoSync) onToggleAutoSync()
                  onChangeViewMode(mode.id)
                }}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* Silicon Telemetry */}
          <div className="vlsi-hud__telemetry">
            <span>45nm / 90nm</span>
            <span>•</span>
            <span>DRC: 0 Err</span>
            <span>•</span>
            <span>250 MHz</span>
          </div>
        </div>
      )}
    </motion.aside>
  )
}
