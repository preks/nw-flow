import { employees, roles, flows, auditLogs, certifications } from '@/data/mockData'
import { Employee, Flow, AuditLog, AIRecommendation } from '@/types'

export const employeeService = {
  // Get all employees
  getAllEmployees: async (): Promise<Employee[]> => {
    await new Promise(resolve => setTimeout(resolve, 300)) // Simulate API delay
    return employees
  },

  // Get employee by ID
  getEmployeeById: async (id: string): Promise<Employee | undefined> => {
    await new Promise(resolve => setTimeout(resolve, 200))
    return employees.find(emp => emp.id === id)
  },

  // Search employees
  searchEmployees: async (query: string, filters?: {
    branch?: string
    department?: string
    role?: string
    status?: string
  }): Promise<Employee[]> => {
    await new Promise(resolve => setTimeout(resolve, 250))
    
    let filtered = employees
    
    if (query) {
      const lowerQuery = query.toLowerCase()
      filtered = filtered.filter(emp => 
        emp.name.toLowerCase().includes(lowerQuery) ||
        emp.email.toLowerCase().includes(lowerQuery) ||
        emp.currentRole.name.toLowerCase().includes(lowerQuery)
      )
    }
    
    if (filters?.branch) {
      filtered = filtered.filter(emp => emp.branch === filters.branch)
    }
    
    if (filters?.department) {
      filtered = filtered.filter(emp => emp.department === filters.department)
    }
    
    if (filters?.role) {
      filtered = filtered.filter(emp => emp.currentRole.id === filters.role)
    }
    
    if (filters?.status) {
      filtered = filtered.filter(emp => emp.status === filters.status)
    }
    
    return filtered
  },

  // Get employees by manager
  getTeamMembers: async (managerId: string): Promise<Employee[]> => {
    await new Promise(resolve => setTimeout(resolve, 200))
    return employees.filter(emp => emp.managerId === managerId)
  },

  // Get employee flows
  getEmployeeFlows: async (employeeId: string): Promise<Flow[]> => {
    await new Promise(resolve => setTimeout(resolve, 200))
    return flows.filter(flow => flow.employeeId === employeeId)
  },

  // Get employee audit logs
  getEmployeeAuditLogs: async (employeeId: string): Promise<AuditLog[]> => {
    await new Promise(resolve => setTimeout(resolve, 200))
    return auditLogs.filter(log => log.entityId === employeeId)
  },

  // Update employee
  updateEmployee: async (id: string, updates: Partial<Employee>): Promise<Employee> => {
    await new Promise(resolve => setTimeout(resolve, 400))
    
    const employeeIndex = employees.findIndex(emp => emp.id === id)
    if (employeeIndex === -1) {
      throw new Error('Employee not found')
    }
    
    employees[employeeIndex] = { ...employees[employeeIndex], ...updates }
    return employees[employeeIndex]
  },

  // Get expiring certifications
  getExpiringCertifications: async (daysAhead: number = 30): Promise<Array<{
    employee: Employee
    certification: typeof certifications[0]
    daysUntilExpiry: number
  }>> => {
    await new Promise(resolve => setTimeout(resolve, 300))
    
    const today = new Date()
    const futureDate = new Date(today.getTime() + daysAhead * 24 * 60 * 60 * 1000)
    
    const expiring: Array<{
      employee: Employee
      certification: typeof certifications[0]
      daysUntilExpiry: number
    }> = []
    
    employees.forEach(emp => {
      emp.certifications.forEach(cert => {
        const expiryDate = new Date(cert.validUntil)
        if (expiryDate <= futureDate && expiryDate >= today) {
          const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
          expiring.push({
            employee: emp,
            certification: cert,
            daysUntilExpiry
          })
        }
      })
    })
    
    return expiring.sort((a, b) => a.daysUntilExpiry - b.daysUntilExpiry)
  }
}

