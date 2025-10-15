import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  Play,
  Pause,
  UserCheck,
  Building2,
  Shield,
  FileText,
  Zap,
  Sparkles
} from 'lucide-react'
import { t } from '@/lib/translations'
import { FlowService } from '@/services/flowService'
import { FlowDetail } from './FlowDetail'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Flow = any

interface FlowsViewProps {
  selectedFlowId?: string | null
  onFlowOpened?: () => void
}

export function FlowsView({ selectedFlowId, onFlowOpened }: FlowsViewProps = {}) {
  const [flows, setFlows] = useState<Flow[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedFlow, setSelectedFlow] = useState<Flow | null>(null)
  const [highlightedFlowId, setHighlightedFlowId] = useState<string | null>(null)
  const flowService = FlowService.getInstance()

  useEffect(() => {
    loadFlows()
  }, [])

  useEffect(() => {
    const interval = setInterval(loadFlows, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (selectedFlowId && flows.length > 0) {
      const flow = flows.find(f => f.id === selectedFlowId)
      if (flow) {
        setSelectedFlow(flow)
        setHighlightedFlowId(selectedFlowId)
        onFlowOpened?.()
        
        // Remove highlight after 5 seconds
        setTimeout(() => {
          setHighlightedFlowId(null)
        }, 5000)
      }
    }
  }, [selectedFlowId, flows, onFlowOpened])

  const loadFlows = async () => {
    setLoading(true)
    try {
      const allFlows = await flowService.getAllFlows()
      setFlows(allFlows)
    } catch (error) {
      console.error('Error loading flows:', error)
    } finally {
      setLoading(false)
    }
  }

  const activeFlows = flows.filter(flow => flow.status === 'Active')
  const completedFlows = flows.filter(flow => flow.status === 'Completed')
  const pausedFlows = flows.filter(flow => flow.status === 'Paused')

  const getFlowIcon = (type: string) => {
    switch (type) {
      case 'Role_Change':
        return <UserCheck className="w-5 h-5" />
      case 'Certification_Renewal':
        return <Shield className="w-5 h-5" />
      case 'Onboarding':
        return <Users className="w-5 h-5" />
      case 'LocationChange':
        return <Building2 className="w-5 h-5" />
      case 'NewRegulation':
        return <FileText className="w-5 h-5" />
      case 'CertExpiry':
        return <AlertTriangle className="w-5 h-5" />
      case 'PortfolioTransfer':
        return <Zap className="w-5 h-5" />
      case 'SpecialEvent':
        return <AlertTriangle className="w-5 h-5" />
      default:
        return <Play className="w-5 h-5" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'High':
        return 'bg-amber-100 text-amber-800 border-amber-200'
      case 'Medium':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'Completed':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Paused':
        return 'bg-amber-100 text-amber-800 border-amber-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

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

  const translateStatus = (status: string) => {
    switch (status) {
      case 'Active':
        return t('status.active')
      case 'Completed':
        return t('flow.status.completed')
      case 'Paused':
        return t('flow.status.paused')
      case 'Pending':
        return t('flow.status.pending')
      default:
        return status
    }
  }

  const handleFlowUpdate = async () => {
    await loadFlows()
    if (selectedFlow) {
      const updatedFlow = await flowService.getFlowById(selectedFlow.id)
      if (updatedFlow) {
        setSelectedFlow(updatedFlow)
      }
    }
  }

  if (selectedFlow) {
    return (
      <FlowDetail
        flow={selectedFlow}
        onBack={() => setSelectedFlow(null)}
        onFlowUpdate={handleFlowUpdate}
      />
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600 max-w-2xl">
          {t('flows.subtitle')}
        </p>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            {t('flows.create_flow')}
          </Button>
          <Button>
            {t('flows.new_workflow')}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('flows.active_flows')}
            </CardTitle>
            <Play className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{activeFlows.length}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('flows.completed_flows')}
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{completedFlows.length}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('flows.paused_flows')}
            </CardTitle>
            <Pause className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{pausedFlows.length}</div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('flows.total_flows')}
            </CardTitle>
            <Users className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{flows.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Flows List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">{t('flows.all_flows')}</CardTitle>
          <CardDescription>
            {t('flows.all_flows_desc')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#2494CC]"></div>
            </div>
          ) : flows.length === 0 ? (
            <div className="text-center py-12">
              <Play className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-500">{t('common.no_data')}</p>
              <p className="text-sm text-gray-400 mt-1">{t('flows.no_data_cta')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {flows.map((flow) => {
              const completedSteps = flow.steps.filter((step: any) => step.status === 'Completed').length
              const totalSteps = flow.steps.length
              const progressPercent = Math.round((completedSteps / totalSteps) * 100)

              const isHighlighted = flow.id === highlightedFlowId
              
              return (
                <div 
                  key={flow.id} 
                  className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 ${
                    isHighlighted 
                      ? 'border-2 border-green-500 bg-green-50 shadow-lg animate-pulse' 
                      : 'border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    {isHighlighted && (
                      <Sparkles className="w-5 h-5 text-green-600 animate-pulse" />
                    )}
                    <div className={`p-2 rounded-lg ${
                      flow.type === 'Role_Change' ? 'bg-blue-100 text-blue-600' :
                      flow.type === 'Certification_Renewal' ? 'bg-green-100 text-green-600' :
                      flow.type === 'Onboarding' ? 'bg-purple-100 text-purple-600' :
                      flow.type === 'LocationChange' ? 'bg-orange-100 text-orange-600' :
                      flow.type === 'NewRegulation' ? 'bg-red-100 text-red-600' :
                      flow.type === 'CertExpiry' ? 'bg-amber-100 text-amber-600' :
                      flow.type === 'PortfolioTransfer' ? 'bg-teal-100 text-teal-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {getFlowIcon(flow.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{flow.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <span className="flex items-center">
                          <UserCheck className="w-4 h-4 mr-1" />
                          {flow.employee?.name}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {new Date(flow.createdAt).toLocaleDateString('de-DE')}
                        </span>
                        <span>{completedSteps}/{totalSteps} {t('flows.steps_completed')}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{progressPercent}%</div>
                      <div className="w-20 bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            progressPercent === 100 ? 'bg-green-500' :
                            progressPercent >= 75 ? 'bg-blue-500' :
                            progressPercent >= 50 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col space-y-1">
                      <Badge 
                        variant="outline" 
                        className={getPriorityColor(flow.priority)}
                      >
                        {translatePriority(flow.priority)}
                      </Badge>
                      <Badge 
                        variant="outline" 
                        className={getStatusColor(flow.status)}
                      >
                        {translateStatus(flow.status)}
                      </Badge>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedFlow(flow)}
                    >
                      {t('flows.actions.view_flow')}
                    </Button>
                  </div>
                </div>
              )
            })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}