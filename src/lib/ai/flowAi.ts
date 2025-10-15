import { t } from '@/lib/translations'
import { employees, roles, certifications, accessBundles } from '@/data/mockData'
import type { Employee, Role, NewRegulationRequest } from '@/types'

export interface FlowAIAnalysis {
  checklist: string[]
  riskNotes: string[]
  explanations: string[]
  recommendations: string[]
}

export interface RoleChangeChecklist {
  explanation: string
  items: Array<{
    step: string
    description: string
    owner: string
    dueHours?: number
  }>
}

export interface RiskNote {
  category: string
  note: string
  severity: 'low' | 'medium' | 'high'
}

export interface NewRegulationAIAnalysis extends FlowAIAnalysis {
  impactedEmployees: Employee[]
  requiredTraining: string[]
  complianceGaps: string[]
  rolloutTimeline: string[]
}

export class FlowAI {
  static generateRoleChangeChecklist(request: {
    employeeId: string
    toRoleId: string
    effectiveDate: string
  }): RoleChangeChecklist {
    const employee = employees.find(emp => emp.id === request.employeeId)
    const toRole = roles.find(role => role.id === request.toRoleId)
    
    if (!employee || !toRole) {
      return {
        explanation: 'Unvollständige Daten für Checklisten-Generierung',
        items: []
      }
    }

    const analysis = this.analyzeRoleChange(employee, employee.currentRole, toRole)
    
    return {
      explanation: `Automatisch generierte Checkliste für den Rollenwechsel von ${employee.name} zu ${toRole.name}. Basierend auf Zertifizierungsanforderungen, Zugriffsrechten und Compliance-Bestimmungen.`,
      items: [
        {
          step: 'HR Position & Budget-Validierung',
          description: `Position für ${toRole.name} verfügbar und Gehaltsband-Ausrichtung für Mitarbeiter prüfen`,
          owner: 'HR',
          dueHours: 24
        },
        {
          step: 'Compliance Zertifizierungs-Überprüfung',
          description: `Zertifizierungsanforderungen überprüfen und Mitarbeiterqualifikationen für ${toRole.name} validieren`,
          owner: 'Compliance',
          dueHours: 16
        },
        {
          step: 'Aktuelle Rollenzugriffe widerrufen',
          description: `Aktuelle Systemzugriffsrechte und Berechtigungen von ${employee.currentRole.name} widerrufen`,
          owner: 'IT',
          dueHours: 8
        },
        {
          step: 'Neue Rollenzugriffe bereitstellen',
          description: `Neue Systemzugriffsrechte und Berechtigungen für ${toRole.name} bereitstellen`,
          owner: 'IT',
          dueHours: 8
        },
        {
          step: 'Manager-Genehmigung',
          description: 'Finale Genehmigung durch den direkten Vorgesetzten',
          owner: 'Manager',
          dueHours: 48
        }
      ]
    }
  }

  static generateRiskNotes(request: {
    employeeId: string
    toRoleId: string
  }): RiskNote[] {
    const employee = employees.find(emp => emp.id === request.employeeId)
    const toRole = roles.find(role => role.id === request.toRoleId)
    
    if (!employee || !toRole) {
      return []
    }

    const analysis = this.analyzeRoleChange(employee, employee.currentRole, toRole)
    const risks: RiskNote[] = []

    // Check certification gaps
    const missingCerts = toRole.requiredCertifications.filter(certId => 
      !employee.certifications.some(cert => cert.id === certId)
    )

    if (missingCerts.length > 0) {
      risks.push({
        category: 'Zertifizierung',
        note: `${missingCerts.length} erforderliche Zertifizierung(en) fehlen für diese Rolle`,
        severity: missingCerts.length > 2 ? 'high' : 'medium'
      })
    }

    // Check access rights changes
    const newAccessBundles = toRole.accessBundles.filter(bundleId =>
      !employee.currentRole.accessBundles.includes(bundleId)
    )

    if (newAccessBundles.length > 0) {
      risks.push({
        category: 'Sicherheit',
        note: 'Neue Systemzugriffsrechte erfordern Sicherheitsüberprüfung',
        severity: 'medium'
      })
    }

    // Check salary band increase
    const salaryIncrease = toRole.salaryBandMin - employee.currentRole.salaryBandMax
    if (salaryIncrease > 10000) {
      risks.push({
        category: 'Budget',
        note: 'Erhebliche Gehaltserhöhung erfordert Budget-Genehmigung',
        severity: 'medium'
      })
    }

    return risks
  }

  static analyzeRoleChange(employee: Employee, fromRole: Role, toRole: Role): FlowAIAnalysis {
    const checklist = [
      t('ai.role_change.verify_position_availability'),
      t('ai.role_change.check_certifications'),
      t('ai.role_change.update_access_rights'),
      t('ai.role_change.assign_training'),
      t('ai.role_change.manager_approval')
    ]

    const riskNotes = []
    const explanations = []
    const recommendations = []

    // Check certification gaps
    const missingCerts = toRole.requiredCertifications.filter(certId => 
      !employee.certifications.some(cert => cert.id === certId)
    )

    if (missingCerts.length > 0) {
      riskNotes.push(t('ai.role_change.missing_certifications', { count: missingCerts.length }))
      recommendations.push(t('ai.role_change.recommend_cert_training'))
    }

    // Check salary band
    const salaryIncrease = toRole.salaryBandMin - fromRole.salaryBandMax
    if (salaryIncrease > 0) {
      explanations.push(t('ai.role_change.salary_increase', { amount: salaryIncrease }))
    }

    // Check access rights
    const newAccessBundles = toRole.accessBundles.filter(bundleId =>
      !fromRole.accessBundles.includes(bundleId)
    )

    if (newAccessBundles.length > 0) {
      explanations.push(t('ai.role_change.new_access_rights', { count: newAccessBundles.length }))
      riskNotes.push(t('ai.role_change.security_review_required'))
    }

    return {
      checklist,
      riskNotes,
      explanations,
      recommendations
    }
  }