export const aiFlowAgent = {
  // Get AI recommendations for employee
  getEmployeeRecommendations: async (employeeId: string): Promise<AIRecommendation[]> => {
    await new Promise(resolve => setTimeout(resolve, 600)) // Simulate AI processing
    
    const employee = employees.find(emp => emp.id === employeeId)
    if (!employee) return []
    
    const recommendations: AIRecommendation[] = []
    
    // Check for expiring certifications
    const expiringSoon = employee.certifications.filter(cert => {
      const daysUntilExpiry = Math.ceil((new Date(cert.validUntil).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
      return daysUntilExpiry <= 30 && daysUntilExpiry > 0
    })
    
    if (expiringSoon.length > 0) {
      recommendations.push({
        id: `rec-cert-${employeeId}`,
        type: 'compliance_alert',
        title: 'Certification Renewal Required',
        description: `${expiringSoon.length} certification(s) expiring soon. Immediate action required to maintain compliance.`,
        confidence: 0.95,
        priority: 'High',
        actionRequired: true
      })
    }
    
    // Check for role advancement opportunities
    if (employee.currentRole.level === 'Junior') {
      recommendations.push({
        id: `rec-advance-${employeeId}`,
        type: 'process_optimization',
        title: 'Role Advancement Opportunity',
        description: 'Employee meets criteria for senior role consideration based on tenure and certification status.',
        confidence: 0.78,
        priority: 'Medium',
        actionRequired: false
      })
    }
    
    // Risk assessment for high-access roles
    if (employee.accessRights.some(access => access.riskLevel === 'High' || access.riskLevel === 'Critical')) {
      recommendations.push({
        id: `rec-risk-${employeeId}`,
        type: 'risk_assessment',
        title: 'Enhanced Security Review',
        description: 'Employee has high-risk system access. Recommend quarterly security assessment.',
        confidence: 0.85,
        priority: 'Medium',
        actionRequired: false
      })
    }
    
    return recommendations
  },

  // Explain flow step requirements
  explainFlowStep: async (flowId: string, stepId: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 400))
    
    const flow = flows.find(f => f.id === flowId)
    const step = flow?.steps.find(s => s.id === stepId)
    
    if (!step) return 'Step information not found.'
    
    const explanations: Record<string, string> = {
      'Position Availability Check': 'This step ensures organizational structure integrity by verifying budget allocation and headcount availability. HR reviews current staffing levels, salary band alignment, and departmental capacity before approving role changes.',
      
      'Certification Verification': 'Regulatory compliance requires specific certifications for banking roles. This automated check cross-references employee qualifications against role requirements, identifying any gaps that must be addressed before role transition.',
      
      'Access Rights Update': 'Security protocols mandate precise access control. IT systems automatically revoke unnecessary permissions and provision required access based on role matrices, ensuring least-privilege principles are maintained.',
      
      'Training Assignment': 'Knowledge transfer is critical for role success. The system assigns mandatory training modules specific to new responsibilities, tracking completion rates and competency assessments.',
      
      'Final Approval': 'Management oversight ensures strategic alignment. The direct supervisor reviews all prerequisites and provides final authorization, creating an audit trail for regulatory compliance.'
    }
    
    return explanations[step.title] || `This step handles ${step.description.toLowerCase()} as part of the automated workflow process. The AI system monitors progress and can escalate if SLA thresholds are exceeded.`
  },

  // Generate compliance explanation
  generateComplianceExplanation: async (employeeId: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const employee = employees.find(emp => emp.id === employeeId)
    if (!employee) return 'Employee not found.'
    
    const activeFlows = flows.filter(f => f.employeeId === employeeId && f.status === 'Active').length
    const validCerts = employee.certifications.filter(c => c.status === 'Valid').length
    const totalCerts = employee.certifications.length
    const riskLevel = employee.accessRights.reduce((max, access) => {
      const levels = { 'Low': 1, 'Medium': 2, 'High': 3, 'Critical': 4 }
      return Math.max(max, levels[access.riskLevel] || 0)
    }, 0)
    
    let explanation = `**Compliance Status for ${employee.name}:**\n\n`
    explanation += `• **Role:** ${employee.currentRole.name} (${employee.currentRole.level} level)\n`
    explanation += `• **Certification Coverage:** ${validCerts}/${totalCerts} certifications valid\n`
    explanation += `• **Access Risk Level:** ${['', 'Low', 'Medium', 'High', 'Critical'][riskLevel]}\n`
    explanation += `• **Active Workflows:** ${activeFlows} ongoing processes\n\n`
    
    if (validCerts < totalCerts) {
      explanation += `⚠️ **Action Required:** Certification gaps detected. Immediate renewal necessary for continued role compliance.\n\n`
    }
    
    if (activeFlows > 0) {
      explanation += `📋 **Process Status:** Employee currently involved in ${activeFlows} active workflow(s). Monitor for completion within SLA timelines.\n\n`
    }
    
    explanation += `**AI Risk Assessment:** Based on current parameters, employee maintains ${validCerts === totalCerts ? 'full' : 'partial'} compliance status with banking regulations.`
    
    return explanation
  }
}