import { useState } from 'react'
import { Layout } from './components/Layout'
import { SmartDecisionTimeline } from './components/SmartDecisionTimeline'
import { SmartNegotiation } from './components/SmartNegotiation'
import { ImageToCode } from './components/ImageToCode'
import { RequirementInput } from './components/RequirementInput'
import { PRDEditor } from './components/PRDEditor'

function App() {
  const [activeTab, setActiveTab] = useState<'requirement' | 'prd' | 'timeline' | 'negotiation' | 'img2code'>('requirement')

  const renderContent = () => {
    switch (activeTab) {
      case 'requirement':
        return <RequirementInput />
      case 'prd':
        return <PRDEditor />
      case 'timeline':
        return <SmartDecisionTimeline />
      case 'negotiation':
        return <SmartNegotiation />
      case 'img2code':
        return <ImageToCode />
      default:
        return <RequirementInput />
    }
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  )
}

export default App
