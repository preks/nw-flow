import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  FileText,
  ChevronRight,
  ThumbsUp,
  Play
} from 'lucide-react'
import { Flow } from '@/types'
import { t } from '@/lib/translations'
import { FlowService } from '@/services/flowService'
import { employees } from '@/data/mockData'

interface FlowDetailProps {
  flow: Flow
  onBack: () => void
  onFlowUpdate?: () => void
}

export function FlowDetail({ flow, onBack, onFlowUpdate }: FlowDetailProps) {
  const [localFlow, setLocalFlow] = useState(flow)
  const [updatingStepId, setUpdatingStepId] = useState<string | null>(null)
  const flowService = FlowService.getInstance()

  useEffect(() => {
    setLocalFlow(flow)
  }, [flow])

  const getEmployeeName = (employeeId: string): string => {
    const employee = employees.find(emp => emp.id === employeeId)
    return employee?.name || employeeId
  }
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case 'InProgress':
      case 'In_Progress':
        return <Clock className="w-5 h-5 text-[#2494CC]" />
      case 'Blocked':
        return <AlertCircle className="w-5 h-5 text-red-600" />
      case 'Pending':
        return <Clock className="w-5 h-5 text-gray-400" />
      default:
        return <Clock className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-50 text-green-700 border-green-300'
      case 'InProgress':
      case 'In_Progress':
        return 'bg-blue-50 text-[#2494CC] border-blue-300'
      case 'Blocked':
        return 'bg-red-50 text-red-700 border-red-300'
      case 'Pending':
        return 'bg-gray-50 text-gray-600 border-gray-300'
      default:
        return 'bg-gray-50 text-gray-600 border-gray-300'
    }
  }

  const translateStatus = (status: string) => {
    switch (status) {
      case 'Completed':
        return t('flow.status.completed')
      case 'InProgress':
      case 'In_Progress':
        return t('flow.status.in_progress')
      case 'Blocked':
        return t('flow.status.blocked')
      case 'Pending':
        return t('flow.status.pending')
      default:
        return status
    }
  }

  const handleStartStep = async (stepId: string) => {
    setUpdatingStepId(stepId)
    try {
      const success = await flowService.updateStepStatus(localFlow.id, stepId, 'In_Progress', 'Schritt gestartet')
      if (success) {
        const updatedFlow = await flowService.getFlowById(localFlow.id)
        if (updatedFlow) {
          setLocalFlow(updatedFlow)
          onFlowUpdate?.()
        }
      }
    } catch (error) {
      console.error('Failed to start step:', error)
    } finally {
      setUpdatingStepId(null)
    }
  }

  const handleApproveStep = async (stepId: string) => {
    setUpdatingStepId(stepId)
    try {
      const success = await flowService.updateStepStatus(localFlow.id, stepId, 'Completed', 'Schritt genehmigt und abgeschlossen')
      if (success) {
        const updatedFlow = await flowService.getFlowById(localFlow.id)
        if (updatedFlow) {
          setLocalFlow(updatedFlow)
          onFlowUpdate?.()
        }
      }
    } catch (error) {
      console.error('Failed to approve step:', error)
    } finally {
      setUpdatingStepId(null)
    }
  }

  const canStartStep = (step: any, index: number) => {
    if (step.status !== 'Pending') return false
    if (index === 0) return true
    const previousStep = localFlow.steps[index - 1]
    return previousStep?.status === 'Completed'
  }

  const canApproveStep = (step: any) => {
    return step.status === 'In_Progress' || step.status === 'InProgress'
  }

  const completedSteps = localFlow.steps.filter(s => s.status === 'Completed').length
  const totalSteps = localFlow.steps.length
  const progressPercent = Math.round((completedSteps / totalSteps) * 100)

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ArrowLeft className="w-4 h-4" />
          {t('flow.monitor.back')}
        </Button>
        <Badge
          variant="outline"
          className={
            flow.status === 'Active' ? 'bg-green-100 text-green-800 border-green-200' :
            flow.status === 'Completed' ? 'bg-blue-100 text-blue-800 border-blue-200' :
            'bg-amber-100 text-amber-800 border-amber-200'
          }
        >
          {flow.status === 'Active' ? t('status.active') :
           flow.status === 'Completed' ? t('common.completed') :
           flow.status === 'Paused' ? t('flow.status.paused') :
           flow.status}
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{localFlow.title}</CardTitle>
          <CardDescription className="flex items-center gap-4 mt-2">
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {localFlow.employee?.name || 'Unbekannt'}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(localFlow.createdAt).toLocaleDateString('de-DE')}
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              {localFlow.type}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-800">{t('dashboard.progress')}</span>
              <span className="text-2xl font-bold text-[#2494CC]">{progressPercent}%</span>
            </div>
            <div className="w-full bg-white rounded-full h-4 shadow-inner">
              <div
                className={`h-4 rounded-full transition-all duration-500 shadow-sm ${
                  progressPercent === 100 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                  progressPercent >= 75 ? 'bg-gradient-to-r from-[#2494CC] to-blue-600' :
                  progressPercent >= 50 ? 'bg-gradient-to-r from-amber-400 to-amber-600' :
                  'bg-gradient-to-r from-red-400 to-red-600'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2 font-medium">
              {t('dashboard.steps_completed', { completed: completedSteps.toString(), total: totalSteps.toString() })}
            </p>
          </div>

          <div className="border-t pt-4 flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">{t('flow.detail.priority')}:</span>
            <Badge
              variant="outline"
              className={`font-semibold text-sm ${
                localFlow.priority === 'Critical' ? 'bg-red-100 text-red-800 border-red-300' :
                localFlow.priority === 'High' ? 'bg-[#F7A400] text-white border-[#F7A400]' :
                localFlow.priority === 'Medium' ? 'bg-blue-100 text-[#2494CC] border-blue-300' :
                'bg-gray-100 text-gray-700 border-gray-300'
              }`}
            >
              {localFlow.priority}
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t('flow.detail.steps_title')}</CardTitle>
          <CardDescription>{t('flow.detail.steps_description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {localFlow.steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-start gap-4 p-4 rounded-lg transition-all ${
                  step.status === 'Completed' ? 'bg-green-50 border-2 border-green-200' :
                  step.status === 'In_Progress' || step.status === 'InProgress' ? 'bg-blue-50 border-2 border-[#2494CC]' :
                  'bg-white border-2 border-gray-200'
                }`}
              >
                <div className="flex-shrink-0 mt-1">
                  {getStatusIcon(step.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {t('flow.detail.step')} {index + 1}
                        </span>
                        <ChevronRight className="w-3 h-3 text-gray-400" />
                        <h4 className="font-semibold text-gray-900">{step.title}</h4>
                      </div>
                      <p className="text-sm text-gray-700 mb-3 leading-relaxed">{step.description}</p>
                      {step.assignedTo && (
                        <div className="flex items-center gap-2 text-sm mb-3">
                          <User className="w-4 h-4 text-[#2494CC]" />
                          <span className="font-medium text-gray-700">{t('flow.detail.assigned_to')}:</span>
                          <span className="text-gray-900">{getEmployeeName(step.assignedTo)}</span>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2 mt-3">
                        {canStartStep(step, index) && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleStartStep(step.id)}
                            disabled={updatingStepId === step.id}
                            className="gap-2"
                          >
                            <Play className="w-3 h-3" />
                            Schritt starten
                          </Button>
                        )}
                        {canApproveStep(step) && (
                          <Button
                            size="sm"
                            onClick={() => handleApproveStep(step.id)}
                            disabled={updatingStepId === step.id}
                            className="gap-2 bg-green-600 hover:bg-green-700"
                          >
                            <ThumbsUp className="w-3 h-3" />
                            Genehmigen
                          </Button>
                        )}
                      </div>
                      {step.notes && (
                        <div className="mt-2 text-xs text-gray-600 bg-amber-50 border border-amber-200 rounded px-2 py-1">
                          <strong>Notiz:</strong> {step.notes}
                        </div>
                      )}
                    </div>
                    <Badge variant="outline" className={`${getStatusColor(step.status)} font-medium`}>
                      {translateStatus(step.status)}
                    </Badge>
                  </div>
                  {step.completedAt && (
                    <div className="flex items-center gap-2 mt-3 text-xs text-green-700 bg-green-100 rounded px-2 py-1 w-fit">
                      <CheckCircle className="w-3 h-3" />
                      {t('common.completed')}: {new Date(step.completedAt).toLocaleString('de-DE')}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {localFlow.events && localFlow.events.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>{t('flow.detail.activity_log')}</CardTitle>
            <CardDescription>{t('flow.detail.activity_description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {localFlow.events.map((event) => (
                <div key={event.id} className="flex gap-3 text-sm">
                  <div className="flex-shrink-0 w-2 h-2 mt-1.5 rounded-full bg-[#2494CC]" />
                  <div className="flex-1">
                    <p className="text-gray-900">{event.description}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                      <span>{event.user}</span>
                      <span>•</span>
                      <span>{new Date(event.timestamp).toLocaleString('de-DE')}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
