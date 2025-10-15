import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  User, 
  Shield, 
  Key,
  Activity,
  Bot,
  AlertTriangle,
  CheckCircle,
  Clock,
  Building2
} from 'lucide-react'
import { Employee, Flow, AuditLog, AIRecommendation } from '@/types'
import { employeeService, aiFlowAgent } from '@/services/employeeService'
import { formatDate, getInitials } from '@/lib/utils'
import { RoleChangeWizard } from '@/components/flows/RoleChangeWizard'
import { t } from '@/lib/translations'

interface EmployeeProfileProps {
  employee: Employee
  onBack: () => void
  onFlowStarted?: (flowId: string) => void
}

export function EmployeeProfile({ employee, onBack, onFlowStarted }: EmployeeProfileProps) {
  const [flows, setFlows] = useState<Flow[]>([])
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([])
  const [aiRecommendations, setAiRecommendations] = useState<AIRecommendation[]>([])
  const [aiExplanation, setAiExplanation] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [showRoleChangeWizard, setShowRoleChangeWizard] = useState(false)

  useEffect(() => {
    loadEmployeeData()
  }, [employee.id])

  const loadEmployeeData = async () => {
    try {
      const [employeeFlows, employeeAuditLogs, recommendations] = await Promise.all([
        employeeService.getEmployeeFlows(employee.id),
        employeeService.getEmployeeAuditLogs(employee.id),
        aiFlowAgent.getEmployeeRecommendations(employee.id)
      ])

      setFlows(employeeFlows)
      setAuditLogs(employeeAuditLogs)
      setAiRecommendations(recommendations)
    } catch (error) {
      console.error('Failed to load employee data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAskAI = async () => {
    try {
      const explanation = await aiFlowAgent.generateComplianceExplanation(employee.id)
      setAiExplanation(explanation)
    } catch (error) {
      console.error('Failed to get AI explanation:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'success'
      case 'Pending': return 'warning'
      case 'Suspended': return 'destructive'
      default: return 'secondary'
    }
  }

  const getCertificationStatusColor = (status: string) => {
    switch (status) {
      case 'Valid': return 'success'
      case 'Expiring_Soon': return 'warning'
      case 'Expired': return 'destructive'
      default: return 'secondary'
    }
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'Low': return 'success'
      case 'Medium': return 'warning'
      case 'High': return 'destructive'
      case 'Critical': return 'destructive'
      default: return 'secondary'
    }
  }

  const handleRoleChangeComplete = (flowId: string) => {
    setShowRoleChangeWizard(false)
    if (onFlowStarted) {
      onFlowStarted(flowId)
    }
  }

  if (showRoleChangeWizard) {
    return (
      <RoleChangeWizard
        preselectedEmployee={employee}
        onComplete={handleRoleChangeComplete}
        onCancel={() => setShowRoleChangeWizard(false)}
      />
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center space-x-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src={employee.photo} />
              <AvatarFallback className="bg-[#2494CC] text-white text-lg">
                {getInitials(employee.name)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{employee.name}</h1>
              <p className="text-lg text-gray-600">{employee.currentRole.name}</p>
              <div className="flex items-center space-x-2 mt-1">
                <Badge variant={getStatusColor(employee.status) as any}>
                  {employee.status}
                </Badge>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-500">{employee.branch}</span>
              </div>
            </div>
          </div>
        </div>
        <Button 
          onClick={() => setShowRoleChangeWizard(true)}
          className="bg-[#F7A400] hover:bg-[#e09500]"
        >
          Rollenwechsel vorschlagen
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Übersicht</TabsTrigger>
              <TabsTrigger value="banking">Bankdaten</TabsTrigger>
              <TabsTrigger value="history">Historie</TabsTrigger>
              <TabsTrigger value="tasks">Aufgaben</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Mail className="w-5 h-5" />
                      <span>Kontaktinformationen</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">E-Mail</p>
                        <p className="font-medium">{employee.email}</p>
                      </div>
                    </div>
                    {employee.phone && (
                      <div className="flex items-center space-x-3">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-sm text-gray-600">Telefon</p>
                          <p className="font-medium">{employee.phone}</p>
                        </div>
                      </div>
                    )}
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-600">Standort</p>
                        <p className="font-medium">{employee.location || employee.branch}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Role Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="w-5 h-5" />
                      <span>Rolleninformationen</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Aktuelle Rolle</p>
                      <p className="font-medium">{employee.currentRole.name}</p>
                      <p className="text-sm text-gray-500">{employee.currentRole.description}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Stufe</p>
                      <Badge variant="outline">{employee.currentRole.level}</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Abteilung</p>
                      <p className="font-medium">{employee.department}</p>
                    </div>
                    {employee.manager && (
                      <div>
                        <p className="text-sm text-gray-600">Vorgesetzter</p>
                        <p className="font-medium">{employee.manager.name}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Employment Information */}
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building2 className="w-5 h-5" />
                      <span>Beschäftigungsinformationen</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Einstellungsdatum</p>
                      <p className="font-medium">{formatDate(employee.hireDate)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Filiale</p>
                      <p className="font-medium">{employee.branch}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Status</p>
                      <Badge variant={getStatusColor(employee.status) as any}>
                        {employee.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="banking" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Certifications */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Shield className="w-5 h-5" />
                      <span>Zertifizierungen</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {employee.certifications.map(cert => (
                      <div key={cert.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{cert.name}</h4>
                          <p className="text-sm text-gray-600">{cert.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Gültig bis: {formatDate(cert.validUntil)}
                          </p>
                        </div>
                        <Badge variant={getCertificationStatusColor(cert.status) as any}>
                          {cert.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Access Rights */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Key className="w-5 h-5" />
                      <span>Zugriffsrechte</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {employee.accessRights.map(access => (
                      <div key={access.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{access.name}</h4>
                          <Badge variant={getRiskLevelColor(access.riskLevel) as any}>
                            {access.riskLevel}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{access.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {access.systems.map(system => (
                            <Badge key={system} variant="outline" className="text-xs">
                              {system}
                            </Badge>
                          ))}
                        </div>
                        {access.requires2FA && (
                          <p className="text-xs text-gray-500 mt-2 flex items-center">
                            <Shield className="w-3 h-3 mr-1" />
                            2FA erforderlich
                          </p>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5" />
                    <span>Audit-Logs</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {auditLogs.map(log => (
                      <div key={log.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          log.category === 'Security' ? 'bg-red-500' :
                          log.category === 'HR' ? 'bg-blue-500' :
                          log.category === 'Compliance' ? 'bg-orange-500' :
                          'bg-gray-500'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium text-gray-900">{log.action}</h4>
                            <span className="text-xs text-gray-500">
                              {formatDate(log.timestamp)}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{log.explanation}</p>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {log.category}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              by {log.actorName}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="tasks" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Aktive FLOWs</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {flows.map(flow => (
                      <div key={flow.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{flow.title}</h4>
                          <Badge variant={
                            flow.status === 'Active' ? 'info' :
                            flow.status === 'Completed' ? 'success' : 'secondary'
                          }>
                            {flow.status}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>Created: {formatDate(flow.createdAt)}</span>
                          <Badge variant={
                            flow.priority === 'High' ? 'destructive' :
                            flow.priority === 'Medium' ? 'warning' : 'secondary'
                          }>
                            {flow.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                    {flows.length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        <CheckCircle className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                        <p>Keine aktiven FLOWs</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* AI Assistant Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bot className="w-5 h-5 text-[#F7A400]" />
                <span>KI-Assistent</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={handleAskAI} 
                className="w-full"
                variant="secondary"
              >
                <Bot className="w-4 h-4 mr-2" />
                FLOWAI fragen
              </Button>

              {aiExplanation && (
                <div className="p-3 bg-blue-50 rounded-lg text-sm">
                  <h4 className="font-medium text-blue-900 mb-2">
                    Compliance-Status
                  </h4>
                  <div className="text-blue-800 whitespace-pre-line">
                    {aiExplanation}
                  </div>
                </div>
              )}

              {aiRecommendations.length > 0 && (
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-900">
                    KI-Empfehlungen
                  </h4>
                  {aiRecommendations.map(rec => (
                    <div key={rec.id} className={`p-3 rounded-lg text-sm ${
                      rec.priority === 'High' ? 'bg-red-50 border border-red-200' :
                      rec.priority === 'Medium' ? 'bg-orange-50 border border-orange-200' :
                      'bg-gray-50 border border-gray-200'
                    }`}>
                      <div className="flex items-center space-x-2 mb-1">
                        {rec.actionRequired ? (
                          <AlertTriangle className="w-4 h-4 text-orange-500" />
                        ) : (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        )}
                        <span className="font-medium">{rec.title}</span>
                      </div>
                      <p className="text-gray-600">{rec.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <Badge variant="outline" className="text-xs">
                          {Math.round(rec.confidence * 100)}% confidence
                        </Badge>
                        <Badge variant={
                          rec.priority === 'High' ? 'destructive' :
                          rec.priority === 'Medium' ? 'warning' : 'secondary'
                        }>
                          {rec.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}