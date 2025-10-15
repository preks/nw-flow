import { useState, useEffect } from 'react'
import { FlowService } from '@/services/flowService'
import { FlowAI } from '@/lib/ai/flowAi'
import { FlowEngine } from '@/lib/flow/engine'
import type { Flow } from '@/types'

export function useFlow() {
  const flowEngine = FlowEngine.getInstance()
  const [flowData, setFlowData] = useState<Flow[]>(flowEngine.getAllFlows())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Refresh flows from engine periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setFlowData(flowEngine.getAllFlows())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const getFlowById = (id: string) => {
    return flowData.find(flow => flow.id === id)
  }

  const getFlowsByEmployee = (employeeId: string) => {
    return flowData.filter(flow => flow.employeeId === employeeId)
  }

  const getFlowsByType = (type: string) => {
    return flowData.filter(flow => flow.type === type)
  }

  const getActiveFlows = () => {
    return flowData.filter(flow => flow.status === 'Active')
  }

  const updateFlowStatus = (flowId: string, status: string) => {
    setFlowData(prev => 
      prev.map(flow => 
        flow.id === flowId 
          ? { ...flow, status } 
          : flow
      )
    )
  }

  const updateStepStatus = (flowId: string, stepId: string, status: string) => {
    setFlowData(prev => 
      prev.map(flow => 
        flow.id === flowId 
          ? {
              ...flow,
              steps: flow.steps.map(step => 
                step.id === stepId 
                  ? { ...step, status, completedAt: status === 'Completed' ? new Date().toISOString() : undefined }
                  : step
              )
            }
          : flow
      )
    )
  }

  return {
    flows: flowData,
    loading,
    error,
    getFlowById,
    getFlowsByEmployee,
    getFlowsByType,
    getActiveFlows,
    updateFlowStatus,
    updateStepStatus
  }
}

export function useStartRoleChangeFlow() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const startFlow = async (request: any) => {
    setLoading(true)
    setError(null)
    try {
      const result = await FlowService.startRoleChangeFlow(request)
      return result
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start flow')
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { startFlow, loading, error }
}

export function useAiChecklist() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateChecklist = async (request: any) => {
    setLoading(true)
    setError(null)
    try {
      const items = FlowAI.generateRoleChangeChecklist(request)
      return items
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate checklist')
      return null
    } finally {
      setLoading(false)
    }
  }

  return { generateChecklist, loading, error }
}

export function useRiskNotes() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateRiskNotes = async (request: any) => {
    setLoading(true)
    setError(null)
    try {
      const notes = FlowAI.generateRiskNotes(request)
      return notes
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate risk notes')
      return []
    } finally {
      setLoading(false)
    }
  }

  return { generateRiskNotes, loading, error }
}

export function useStartNewRegulationFlow() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const startFlow = async (request: any) => {
    setLoading(true)
    setError(null)
    try {
      const result = await FlowService.startNewRegulationFlow(request)
      return result
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start regulation flow')
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { startFlow, loading, error }
}

export function useAiRegulationChecklist() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateChecklist = async (request: any) => {
    setLoading(true)
    setError(null)
    try {
      const analysis = FlowAI.analyzeNewRegulation(request)
      return analysis.checklist.map((item, index) => ({
        id: `reg-item-${index}`,
        text: item,
        completed: false
      }))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate regulation checklist')
      return []
    } finally {
      setLoading(false)
    }
  }

  return { generateChecklist, loading, error }
}

export function useRegulationRiskNotes() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateRiskNotes = async (request: any) => {
    setLoading(true)
    setError(null)
    try {
      const analysis = FlowAI.analyzeNewRegulation(request)
      return analysis.riskNotes
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate regulation risk notes')
      return []
    } finally {
      setLoading(false)
    }
  }

  return { generateRiskNotes, loading, error }
}