import { useState, useCallback } from 'react'
import Scene from './components/Scene'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import VlsiHud from './components/VlsiHud'
import type { VlsiViewMode } from './data/vlsiChipData'
import './App.css'

function App() {
  const [viewMode, setViewMode] = useState<VlsiViewMode>('assembled')
  const [autoSync, setAutoSync] = useState(true)
  const [activeMacroIndex, setActiveMacroIndex] = useState<number | null>(0)

  const handleToggleAutoSync = useCallback(() => {
    setAutoSync((prev) => !prev)
  }, [])

  return (
    <>
      <Preloader />
      <CustomCursor />
      <Navbar />
      <Scene viewMode={viewMode} activeMacroIndex={activeMacroIndex} />
      <VlsiHud
        viewMode={viewMode}
        autoSync={autoSync}
        activeMacroIndex={activeMacroIndex}
        onChangeViewMode={setViewMode}
        onToggleAutoSync={handleToggleAutoSync}
        onChangeActiveMacro={setActiveMacroIndex}
      />
    </>
  )
}

export default App
