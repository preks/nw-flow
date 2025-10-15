import type { Flow, RoleChangeRequest, NewRegulationRequest } from '@/types'
import { FlowEngine } from '@/lib/flow/engine'
import { t } from '@/lib/translations'
import { flows as mockFlows } from '@/data/mockData'

// Local storage key
const FLOWS_STORAGE_KEY = 'nw_flows_local_storage'
const FLOWS_INITIALIZED_KEY = 'nw_flows_initialized'

export class FlowService {
  private static instance: FlowService
  private flowEngine: FlowEngine

  constructor() {
    this.flowEngine = FlowEngine.getInstance()
    this.initializeWithMockData()
  }

  static getInstance(): FlowService {
    if (!FlowService.instance) {
      FlowService.instance = new FlowService()
    }
    return FlowService.instance
  }

  // Initialize localStorage with mock data if empty
  private initializeWithMockData(): void {
    const initialized = localStorage.getItem(FLOWS_INITIALIZED_KEY)
    if (!initialized) {
      console.log('Initializing flows with mock data...')
      this.saveLocalFlows(mockFlows)
      localStorage.setItem(FLOWS_INITIALIZED_KEY, 'true')
    }
  }

  // Local storage helpers
  private getLocalFlows(): any[] {
    try {
      const stored = localStorage.getItem(FLOWS_STORAGE_KEY)
      if (!stored) {
        // Fallback to mock data if nothing in storage
        return mockFlows
      }
      return JSON.parse(stored)
    } catch (error) {
      console.error('Failed to read flows from localStorage:', error)
      return mockFlows
    }
  }

  private saveLocalFlows(flows: any[]): void {
    try {
      localStorage.setItem(FLOWS_STORAGE_KEY, JSON.stringify(flows))
    } catch (error) {
      console.error('Failed to save flows to localStorage:', error)
    }
  }

  private generateId(): string {
    return `flow-${Date.now()}-${Math.random().toString(36).substring(7)}`
  }

