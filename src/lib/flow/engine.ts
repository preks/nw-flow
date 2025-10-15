import { t } from '@/lib/translations'
import { employees, roles, flows as initialFlows } from '@/data/mockData'
import type { Flow, FlowStep, NewRegulationRequest, RoleChangeRequest } from '@/types'
import { createFlowSteps } from './definitions'

export class FlowEngine {
  private static instance: FlowEngine
  private flows: Flow[] = []

  constructor() {
    // Initialize with existing flows from mockData
    this.flows = [...initialFlows]
  }

  static getInstance(): FlowEngine {
    if (!FlowEngine.instance) {
      FlowEngine.instance = new FlowEngine()
    }
    return FlowEngine.instance
  }

  getAllFlows(): Flow[] {
    return this.flows
  }

  createRoleChangeFlow(request: RoleChangeRequest): Flow {
    const employee = employees.find(emp => emp.id === request.employeeId)
    if (!employee) throw new Error('Employee not found')

    // Handle both toRoleId and toRole
    const toRole = request.toRole || roles.find(r => r.id === request.toRoleId)
    const fromRole = request.fromRole || employee.currentRole

    if (!toRole) throw new Error('Target role not found')

    const assignees = {
      'HR': 'emp-14', // Eva Zimmermann
      'Compliance': 'emp-6', // Maria Huber
      'IT': 'emp-5', // Stefan Gruber
      'Manager': employee.managerId || 'emp-1'
    }

    const steps = createFlowSteps('Role_Change', assignees)

    const flow: Flow = {
      id: `flow-${Date.now()}`,
      type: 'Role_Change',
      title: `Rollenwechsel: ${employee.name} → ${toRole.name}`,
      employeeId: request.employeeId,
      employee,
      status: 'Active',
      createdAt: new Date().toISOString(),
      createdBy: request.initiatorId,
      priority: this.calculatePriority({ ...request, toRole, fromRole }),
      steps
    }

    this.flows.push(flow)
    return flow
  }

  createNewRegulationFlow(request: NewRegulationRequest): Flow {
    const ownerEmployee = employees.find(emp => emp.id === request.ownerComplianceUserId)
    if (!ownerEmployee) throw new Error('Owner employee not found')

    const assignees = {
      'Compliance': request.ownerComplianceUserId,
      'System': 'system',
      'Manager': 'emp-1' // Default to main manager
    }

    const steps = createFlowSteps('NewRegulation', assignees)

    const flow: Flow = {
      id: `flow-${Date.now()}`,
      type: 'NewRegulation',
      title: t('flow.new_regulation.title', { title: request.title }),
      employeeId: request.ownerComplianceUserId,
      employee: ownerEmployee,
      status: 'Active',
      createdAt: new Date().toISOString(),
      createdBy: request.ownerComplianceUserId,
      priority: this.calculateRegulationPriority(request),
      steps,
      metadata: {
        regulationId: request.regId,
        policyDocUrl: request.policyDocUrl,
        impactedRoleIds: request.impactedRoleIds,
        goLiveDate: request.goLiveDate
      }
    }

    this.flows.push(flow)
    return flow
  }

  private calculatePriority(request: RoleChangeRequest): 'Low' | 'Medium' | 'High' | 'Critical' {
    // Calculate based on role level change and urgency
    const fromLevel = request.fromRole.level
    const toLevel = request.toRole.level

    const levelHierarchy = ['Junior', 'Senior', 'Lead', 'Manager']
    const fromIndex = levelHierarchy.indexOf(fromLevel)
    const toIndex = levelHierarchy.indexOf(toLevel)

    if (toIndex - fromIndex >= 2) return 'High'
    if (toIndex > fromIndex) return 'Medium'
    return 'Low'
  }

  private calculateRegulationPriority(request: NewRegulationRequest): 'Low' | 'Medium' | 'High' | 'Critical' {
    const goLiveDate = new Date(request.goLiveDate)
    const today = new Date()
    const daysUntilGoLive = Math.ceil((goLiveDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    // Critical if less than 30 days
    if (daysUntilGoLive < 30) return 'Critical'
    // High if less than 60 days or affects many roles
    if (daysUntilGoLive < 60 || request.impactedRoleIds.length > 3) return 'High'
    // Medium if less than 90 days
    if (daysUntilGoLive < 90) return 'Medium'
    return 'Low'
  }

  updateStepStatus(flowId: string, stepId: string, status: string, notes?: string): boolean {
    const flow = this.flows.find(f => f.id === flowId)
    if (!flow) return false

    const step = flow.steps.find(s => s.id === stepId)
    if (!step) return false

    step.status = status
    if (notes) step.notes = notes
    if (status === 'Completed') {
      step.completedAt = new Date().toISOString()
    }

    // Check if all steps are completed
    const allCompleted = flow.steps.every(s => s.status === 'Completed')
    if (allCompleted) {
      flow.status = 'Completed'
    }

    return true
  }

  getFlowById(id: string): Flow | undefined {
    return this.flows.find(f => f.id === id)
  }

  getActiveFlows(): Flow[] {
    return this.flows.filter(f => f.status === 'Active')
  }

  getFlowsByType(type: string): Flow[] {
    return this.flows.filter(f => f.type === type)
  }
}