import { useState, useCallback } from 'react'
import InputPanel from './components/InputPanel'
import ThreatGraph from './components/ThreatGraph'
import FindingsPanel from './components/FindingsPanel'
import SummaryBar from './components/SummaryBar'
import Header from './components/Header'
import axios from 'axios'

const API_BASE = '/api'

export default function App() {
  const [threatModel, setThreatModel] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedNode, setSelectedNode] = useState(null)
  const [selectedPath, setSelectedPath] = useState(null)
  const [showAttackPaths, setShowAttackPaths] = useState(false)
  const [analyzing, setAnalyzing] = useState(false)

  const analyze = useCallback(async (description, context) => {
    setLoading(true)
    setError(null)
    setSelectedNode(null)
    setSelectedPath(null)
    try {
      const { data } = await axios.post(`${API_BASE}/analyze`, { description, context })
      setThreatModel(data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Analysis failed. Check your GITHUB_TOKEN.')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleNodeSelect = useCallback((nodeId) => {
    if (!threatModel) return
    const component = threatModel.components.find(c => c.id === nodeId)
    const threats = threatModel.stride_threats?.filter(t => t.component_id === nodeId) || []
    setSelectedNode({ component, threats })
    setSelectedPath(null)
    setShowAttackPaths(false)
  }, [threatModel])

  const handlePathSelect = useCallback((pathId) => {
    if (!threatModel) return
    const path = threatModel.attack_paths?.find(p => p.id === pathId)
    setSelectedPath(path)
    setSelectedNode(null)
    setShowAttackPaths(true)
  }, [threatModel])

  const handleModelUpdate = useCallback((updatedModel) => {
    setThreatModel(updatedModel)
  }, [])

  const resetAnalysis = () => {
    setThreatModel(null)
    setSelectedNode(null)
    setSelectedPath(null)
    setError(null)
  }

  return (
    <div className="h-screen flex flex-col bg-deco-obsidian overflow-hidden font-sans">
      <Header onReset={threatModel ? resetAnalysis : null} />

      {!threatModel ? (
        <div className="flex-1 flex items-center justify-center p-8 overflow-y-auto">
          <InputPanel onAnalyze={analyze} loading={loading} error={error} />
        </div>
      ) : (
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <div className="flex-1 flex overflow-hidden relative">
            <ThreatGraph
              threatModel={threatModel}
              onNodeSelect={handleNodeSelect}
              selectedNode={selectedNode}
              selectedPath={selectedPath}
              onModelUpdate={handleModelUpdate}
            />
            {/* The FindingsPanel slides in over the right edge */}
            <div className={`absolute top-0 bottom-0 right-0 h-full z-50 flex transition-transform duration-300 ${selectedNode || selectedPath ? 'translate-x-0' : 'translate-x-full'}`}>
              {(selectedNode || selectedPath) && (
                <FindingsPanel
                  selectedNode={selectedNode}
                  selectedPath={selectedPath}
                  allComponents={threatModel.components}
                  onClose={() => { setSelectedNode(null); setSelectedPath(null) }}
                />
              )}
            </div>
          </div>
          <SummaryBar
            summary={threatModel.summary}
            attackPaths={threatModel.attack_paths || []}
            onPathSelect={handlePathSelect}
            selectedPath={selectedPath}
          />
        </div>
      )}
    </div>
  )
}
