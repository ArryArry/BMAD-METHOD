import { useState } from 'react'
import { Layout } from './components/Layout'
import { SmartDecisionTimeline } from './components/SmartDecisionTimeline'
import { SmartNegotiation } from './components/SmartNegotiation'
import { ImageToCode } from './components/ImageToCode'

function App() {
  const [activeTab, setActiveTab] = useState<'timeline' | 'negotiation' | 'img2code'>('timeline')

  const renderContent = () => {
    switch (activeTab) {
      case 'timeline':
        return <SmartDecisionTimeline />
      case 'negotiation':
        return <SmartNegotiation />
      case 'img2code':
        return <ImageToCode />
      default:
        return <SmartDecisionTimeline />
    }
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  )
}

export default App
