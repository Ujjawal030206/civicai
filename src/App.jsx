import { useState } from 'react'
import Landing from './components/Landing'
import RightsNavigator from './modes/RightsNavigator'
import RTIDrafter from './modes/RTIDrafter'
import SchemeEligibility from './modes/SchemeEligibility'
import FormFiller from './modes/FormFiller'

const MODE_COMPONENTS = {
  rights: RightsNavigator,
  rti: RTIDrafter,
  scheme: SchemeEligibility,
  form: FormFiller,
}

export default function App() {
  // Held only in memory for this session - never persisted anywhere.
  const [apiKey, setApiKey] = useState('')
  const [mode, setMode] = useState(null)

  const ModeComponent = mode ? MODE_COMPONENTS[mode] : null

  if (ModeComponent) {
    return (
      <ModeComponent apiKey={apiKey} setApiKey={setApiKey} onBack={() => setMode(null)} />
    )
  }

  return <Landing apiKey={apiKey} setApiKey={setApiKey} onSelectMode={setMode} />
}
