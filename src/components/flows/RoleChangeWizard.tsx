import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  ArrowLeft,
  ArrowRight,
  Search,
  User,
  Calendar,
  FileText,
  Bot,
  CheckCircle,
  AlertTriangle,
  Clock
} from 'lucide-react'
import { Employee, Role } from '@/types'
import { employees, roles } from '@/data/mockData'
import { useStartRoleChangeFlow, useAiChecklist, useRiskNotes } from '@/hooks/useFlow'
import { getInitials } from '@/lib/utils'
import { t } from '@/lib/translations'

interface RoleChangeWizardProps {
  onComplete: (flowId: string) => void
  onCancel: () => void
  preselectedEmployee?: Employee
}

export function RoleChangeWizard({ onComplete, onCancel, preselectedEmployee }: RoleChangeWizardProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(preselectedEmployee || null)
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [effectiveDate, setEffectiveDate] = useState('')
  const [reason, setReason] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const [checklist, setChecklist] = useState<any>(null)
  const [riskNotes, setRiskNotes] = useState<any[]>([])
  const [loadingChecklist, setLoadingChecklist] = useState(false)
  const [loadingRiskNotes, setLoadingRiskNotes] = useState(false)

  const { startFlow, loading: startingFlow } = useStartRoleChangeFlow()
  const { generateChecklist } = useAiChecklist()
  const { generateRiskNotes } = useRiskNotes()

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.currentRole.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const availableRoles = roles.filter(role =>
    !selectedEmployee || role.id !== selectedEmployee.currentRole.id
  )

  const handleNext = async () => {
    const nextStep = Math.min(currentStep + 1, 4)
    setCurrentStep(nextStep)

    // Trigger AI analysis when reaching step 3
    if (nextStep === 3 && selectedEmployee && selectedRole && effectiveDate) {
      await generateAIAnalysis()
    }
  }

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))

    // Reset AI data when going back from step 3
    if (currentStep === 3) {
      setChecklist(null)
      setRiskNotes([])
    }
  }

  const generateAIAnalysis = async () => {
    if (!selectedEmployee || !selectedRole || !effectiveDate) return

    try {
      setLoadingChecklist(true)
      setLoadingRiskNotes(true)

      const [checklistResult, riskResult] = await Promise.all([
        generateChecklist({
          employeeId: selectedEmployee.id,
          fromRoleId: selectedEmployee.currentRole.id,
          toRoleId: selectedRole.id,
          effectiveDate
        }),
        generateRiskNotes({
          employeeId: selectedEmployee.id,
          fromRoleId: selectedEmployee.currentRole.id,
          toRoleId: selectedRole.id
        })
      ])

      if (checklistResult) setChecklist(checklistResult)
      if (riskResult) setRiskNotes(riskResult)
    } catch (error) {
      console.error('Failed to generate AI analysis:', error)
    } finally {
      setLoadingChecklist(false)
      setLoadingRiskNotes(false)
    }
  }

  // Auto-generate AI analysis when step 3 is reached with all required data
  useEffect(() => {
    if (currentStep === 3 && selectedEmployee && selectedRole && effectiveDate && !checklist && !loadingChecklist) {
      generateAIAnalysis()
    }
  }, [currentStep, selectedEmployee, selectedRole, effectiveDate, checklist, loadingChecklist])

  const handleStartFlow = async () => {
    if (!selectedEmployee || !selectedRole || !effectiveDate || !reason) return

    try {
      const result = await startFlow({
        employeeId: selectedEmployee.id,
        employeeName: selectedEmployee.name,
        currentRole: selectedEmployee.role,
        newRole: selectedRole.name,
        department: selectedEmployee.department,
        toRoleId: selectedRole.id,
        effectiveDate,
        reason,
        initiatorId: 'emp-1'
      })

      onComplete(result.flowInstance.id)
    } catch (error) {
      console.error('Failed to start flow:', error)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1: return selectedEmployee !== null
      case 2: return selectedRole !== null && effectiveDate !== '' && reason !== ''
      case 3: return true
      case 4: return true
      default: return false
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Mitarbeiter suchen..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
              {filteredEmployees.map(employee => (
                <Card
                  key={employee.id}
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedEmployee?.id === employee.id ? 'ring-2 ring-[#2494CC] bg-blue-50' : ''
                  }`}
                  onClick={() => setSelectedEmployee(employee)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={employee.photo} />
                        <AvatarFallback className="bg-[#2494CC] text-white">
                          {getInitials(employee.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{employee.name}</h3>
                        <p className="text-sm text-gray-600">{employee.currentRole.name}</p>
                        <p className="text-xs text-gray-500">{employee.branch}</p>
                      </div>
                      <Badge variant={employee.status === 'Active' ? 'success' : 'secondary'}>
                        {employee.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            {selectedEmployee && (
              <Card className="bg-gray-50">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={selectedEmployee.photo} />
                      <AvatarFallback className="bg-[#2494CC] text-white">
                        {getInitials(selectedEmployee.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{selectedEmployee.name}</h3>
                      <p className="text-sm text-gray-600">
                        {t('common.current_role')}: {selectedEmployee.currentRole.name}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Neue Rolle</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {availableRoles.map(role => (
                  <Card
                    key={role.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedRole?.id === role.id ? 'ring-2 ring-[#2494CC] bg-blue-50' : ''
                    }`}
                    onClick={() => setSelectedRole(role)}
                  >
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-gray-900">{role.name}</h4>
                      <p className="text-sm text-gray-600 mb-2">{role.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">{role.level}</Badge>
                        <span className="text-xs text-gray-500">
                          {role.requiredCertifications.length} Zertifikate erforderlich
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Wirksamkeitsdatum</label>
                <Input
                  type="date"
                  value={effectiveDate}
                  onChange={(e) => setEffectiveDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Grund</label>
                <Input
                  placeholder="z.B. Beförderung, Abteilungswechsel..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                />
              </div>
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
                    <h3 className="text-xl font-semibold mb-2">Rollenwechsel-Zusammenfassung</h3>
                    <p className="text-blue-100">
                      {selectedEmployee?.name}: {selectedEmployee?.currentRole.name} → {selectedRole?.name}
                    </p>
                    <p className="text-blue-100 text-sm">
                      Wirksamkeitsdatum: {effectiveDate ? new Date(effectiveDate).toLocaleDateString('de-DE') : 'Nicht gesetzt'}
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
                    <span>Workflow-Checkliste</span>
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
                        {checklist.items && checklist.items.map((item: any, index: number) => (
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
                                    Fällig in {item.dueHours}h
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
                  ) : riskNotes && riskNotes.length > 0 ? (
                    <div className="space-y-3">
                      {riskNotes.map((risk: any, index: number) => (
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
                            <span className="text-sm font-medium">{risk.category || 'Risk'}</span>
                          </div>
                          <p className="text-sm text-gray-700">{risk.note || risk.text}</p>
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
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Bereit zum Starten</h3>
              <p className="text-gray-600">
                Der Rollenwechsel-Workflow wird mit allen notwendigen Schritten und Genehmigungen eingeleitet.
              </p>
            </div>
            <Card className="bg-gray-50">
              <CardContent className="p-6">
                <div className="text-left space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Mitarbeiter:</span>
                    <span className="font-medium">{selectedEmployee?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Von Rolle:</span>
                    <span className="font-medium">{selectedEmployee?.currentRole.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Zu Rolle:</span>
                    <span className="font-medium">{selectedRole?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Wirksamkeitsdatum:</span>
                    <span className="font-medium">
                      {effectiveDate ? new Date(effectiveDate).toLocaleDateString('de-DE') : 'Nicht gesetzt'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Grund:</span>
                    <span className="font-medium">{reason}</span>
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
              <CardTitle className="text-2xl font-bold text-gray-900">Rollenwechsel-Antrag</CardTitle>
              <p className="text-gray-600 mt-1">
                {currentStep === 1 && 'Wählen Sie den Mitarbeiter für den Rollenwechsel'}
                {currentStep === 2 && 'Wählen Sie die Zielrolle und das Wirksamkeitsdatum'}
                {currentStep === 3 && 'Überprüfen Sie die KI-generierte Checkliste und Risikobewertung'}
                {currentStep === 4 && 'Bestätigen und den Rollenwechselprozess einleiten'}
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
                {startingFlow ? 'Wird gestartet...' : 'Flow starten'}
              </Button>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
