import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  User, 
  Calendar,
  Bot,
  HelpCircle,
  Play,
  Pause,
  FileText
} from 'lucide-react'
import { FlowInstance, FlowStep, RoleChangeRequest } from '@/types'
import { useFlowInstance, useAdvanceStep } from '@/hooks/useFlow'
import { flowService } from '@/services/flowService'
import { formatDate, formatDateTime, getInitials } from '@/lib/utils'
import { t } from '@/lib/translations'

interface FlowMonitorProps {
  flowId: string
  request: RoleChangeRequest
  onBack: () => void
}

export function FlowMonitor({ flowId, request, onBack }: FlowMonitorProps) {
  const { instance, steps, loading } = useFlowInstance(flowId)
  const { advanceStep, loading: advancing } = useAdvanceStep()
  const [selectedStep, setSelectedStep] = useState<FlowStep | null>(null)
  const [explanation, setExplanation] = useState<string>('')
  const [loadingExplanation, setLoadingExplanation] = useState(false)

  const handleExplainStep = async (step: FlowStep) => {
    setLoadingExplanation(true)
    try {
      const result = await flowService.explainFlowStep(
        step.key,
        request.employeeId,
        request.toRoleId
      )
      setExplanation(result.rationale)
      setSelectedStep(step)
    } catch (error) {
      console.error('Failed to get explanation:', error)
    } finally {
      setLoadingExplanation(false)
    }
  }

  const handleCompleteStep = async (step: FlowStep) => {
    try {
      await advanceStep(flowId, step.key, {
        actorId: 'emp-1', // Mock current user
        actorName: 'Michael Weber',
        explanation: `Step ${step.label} completed by user`,
        outputs: {
          completedBy: 'Michael Weber',
          completedAt: new Date().toISOString()
        }
      })
    } catch (error) {
      console.error('Failed to complete step:', error)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />
      case 'in_progress':
        return <Play className="w-5 h-5 text-blue-500" />
      case 'waiting':
        return <Clock className="w-5 h-5 text-orange-500" />
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return <Pause className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success'
      case 'in_progress': return 'info'
      case 'waiting': return 'warning'
      case 'rejected': return 'destructive'
      default: return 'secondary'
    }
  }

  const isStepActionable = (step: FlowStep) => {
    return step.status === 'waiting' && step.owner !== 'System'
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!instance || !steps) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Flow nicht gefunden</h3>
          <p className="text-gray-600">Der angeforderte Flow konnte nicht geladen werden.</p>
          <Button onClick={onBack} className="mt-4">
            Zurück
          </Button>
        </div>
      </div>
    )
  }

  const completedSteps = steps.filter(s => s.status === 'completed').length
  const totalSteps = steps.length
  const progressPercentage = (completedSteps / totalSteps) * 100

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Flow-Monitor</h1>
          <p className="text-gray-600">Flow-ID: {instance.id}</p>
        </div>
        <Badge variant={instance.status === 'completed' ? 'success' : 'info'} className="text-sm">
          {instance.status.toUpperCase()}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Summary Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Rollenwechsel-Zusammenfassung</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-4 mb-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={request.employee.photo} />
                  <AvatarFallback className="bg-[#2494CC] text-white">
                    {getInitials(request.employee.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{request.employee.name}</h3>
                  <p className="text-sm text-gray-600">
                    {request.fromRole.name} → {request.toRole.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    Effective: {formatDate(request.effectiveDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {completedSteps}/{totalSteps} Schritte
                  </p>
                  <div className="w-24 h-2 bg-gray-200 rounded-full mt-1">
                    <div 
                      className="h-2 bg-[#2494CC] rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Initiiert von:</span>
                  <p className="font-medium">{request.initiatorName}</p>
                </div>
                <div>
                  <span className="text-gray-600">Gestartet:</span>
                  <p className="font-medium">{formatDateTime(instance.startedAt)}</p>
                </div>
                <div>
                  <span className="text-gray-600">Grund:</span>
                  <p className="font-medium">{request.reason}</p>
                </div>
                <div>
                  <span className="text-gray-600">Status:</span>
                  <Badge variant={getStatusColor(instance.status) as any}>
                    {instance.status}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="w-5 h-5" />
                <span>Workflow-Zeitplan</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-start space-x-4">
                    {/* Timeline connector */}
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.status === 'completed' ? 'bg-green-100' :
                        step.status === 'in_progress' || step.status === 'waiting' ? 'bg-blue-100' :
                        'bg-gray-100'
                      }`}>
                        {getStatusIcon(step.status)}
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-0.5 h-12 mt-2 ${
                          step.status === 'completed' ? 'bg-green-300' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>

                    {/* Step content */}
                    <div className="flex-1 pb-8">
                      <Card className={`${
                        step.status === 'waiting' && isStepActionable(step) ? 'ring-2 ring-[#F7A400]' : ''
                      }`}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold text-gray-900">{step.label}</h4>
                              <Badge variant="outline" className="text-xs">
                                {step.owner}
                              </Badge>
                            </div>
                            <Badge variant={getStatusColor(step.status) as any}>
                              {t(`flow.status.${step.status}`)}
                            </Badge>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                            {step.dueAt && (
                              <div>
                                <span className="font-medium">Fälligkeitsdatum:</span>
                                <p>{formatDateTime(step.dueAt)}</p>
                              </div>
                            )}
                            {step.assigneeName && (
                              <div>
                                <span className="font-medium">Zugewiesener:</span>
                                <p>{step.assigneeName}</p>
                              </div>
                            )}
                            {step.startedAt && (
                              <div>
                                <span className="font-medium">Gestartet:</span>
                                <p>{formatDateTime(step.startedAt)}</p>
                              </div>
                            )}
                            {step.completedAt && (
                              <div>
                                <span className="font-medium">Abgeschlossen:</span>
                                <p>{formatDateTime(step.completedAt)}</p>
                              </div>
                            )}
                          </div>

                          {step.aiNote && (
                            <div className="bg-blue-50 p-3 rounded-lg mb-3">
                              <div className="flex items-center space-x-2 mb-1">
                                <Bot className="w-4 h-4 text-[#F7A400]" />
                                <span className="text-sm font-medium text-blue-900">KI-Notiz</span>
                              </div>
                              <p className="text-sm text-blue-800">{step.aiNote}</p>
                            </div>
                          )}

                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleExplainStep(step)}
                              disabled={loadingExplanation}
                            >
                              <HelpCircle className="w-4 h-4 mr-1" />
                              Erklären
                            </Button>

                            {isStepActionable(step) && (
                              <Button
                                size="sm"
                                onClick={() => handleCompleteStep(step)}
                                disabled={advancing}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Schritt abschließen
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Step Details */}
          {selectedStep && explanation && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bot className="w-5 h-5 text-[#F7A400]" />
                  <span>Schritt-Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">{selectedStep.label}</h4>
                    <Badge variant="outline">{selectedStep.owner}</Badge>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-900">{explanation}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Flow-Statistiken</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Fortschritt</span>
                <span className="font-medium">{Math.round(progressPercentage)}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Abgeschlossene Schritte</span>
                <span className="font-medium">{completedSteps}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Verbleibende Schritte</span>
                <span className="font-medium">{totalSteps - completedSteps}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Dauer</span>
                <span className="font-medium">
                  {Math.ceil((new Date().getTime() - new Date(instance.startedAt).getTime()) / (1000 * 60 * 60 * 24))} Tage
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}