  async getAllFlows(): Promise<Flow[]> {
    const flows = this.getLocalFlows()
    return flows.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async getFlowById(id: string): Promise<Flow | null> {
    const flows = this.getLocalFlows()
    return flows.find(f => f.id === id) || null
  }

  async getFlowsByEmployee(employeeId: string): Promise<Flow[]> {
    const flows = this.getLocalFlows()
    return flows.filter(f => f.employeeId === employeeId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async getFlowsByType(type: string): Promise<Flow[]> {
    const flows = this.getLocalFlows()
    return flows.filter(f => f.type === type)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async createRoleChangeFlow(request: RoleChangeRequest): Promise<Flow> {
    try {
      const flow = this.flowEngine.createRoleChangeFlow(request)
      const flowId = this.generateId()
      const now = new Date().toISOString()

      const flowData = {
        id: flowId,
        title: flow.title,
        type: flow.type,
        status: flow.status,
        priority: flow.priority,
        employeeId: request.employeeId,
        employee: flow.employee,
        createdAt: now,
        createdBy: 'emp-1',
        updatedAt: now,
        completedAt: null,
        steps: flow.steps.map((step, index) => ({
          id: `${flowId}-step-${index + 1}`,
          title: step.title,
          description: step.description,
          assignedTo: step.assignedTo,
          assignedToName: step.assignedToName || step.assignedTo,
          status: index === 0 ? 'In_Progress' : step.status, // First step automatically starts
          dueDate: step.dueDate,
          completedAt: null,
          notes: step.notes,
          order: index + 1
        })),
        events: [{
          id: `${flowId}-event-1`,
          timestamp: now,
          user: 'Michael Weber',
          description: `Flow erstellt: ${flow.title}`
        }, {
          id: `${flowId}-event-2`,
          timestamp: now,
          user: 'Michael Weber',
          description: `Erster Schritt automatisch gestartet`
        }],
        aiInsights: []
      }

      const flows = this.getLocalFlows()
      flows.push(flowData)
      this.saveLocalFlows(flows)

      return flowData as any
    } catch (error) {
      throw new Error(`Failed to create role change flow: ${error}`)
    }
  }

  async createNewRegulationFlow(request: NewRegulationRequest): Promise<Flow> {
    try {
      const flow = this.flowEngine.createNewRegulationFlow(request)
      const flowId = this.generateId()
      const now = new Date().toISOString()

      const flowData = {
        id: flowId,
        title: flow.title,
        type: flow.type,
        status: flow.status,
        priority: flow.priority,
        employeeId: null,
        employee: null,
        createdAt: now,
        createdBy: 'emp-1',
        updatedAt: now,
        completedAt: null,
        steps: flow.steps.map((step, index) => ({
          id: `${flowId}-step-${index + 1}`,
          title: step.title,
          description: step.description,
          assignedTo: step.assignedTo,
          assignedToName: step.assignedToName || step.assignedTo,
          status: index === 0 ? 'In_Progress' : step.status, // First step automatically starts
          dueDate: step.dueDate,
          completedAt: null,
          notes: step.notes,
          order: index + 1
        })),
        events: [{
          id: `${flowId}-event-1`,
          timestamp: now,
          user: 'Michael Weber',
          description: `Flow erstellt: ${flow.title}`
        }, {
          id: `${flowId}-event-2`,
          timestamp: now,
          user: 'Michael Weber',
          description: `Erster Schritt automatisch gestartet`
        }],
        aiInsights: []
      }

      const flows = this.getLocalFlows()
      flows.push(flowData)
      this.saveLocalFlows(flows)

      return flowData as any
    } catch (error) {
      throw new Error(`Failed to create regulation flow: ${error}`)
    }
  }

  static async startRoleChangeFlow(request: RoleChangeRequest): Promise<{ flowInstance: Flow }> {
    const service = FlowService.getInstance()
    const flow = await service.createRoleChangeFlow(request)
    return { flowInstance: flow }
  }

  static async startNewRegulationFlow(request: NewRegulationRequest): Promise<{ flowInstance: Flow }> {
    const service = FlowService.getInstance()
    const flow = await service.createNewRegulationFlow(request)
    return { flowInstance: flow }
  }

  async updateFlowStatus(flowId: string, status: string): Promise<boolean> {
    try {
      const flows = this.getLocalFlows()
      const flowIndex = flows.findIndex(f => f.id === flowId)
      
      if (flowIndex === -1) return false

      flows[flowIndex].status = status
      flows[flowIndex].updatedAt = new Date().toISOString()
      if (status === 'Completed') {
        flows[flowIndex].completedAt = new Date().toISOString()
      }

      // Add event
      flows[flowIndex].events = flows[flowIndex].events || []
      flows[flowIndex].events.push({
        id: `${flowId}-event-${flows[flowIndex].events.length + 1}`,
        timestamp: new Date().toISOString(),
        user: 'Michael Weber',
        description: `Flow-Status geändert zu ${status}`
      })

      this.saveLocalFlows(flows)
      return true
    } catch (error) {
      console.error('Error updating flow status:', error)
      return false
    }
  }

  async updateStepStatus(flowId: string, stepId: string, status: string, notes?: string): Promise<boolean> {
    try {
      const flows = this.getLocalFlows()
      const flowIndex = flows.findIndex(f => f.id === flowId)
      
      if (flowIndex === -1) return false

      const flow = flows[flowIndex]
      const stepIndex = flow.steps.findIndex((s: any) => s.id === stepId)
      
      if (stepIndex === -1) return false

      flow.steps[stepIndex].status = status
      if (status === 'Completed') {
        flow.steps[stepIndex].completedAt = new Date().toISOString()
      }
      if (notes) {
        flow.steps[stepIndex].notes = notes
      }

      flow.updatedAt = new Date().toISOString()
      
      // Add event
      flow.events = flow.events || []
      flow.events.push({
        id: `${flowId}-event-${flow.events.length + 1}`,
        timestamp: new Date().toISOString(),
        user: 'Michael Weber',
        description: notes || `Schritt-Status geändert zu ${status}`
      })

      flows[flowIndex] = flow
      this.saveLocalFlows(flows)

      return true
    } catch (error) {
      console.error('Error updating step status:', error)
      return false
    }
  }

  async getActiveFlows(): Promise<Flow[]> {
    const flows = this.getLocalFlows()
    return flows.filter(f => f.status === 'Active')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async getCompletedFlows(): Promise<Flow[]> {
    const flows = this.getLocalFlows()
    return flows.filter(f => f.status === 'Completed')
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async searchFlows(query: string): Promise<Flow[]> {
    const flows = this.getLocalFlows()
    const lowerQuery = query.toLowerCase()
    return flows.filter(f => 
      f.title.toLowerCase().includes(lowerQuery) ||
      f.employee?.name?.toLowerCase().includes(lowerQuery) ||
      f.description?.toLowerCase().includes(lowerQuery)
    ).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  }

  async getFlowMetrics() {
    const flows = this.getLocalFlows()
    return {
      total: flows.length,
      active: flows.filter(f => f.status === 'Active').length,
      completed: flows.filter(f => f.status === 'Completed').length,
      paused: flows.filter(f => f.status === 'Paused').length,
      overdue: 0,
      avgCompletionTime: 0
    }
  }
}
