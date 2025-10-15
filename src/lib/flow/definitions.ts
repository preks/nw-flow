import { t } from '@/lib/translations'
import type { FlowDefinition, FlowStep } from '@/types'

interface FlowStepDefinition {
  id: string
  titleKey: string
  descriptionKey: string
  assigneeRole: string
  estimatedHours: number
  order: number
  required: boolean
}

interface FlowDefinitionWithKeys {
  id: string
  nameKey: string
  descriptionKey: string
  category: string
  estimatedDuration: number
  steps: FlowStepDefinition[]
}

const flowDefinitionKeys: Record<string, FlowDefinitionWithKeys> = {
  Role_Change: {
    id: 'Role_Change',
    nameKey: 'flow.role_change.name',
    descriptionKey: 'flow.role_change.description',
    category: 'HR',
    estimatedDuration: 14,
    steps: [
      {
        id: 'position_check',
        titleKey: 'flow.role_change.step_position_check',
        descriptionKey: 'flow.role_change.step_position_check_desc',
        assigneeRole: 'HR',
        estimatedHours: 16,
        order: 1,
        required: true
      },
      {
        id: 'cert_verification',
        titleKey: 'flow.role_change.step_cert_verification',
        descriptionKey: 'flow.role_change.step_cert_verification_desc',
        assigneeRole: 'Compliance',
        estimatedHours: 8,
        order: 2,
        required: true
      },
      {
        id: 'access_update',
        titleKey: 'flow.role_change.step_access_update',
        descriptionKey: 'flow.role_change.step_access_update_desc',
        assigneeRole: 'IT',
        estimatedHours: 4,
        order: 3,
        required: true
      },
      {
        id: 'training_assignment',
        titleKey: 'flow.role_change.step_training_assignment',
        descriptionKey: 'flow.role_change.step_training_assignment_desc',
        assigneeRole: 'HR',
        estimatedHours: 2,
        order: 4,
        required: true
      },
      {
        id: 'final_approval',
        titleKey: 'flow.role_change.step_final_approval',
        descriptionKey: 'flow.role_change.step_final_approval_desc',
        assigneeRole: 'Manager',
        estimatedHours: 1,
        order: 5,
        required: true
      }
    ]
  },

  NewRegulation: {
    id: 'NewRegulation',
    nameKey: 'flow.new_regulation.name',
    descriptionKey: 'flow.new_regulation.description',
    category: 'Compliance',
    estimatedDuration: 21,
    steps: [
      {
        id: 'compliance_policy_update',
        titleKey: 'flow.new_regulation.step_policy_update',
        descriptionKey: 'flow.new_regulation.step_policy_update_desc',
        assigneeRole: 'Compliance',
        estimatedHours: 16,
        order: 1,
        required: true
      },
      {
        id: 'training_rollout',
        titleKey: 'flow.new_regulation.step_training_rollout',
        descriptionKey: 'flow.new_regulation.step_training_rollout_desc',
        assigneeRole: 'System',
        estimatedHours: 8,
        order: 2,
        required: true
      },
      {
        id: 'manager_acknowledgment',
        titleKey: 'flow.new_regulation.step_manager_ack',
        descriptionKey: 'flow.new_regulation.step_manager_ack_desc',
        assigneeRole: 'Manager',
        estimatedHours: 8,
        order: 3,
        required: true
      },
      {
        id: 'audit_proof',
        titleKey: 'flow.new_regulation.step_audit_proof',
        descriptionKey: 'flow.new_regulation.step_audit_proof_desc',
        assigneeRole: 'System',
        estimatedHours: 1,
        order: 4,
        required: true
      }
    ]
  },

  Certification_Renewal: {
    id: 'Certification_Renewal',
    nameKey: 'flow.cert_renewal.name',
    descriptionKey: 'flow.cert_renewal.description',
    category: 'Compliance',
    estimatedDuration: 7,
    steps: [
      {
        id: 'training_schedule',
        titleKey: 'flow.cert_renewal.step_training_schedule',
        descriptionKey: 'flow.cert_renewal.step_training_schedule_desc',
        assigneeRole: 'HR',
        estimatedHours: 4,
        order: 1,
        required: true
      },
      {
        id: 'examination_booking',
        titleKey: 'flow.cert_renewal.step_exam_booking',
        descriptionKey: 'flow.cert_renewal.step_exam_booking_desc',
        assigneeRole: 'Compliance',
        estimatedHours: 2,
        order: 2,
        required: true
      }
    ]
  },

  Onboarding: {
    id: 'Onboarding',
    nameKey: 'flow.onboarding.name',
    descriptionKey: 'flow.onboarding.description',
    category: 'HR',
    estimatedDuration: 10,
    steps: [
      {
        id: 'it_setup',
        titleKey: 'flow.onboarding.step_it_setup',
        descriptionKey: 'flow.onboarding.step_it_setup_desc',
        assigneeRole: 'IT',
        estimatedHours: 4,
        order: 1,
        required: true
      },
      {
        id: 'initial_training',
        titleKey: 'flow.onboarding.step_initial_training',
        descriptionKey: 'flow.onboarding.step_initial_training_desc',
        assigneeRole: 'HR',
        estimatedHours: 16,
        order: 2,
        required: true
      },
      {
        id: 'buddy_assignment',
        titleKey: 'flow.onboarding.step_buddy_assignment',
        descriptionKey: 'flow.onboarding.step_buddy_assignment_desc',
        assigneeRole: 'Manager',
        estimatedHours: 1,
        order: 3,
        required: true
      }
    ]
  }
}

export const flowDefinitions: Record<string, FlowDefinition> = Object.fromEntries(
  Object.entries(flowDefinitionKeys).map(([key, defWithKeys]) => [
    key,
    {
      id: defWithKeys.id,
      name: t(defWithKeys.nameKey),
      description: t(defWithKeys.descriptionKey),
      category: defWithKeys.category,
      estimatedDuration: defWithKeys.estimatedDuration,
      steps: defWithKeys.steps.map(stepDef => ({
        id: stepDef.id,
        title: t(stepDef.titleKey),
        description: t(stepDef.descriptionKey),
        assigneeRole: stepDef.assigneeRole,
        estimatedHours: stepDef.estimatedHours,
        order: stepDef.order,
        required: stepDef.required
      }))
    }
  ])
)

export function getFlowDefinition(flowType: string): FlowDefinition | undefined {
  return flowDefinitions[flowType]
}

export function getFlowDefinitionKeys(flowType: string): FlowDefinitionWithKeys | undefined {
  return flowDefinitionKeys[flowType]
}

export function createFlowSteps(flowType: string, assignees: Record<string, string>): FlowStep[] {
  const defKeys = flowDefinitionKeys[flowType]
  if (!defKeys) return []

  return defKeys.steps.map(stepDef => ({
    id: `step-${Date.now()}-${stepDef.order}`,
    title: t(stepDef.titleKey),
    titleKey: stepDef.titleKey,
    description: t(stepDef.descriptionKey),
    descriptionKey: stepDef.descriptionKey,
    assignedTo: assignees[stepDef.assigneeRole] || 'system',
    assignedToName: assignees[stepDef.assigneeRole] || 'System',
    status: 'Pending',
    dueDate: new Date(Date.now() + stepDef.estimatedHours * 60 * 60 * 1000).toISOString(),
    order: stepDef.order
  }))
}