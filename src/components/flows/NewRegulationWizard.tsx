import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  ArrowRight, 
  Upload, 
  FileText, 
  Calendar, 
  Users,
  Bot,
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react'
import { Role } from '@/types'
import { roles } from '@/data/mockData'
import { useStartNewRegulationFlow, useAiRegulationChecklist, useRegulationRiskNotes } from '@/hooks/useFlow'
import { getInitials } from '@/lib/utils'
import { t } from '@/lib/translations'

interface NewRegulationWizardProps {
  onComplete: (flowId: string) => void
  onCancel: () => void
}

export function NewRegulationWizard({ onComplete, onCancel }: NewRegulationWizardProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [regId, setRegId] = useState('')
  const [title, setTitle] = useState('')
  const [policyDocUrl, setPolicyDocUrl] = useState('')
  const [selectedRoles, setSelectedRoles] = useState<Role[]>([])
  const [goLiveDate, setGoLiveDate] = useState('')

  const { startFlow, loading: startingFlow } = useStartNewRegulationFlow()
  const { checklist, loading: loadingChecklist, generateChecklist, reset: resetChecklist } = useAiRegulationChecklist(
    title,
    selectedRoles,
    goLiveDate
  )
  const { riskNotes, loading: loadingRiskNotes, generateRiskNotes, reset: resetRiskNotes } = useRegulationRiskNotes(
    title,
    selectedRoles,
    goLiveDate,
    selectedRoles.length * 3 // Mock total impacted employees
  )

  const handleNext = async () => {
    const nextStep = Math.min(currentStep + 1, 4)
    setCurrentStep(nextStep)
    
    // Trigger AI analysis when reaching step 3
    if (nextStep === 3 && title && selectedRoles.length > 0 && goLiveDate) {
      await generateAIAnalysis()
    }
  }

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
    
    // Reset AI data when going back from step 3
    if (currentStep === 3) {
      resetChecklist()
      resetRiskNotes()
    }
  }

  const generateAIAnalysis = async () => {
    if (!title || selectedRoles.length === 0 || !goLiveDate) return
    
    try {
      await Promise.all([
        generateChecklist(),
        generateRiskNotes()
      ])
    } catch (error) {
      console.error('Failed to generate AI analysis:', error)
    }
  }

  const handleStartFlow = async () => {
    if (!regId || !title || !policyDocUrl || selectedRoles.length === 0 || !goLiveDate) return

    try {
      const result = await startFlow({
        regulationName: title,
        regulationType: 'Compliance',
        effectiveDate: goLiveDate,
        affectedDepartments: ['All'],
        description: `Regulation: ${title} (${regId})`,
        regId,
        title,
        policyDocUrl,
        impactedRoleIds: selectedRoles.map(r => r.id),
        goLiveDate,
        ownerComplianceUserId: 'emp-6'
      })

      onComplete(result.flowInstance.id)
    } catch (error) {
      console.error('Failed to start regulation flow:', error)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1: return regId !== '' && title !== ''
      case 2: return policyDocUrl !== '' && selectedRoles.length > 0 && goLiveDate !== ''
      case 3: return true
      case 4: return true
      default: return false
    }
  }

  const toggleRole = (role: Role) => {
    setSelectedRoles(prev => 
      prev.find(r => r.id === role.id)
        ? prev.filter(r => r.id !== role.id)
        : [...prev, role]
    )
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Regulation ID</label>
              <Input
                placeholder="z.B. ESG-DISCLOSURE-2024, DORA-IMPL-2024"
                value={regId}
                onChange={(e) => setRegId(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">Eindeutige Kennung für interne Nachverfolgung</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Regulationstitel</label>
              <Input
                placeholder="z.B. ESG Risk Disclosure Requirements (EU Taxonomy)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <p className="text-xs text-gray-500 mt-1">Vollständiger Name der Regulierung oder Policy-Änderung</p>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Policy-Dokument</label>
              <div className="flex space-x-3">
                <Input
                  placeholder="https://policies.newwork.bank/document.pdf"
                  value={policyDocUrl}
                  onChange={(e) => setPolicyDocUrl(e.target.value)}
                  className="flex-1"
                />
                <Button variant="outline" className="shrink-0">
                  <Upload className="w-4 h-4 mr-2" />
                  Hochladen
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Betroffene Rollen ({selectedRoles.length} ausgewählt)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                {roles.map(role => (
                  <Card
                    key={role.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedRoles.find(r => r.id === role.id) ? 'ring-2 ring-[#2494CC] bg-blue-50' : ''
                    }`}
                    onClick={() => toggleRole(role)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm text-gray-900">{role.name}</h4>
                          <p className="text-xs text-gray-600">{role.description}</p>
                        </div>
                        <Badge variant="outline" className="text-xs">{role.level}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Go-Live Datum</label>
              <Input
                type="date"
                value={goLiveDate}
                onChange={(e) => setGoLiveDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
              <p className="text-xs text-gray-500 mt-1">Datum, an dem die neue Regulierung in Kraft tritt</p>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            {/* Summary */}
            <Card className="bg-gradient-to-r from-[#2494CC] to-[#1e7ba3] text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Regulations-Rollout Zusammenfassung</h3>
                    <p className="text-blue-100">{title}</p>
                    <p className="text-blue-100 text-sm">
                      Go-Live: {goLiveDate ? new Date(goLiveDate).toLocaleDateString('de-DE') : 'Nicht gesetzt'} • 
                      {selectedRoles.length} betroffene Rollen
                    </p>
                  </div>
                  <Bot className="w-12 h-12 text-[#F7A400]" />
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* AI Checklist */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span>Rollout-Checklist</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loadingChecklist ? (
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Bot className="w-4 h-4 animate-pulse" />
                      <span>KI-Checkliste wird generiert...</span>
                    </div>
                  ) : checklist ? (
                    <div className="space-y-4">
                      <p className="text-sm text-gray-600">{checklist.explanation}</p>
                      <div className="space-y-3">
                        {checklist.items.map((item, index) => (
                          <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                            <div className="w-6 h-6 bg-[#2494CC] text-white rounded-full flex items-center justify-center text-xs font-medium">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="font-medium text-sm">{item.step}</span>
                                <Badge variant="outline" className="text-xs">
                                  {item.owner}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">{item.description}</p>
                              {item.dueHours && (
                                <div className="flex items-center space-x-1 mt-1">
                                  <Clock className="w-3 h-3 text-gray-400" />
                                  <span className="text-xs text-gray-500">
                                    SLA: {item.dueHours}h
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </CardContent>
              </Card>

              {/* Risk Assessment */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-orange-500" />
                    <span>Risikobewertung</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {loadingRiskNotes ? (
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Bot className="w-4 h-4 animate-pulse" />
                      <span>Risiken werden analysiert...</span>
                    </div>
                  ) : riskNotes.length > 0 ? (
                    <div className="space-y-3">
                      {riskNotes.map((risk, index) => (
                        <div key={index} className={`p-3 rounded-lg border-l-4 ${
                          risk.severity === 'high' ? 'bg-red-50 border-red-500' :
                          risk.severity === 'medium' ? 'bg-orange-50 border-orange-500' :
                          'bg-yellow-50 border-yellow-500'
                        }`}>
                          <div className="flex items-center space-x-2 mb-1">
                            <Badge variant={
                              risk.severity === 'high' ? 'destructive' :
                              risk.severity === 'medium' ? 'warning' : 'secondary'
                            }>
                              {risk.severity.toUpperCase()}
                            </Badge>
                            <span className="text-sm font-medium">{risk.category}</span>
                          </div>
                          <p className="text-sm text-gray-700">{risk.note}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-gray-500">
                      <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                      <p className="text-sm">Keine signifikanten Risiken identifiziert</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-[#2494CC] rounded-full flex items-center justify-center mx-auto">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Bereit zum Start</h3>
              <p className="text-gray-600">
                Der Regulation-Rollout-Workflow wird mit allen notwendigen Schritten und Überwachung eingeleitet.
              </p>
            </div>
            <Card className="bg-gray-50">
              <CardContent className="p-6">
                <div className="text-left space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Regulation:</span>
                    <span className="font-medium">{title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ID:</span>
                    <span className="font-medium">{regId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Betroffene Rollen:</span>
                    <span className="font-medium">{selectedRoles.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Go-Live:</span>
                    <span className="font-medium">
                      {goLiveDate ? new Date(goLiveDate).toLocaleDateString() : 'Not set'}
                    </span>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="flex flex-wrap gap-1">
                      {selectedRoles.map(role => (
                        <Badge key={role.id} variant="outline" className="text-xs">
                          {role.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-gray-900">Neuer Regulation Rollout</CardTitle>
              <p className="text-gray-600 mt-1">
                {currentStep === 1 && 'Regulation identifizieren und benennen'}
                {currentStep === 2 && 'Policy-Dokument und betroffene Rollen festlegen'}
                {currentStep === 3 && 'KI-generierte Checkliste und Risikobewertung überprüfen'}
                {currentStep === 4 && 'Rollout-Workflow bestätigen und starten'}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4].map(step => (
                <div
                  key={step}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step === currentStep
                      ? 'bg-[#2494CC] text-white'
                      : step < currentStep
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
                </div>
              ))}
            </div>
          </div>
        </CardHeader>

        <CardContent className="min-h-[500px]">
          {renderStepContent()}
        </CardContent>

        <div className="flex items-center justify-between p-6 border-t">
          <Button variant="ghost" onClick={onCancel}>Abbrechen</Button>

          <div className="flex items-center space-x-3">
            {currentStep > 1 && (
              <Button variant="outline" onClick={handleBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Zurück
              </Button>
            )}

            {currentStep < 4 ? (
              <Button 
                onClick={handleNext} 
                disabled={!canProceed()}
              >
                Weiter
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleStartFlow}
                disabled={startingFlow || !canProceed()}
                className="bg-green-600 hover:bg-green-700"
              >
                {startingFlow ? 'Wird gestartet...' : 'Rollout starten'}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}