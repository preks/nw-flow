import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  Shield,
  FileText,
  Zap,
  Building2,
  UserCheck,
  AlertCircle,
  Activity
} from 'lucide-react'
import { t } from '@/lib/translations'
import { employees, flows, certifications, auditLogs } from '@/data/mockData'

export function DashboardView() {
  // Calculate KPIs
  const activeEmployees = employees.filter(emp => emp.status === 'Active').length
  const pendingEmployees = employees.filter(emp => emp.status === 'Pending').length
  const suspendedEmployees = employees.filter(emp => emp.status === 'Suspended').length
  
  const activeFlows = flows.filter(flow => flow.status === 'Active').length
  const completedFlows = flows.filter(flow => flow.status === 'Completed').length
  
  const expiringCerts = certifications.filter(cert => cert.status === 'Expiring_Soon').length
  const expiredCerts = certifications.filter(cert => cert.status === 'Expired').length
  
  const recentAudits = auditLogs.slice(0, 5)
  const criticalFlows = flows.filter(flow => flow.priority === 'Critical' && flow.status === 'Active')
  const highPriorityFlows = flows.filter(flow => flow.priority === 'High' && flow.status === 'Active')

  // Calculate regulation rollout stats
  const regulationFlows = flows.filter(flow => flow.type === 'NewRegulation')
  const activeRegulations = regulationFlows.filter(flow => flow.status === 'Active')
  const completedRegulations = regulationFlows.filter(flow => flow.status === 'Completed')
  const regulationCompletionRate = regulationFlows.length > 0 
    ? Math.round((completedRegulations.length / regulationFlows.length) * 100) 
    : 0

  const translatePriority = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return t('risk.critical')
      case 'High':
        return t('common.high_priority')
      case 'Medium':
        return t('common.medium_priority')
      default:
        return t('common.low_priority')
    }
  }

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t('dashboard.title')}
            </h1>
            <p className="text-gray-600 max-w-2xl">
              {t('dashboard.subtitle')}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              <Building2 className="w-4 h-4 mr-1" />
              NEWWORK Bank
            </Badge>
            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
              <Activity className="w-4 h-4 mr-1" />
              {t('dashboard.status_operational')}
            </Badge>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('dashboard.active_employees')}
            </CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{activeEmployees}</div>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <span className="text-amber-600 mr-1">{pendingEmployees} {t('dashboard.pending')}</span>
              <span className="text-red-600">{suspendedEmployees} {t('dashboard.suspended')}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('dashboard.active_flows')}
            </CardTitle>
            <Zap className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{activeFlows}</div>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span className="text-green-600">{completedFlows} {t('dashboard.completed')}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('dashboard.cert_alerts')}
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{expiringCerts + expiredCerts}</div>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <span className="text-amber-600 mr-2">{expiringCerts} {t('dashboard.expiring')}</span>
              <span className="text-red-600">{expiredCerts} {t('dashboard.expired')}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('dashboard.regulation_rollouts')}
            </CardTitle>
            <Shield className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{activeRegulations.length}</div>
            <div className="flex items-center text-xs text-gray-500 mt-1">
              <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
              <span className="text-green-600">{regulationCompletionRate}% {t('dashboard.completion_rate')}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Critical Flows */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center text-lg">
                  <AlertCircle className="w-5 h-5 mr-2 text-red-500" />
                  {t('dashboard.critical_flows')}
                </CardTitle>
                <CardDescription>
                  {t('dashboard.critical_flows_desc')}
                </CardDescription>
              </div>
              <Badge variant="destructive" className="bg-red-100 text-red-800">
                {criticalFlows.length + highPriorityFlows.length} {t('dashboard.urgent')}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...criticalFlows, ...highPriorityFlows].slice(0, 4).map((flow) => (
                <div key={flow.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      flow.priority === 'Critical' ? 'bg-red-500' : 'bg-amber-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-900">{flow.title}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <span className="flex items-center">
                          <UserCheck className="w-4 h-4 mr-1" />
                          {flow.employee?.name}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {new Date(flow.createdAt).toLocaleDateString('de-DE')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant={flow.priority === 'Critical' ? 'destructive' : 'secondary'}
                    className={flow.priority === 'Critical' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}
                  >
                    {translatePriority(flow.priority)}
                  </Badge>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button variant="outline" className="w-full">
                {t('dashboard.view_all_flows')}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <FileText className="w-5 h-5 mr-2 text-blue-500" />
              {t('dashboard.recent_activity')}
            </CardTitle>
            <CardDescription>
              {t('dashboard.recent_activity_desc')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAudits.map((log) => (
                <div key={log.id} className="flex items-start space-x-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs bg-blue-100 text-blue-700">
                      {log.actorName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {log.action}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {log.actorName} • {new Date(log.timestamp).toLocaleString('de-DE')}
                    </p>
                    <Badge
                      variant="outline"
                      className={`mt-2 text-xs ${
                        log.category === 'Security' ? 'border-red-200 text-red-700 bg-red-50' :
                        log.category === 'Compliance' ? 'border-amber-200 text-amber-700 bg-amber-50' :
                        log.category === 'HR' ? 'border-blue-200 text-blue-700 bg-blue-50' :
                        'border-gray-200 text-gray-700 bg-gray-50'
                      }`}
                    >
                      {t(`audit.category.${log.category.toLowerCase()}`)}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button variant="outline" className="w-full">
                {t('dashboard.view_audit_log')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Regulation Rollouts Section */}
      {activeRegulations.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center text-lg">
                  <Shield className="w-5 h-5 mr-2 text-purple-500" />
                  {t('dashboard.active_regulation_rollouts')}
                </CardTitle>
                <CardDescription>
                  {t('dashboard.regulation_rollouts_desc')}
                </CardDescription>
              </div>
              <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                {activeRegulations.length} {t('dashboard.active')}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeRegulations.map((regulation) => {
                const completedSteps = regulation.steps.filter(step => step.status === 'Completed').length
                const totalSteps = regulation.steps.length
                const progressPercent = Math.round((completedSteps / totalSteps) * 100)
                const isOverdue = regulation.steps.some(step => 
                  step.status !== 'Completed' && new Date(step.dueDate) < new Date()
                )

                return (
                  <div key={regulation.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900 truncate">{regulation.title}</h4>
                      {isOverdue && (
                        <Badge variant="destructive" className="bg-red-100 text-red-800 text-xs">
                          {t('dashboard.overdue')}
                        </Badge>
                      )}
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">{t('dashboard.progress')}</span>
                        <span className="font-medium">{progressPercent}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            progressPercent === 100 ? 'bg-green-500' :
                            progressPercent >= 75 ? 'bg-blue-500' :
                            progressPercent >= 50 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{completedSteps}/{totalSteps} {t('dashboard.steps_completed')}</span>
                        <span>{new Date(regulation.createdAt).toLocaleDateString('de-DE')}</span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}