  static analyzeNewRegulation(request: NewRegulationRequest): NewRegulationAIAnalysis {
    // Find impacted employees based on roles
    const impactedEmployees = employees.filter(emp => 
      request.impactedRoleIds.includes(emp.currentRole.id)
    )

    const checklist = [
      t('ai.regulation.publish_policy_documents'),
      t('ai.regulation.map_compliance_controls'),
      t('ai.regulation.assign_training_courses'),
      t('ai.regulation.schedule_manager_briefings'),
      t('ai.regulation.collect_attestations'),
      t('ai.regulation.generate_audit_pack')
    ]

    const riskNotes = []
    const explanations = []
    const recommendations = []
    const requiredTraining = []
    const complianceGaps = []
    const rolloutTimeline = []

    // Analyze go-live timeline
    const goLiveDate = new Date(request.goLiveDate)
    const today = new Date()
    const daysUntilGoLive = Math.ceil((goLiveDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    if (daysUntilGoLive < 30) {
      riskNotes.push(t('ai.regulation.tight_timeline_risk', { days: daysUntilGoLive }))
      recommendations.push(t('ai.regulation.recommend_expedited_training'))
    }

    // Analyze impacted roles and required training
    const impactedRoleNames = request.impactedRoleIds.map(roleId => {
      const role = roles.find(r => r.id === roleId)
      return role?.name || roleId
    })

    explanations.push(t('ai.regulation.impacted_roles', { 
      count: impactedEmployees.length,
      roles: impactedRoleNames.join(', ')
    }))

    // Determine required training based on regulation type
    if (request.title.toLowerCase().includes('esg')) {
      requiredTraining.push(
        t('ai.regulation.esg_fundamentals_training'),
        t('ai.regulation.disclosure_requirements_training'),
        t('ai.regulation.risk_assessment_training')
      )
    }

    if (request.title.toLowerCase().includes('dora')) {
      requiredTraining.push(
        t('ai.regulation.operational_resilience_training'),
        t('ai.regulation.incident_reporting_training'),
        t('ai.regulation.third_party_risk_training')
      )
    }

    // Check for compliance gaps
    const employeesWithExpiredCerts = impactedEmployees.filter(emp =>
      emp.certifications.some(cert => cert.status === 'Expired' || cert.status === 'Expiring_Soon')
    )

    if (employeesWithExpiredCerts.length > 0) {
      complianceGaps.push(t('ai.regulation.expired_certifications_gap', { 
        count: employeesWithExpiredCerts.length 
      }))
      recommendations.push(t('ai.regulation.recommend_cert_renewal'))
    }

    // Generate rollout timeline
    rolloutTimeline.push(
      t('ai.regulation.timeline_policy_update', { days: 2 }),
      t('ai.regulation.timeline_training_assignment', { days: 1 }),
      t('ai.regulation.timeline_manager_briefings', { days: 7 }),
      t('ai.regulation.timeline_attestation_collection', { days: 14 }),
      t('ai.regulation.timeline_audit_preparation', { days: 3 })
    )

    // Risk assessment based on employee count and timeline
    if (impactedEmployees.length > 50) {
      riskNotes.push(t('ai.regulation.large_rollout_risk'))
      recommendations.push(t('ai.regulation.recommend_phased_approach'))
    }

    return {
      checklist,
      riskNotes,
      explanations,
      recommendations,
      impactedEmployees,
      requiredTraining,
      complianceGaps,
      rolloutTimeline
    }
  }

  static generateStepExplanation(stepTitle: string, flowType: string): string {
    const key = `ai.${flowType.toLowerCase()}.step_${stepTitle.toLowerCase().replace(/\s+/g, '_')}`
    return t(key, stepTitle) // Fallback to step title if translation not found
  }

  static assessRiskLevel(flow: any): 'Low' | 'Medium' | 'High' | 'Critical' {
    let riskScore = 0

    // Base risk on priority
    if (flow.priority === 'Critical') riskScore += 4
    else if (flow.priority === 'High') riskScore += 3
    else if (flow.priority === 'Medium') riskScore += 2
    else riskScore += 1

    // Add risk for overdue steps
    const overdueSteps = flow.steps.filter((step: any) => 
      step.status !== 'Completed' && new Date(step.dueDate) < new Date()
    )
    riskScore += overdueSteps.length

    // Add risk for complex flows
    if (flow.steps.length > 5) riskScore += 1
    if (flow.type === 'NewRegulation') riskScore += 1

    if (riskScore >= 6) return 'Critical'
    if (riskScore >= 4) return 'High'
    if (riskScore >= 2) return 'Medium'
    return 'Low'
  }
}