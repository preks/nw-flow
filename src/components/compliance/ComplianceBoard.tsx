import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Search,
  Filter,
  Download,
  FileText,
  Users,
  TrendingUp,
  Calendar,
  Eye,
  RefreshCw,
  Building2,
  Scale,
  BookOpen,
  AlertCircle,
  Target
} from 'lucide-react'
import { Employee, Certification } from '@/types'
import { employees, certifications } from '@/data/mockData'
import { employeeService } from '@/services/employeeService'
import { formatDate, getInitials } from '@/lib/utils'
import { t } from '@/lib/translations'

interface ComplianceMetrics {
  totalEmployees: number
  compliantEmployees: number
  expiringCertifications: number
  expiredCertifications: number
  highRiskEmployees: number
  pendingTraining: number
  regulatoryViolations: number
  auditReadiness: number
}

interface CertificationStatus {
  employee: Employee
  certification: Certification
  daysUntilExpiry: number
  status: 'valid' | 'expiring' | 'expired' | 'missing'
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  actionRequired: boolean
}

interface RegulatoryRequirement {
  id: string
  name: string
  description: string
  authority: string
  mandatoryFor: string[]
  deadline?: string
  status: 'compliant' | 'at_risk' | 'non_compliant'
  affectedEmployees: number
}

export function ComplianceBoard() {
  const [metrics, setMetrics] = useState<ComplianceMetrics>({
    totalEmployees: 0,
    compliantEmployees: 0,
    expiringCertifications: 0,
    expiredCertifications: 0,
    highRiskEmployees: 0,
    pendingTraining: 0,
    regulatoryViolations: 0,
    auditReadiness: 0
  })
  
  const [certificationStatuses, setCertificationStatuses] = useState<CertificationStatus[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'expiring' | 'expired' | 'missing'>('all')
  const [selectedBranch, setSelectedBranch] = useState<string>('all')

  useEffect(() => {
    loadComplianceData()
  }, [])

  const loadComplianceData = async () => {
    try {
      const allEmployees = await employeeService.getAllEmployees()
      const expiringCerts = await employeeService.getExpiringCertifications(90) // 90 days ahead
      
      // Calculate compliance metrics
      const totalEmployees = allEmployees.length
      const compliantEmployees = allEmployees.filter(emp => 
        emp.certifications.every(cert => cert.status === 'Valid')
      ).length
      
      const expiringCount = expiringCerts.filter(item => 
        item.daysUntilExpiry > 0 && item.daysUntilExpiry <= 30
      ).length
      
      const expiredCount = allEmployees.reduce((count, emp) => 
        count + emp.certifications.filter(cert => cert.status === 'Expired').length, 0
      )
      
      const highRiskEmployees = allEmployees.filter(emp =>
        emp.accessRights.some(access => access.riskLevel === 'High' || access.riskLevel === 'Critical') &&
        emp.certifications.some(cert => cert.status !== 'Valid')
      ).length

      setMetrics({
        totalEmployees,
        compliantEmployees,
        expiringCertifications: expiringCount,
        expiredCertifications: expiredCount,
        highRiskEmployees,
        pendingTraining: Math.floor(totalEmployees * 0.15), // Mock 15% pending training
        regulatoryViolations: expiredCount > 0 ? Math.ceil(expiredCount * 0.3) : 0,
        auditReadiness: Math.floor((compliantEmployees / totalEmployees) * 100)
      })

      // Build certification status list
      const statuses: CertificationStatus[] = []
      allEmployees.forEach(employee => {
        employee.certifications.forEach(cert => {
          const today = new Date()
          const expiryDate = new Date(cert.validUntil)
          const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
          
          let status: CertificationStatus['status'] = 'valid'
          let riskLevel: CertificationStatus['riskLevel'] = 'low'
          let actionRequired = false

          if (cert.status === 'Expired' || daysUntilExpiry < 0) {
            status = 'expired'
            riskLevel = 'critical'
            actionRequired = true
          } else if (cert.status === 'Expiring_Soon' || daysUntilExpiry <= 30) {
            status = 'expiring'
            riskLevel = daysUntilExpiry <= 7 ? 'high' : 'medium'
            actionRequired = daysUntilExpiry <= 14
          }

          // Higher risk for employees with critical system access
          if (employee.accessRights.some(access => access.riskLevel === 'Critical')) {
            if (riskLevel === 'medium') riskLevel = 'high'
            if (riskLevel === 'low') riskLevel = 'medium'
          }

          statuses.push({
            employee,
            certification: cert,
            daysUntilExpiry,
            status,
            riskLevel,
            actionRequired
          })
        })
      })

      setCertificationStatuses(statuses.sort((a, b) => {
        // Sort by risk level first, then by days until expiry
        const riskOrder = { critical: 4, high: 3, medium: 2, low: 1 }
        if (riskOrder[a.riskLevel] !== riskOrder[b.riskLevel]) {
          return riskOrder[b.riskLevel] - riskOrder[a.riskLevel]
        }
        return a.daysUntilExpiry - b.daysUntilExpiry
      }))

    } catch (error) {
      console.error('Failed to load compliance data:', error)
    } finally {
      setLoading(false)
    }
  }

  const regulatoryRequirements: RegulatoryRequirement[] = [
    {
      id: 'aml-directive',
      name: 'Anti-Money Laundering Directive (EU)',
      description: 'All customer-facing staff must complete AML Basic certification annually',
      authority: 'European Banking Authority',
      mandatoryFor: ['Teller', 'SME Lending Advisor', 'Corporate Advisor', 'Branch Manager'],
      status: 'compliant',
      affectedEmployees: 12
    },
    {
      id: 'kyc-requirements',
      name: 'Know Your Customer Requirements',
      description: 'KYC Practitioner certification required for lending and advisory roles',
      authority: 'Financial Market Authority Austria',
      mandatoryFor: ['SME Lending Advisor', 'Corporate Advisor'],
      deadline: '2024-12-31',
      status: 'at_risk',
      affectedEmployees: 6
    },
    {
      id: 'data-protection',
      name: 'GDPR Data Protection Training',
      description: 'Annual data protection training mandatory for all banking staff',
      authority: 'Austrian Data Protection Authority',
      mandatoryFor: ['All Roles'],
      status: 'compliant',
      affectedEmployees: 15
    },
    {
      id: 'operational-risk',
      name: 'Operational Risk Management',
      description: 'Risk assessment certification for management and compliance roles',
      authority: 'Basel Committee on Banking Supervision',
      mandatoryFor: ['Branch Manager', 'Compliance Officer'],
      deadline: '2024-06-30',
      status: 'non_compliant',
      affectedEmployees: 4
    }
  ]

  const filteredStatuses = certificationStatuses.filter(status => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      if (!status.employee.name.toLowerCase().includes(query) &&
          !status.certification.name.toLowerCase().includes(query)) {
        return false
      }
    }

    // Branch filter
    if (selectedBranch !== 'all' && status.employee.branch !== selectedBranch) {
      return false
    }

    // Status filter
    switch (selectedFilter) {
      case 'expiring':
        return status.status === 'expiring'
      case 'expired':
        return status.status === 'expired'
      case 'missing':
        return status.status === 'missing'
      default:
        return true
    }
  })

  const branches = [...new Set(employees.map(e => e.branch))].sort()

  const getRiskBadgeVariant = (riskLevel: string) => {
    switch (riskLevel) {
      case 'critical': return 'destructive'
      case 'high': return 'destructive'
      case 'medium': return 'warning'
      default: return 'secondary'
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'compliant': return 'success'
      case 'at_risk': return 'warning'
      case 'non_compliant': return 'destructive'
      default: return 'secondary'
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
          <div className="h-96 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{t('compliance.board_title_short')}</h1>
          <p className="text-gray-600 mt-1">{t('compliance.board_subtitle_full')}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={loadComplianceData}>
            <RefreshCw className="w-4 h-4 mr-2" />
            {t('compliance.actions.refresh')}
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            {t('compliance.actions.export_report')}
          </Button>
        </div>
      </div>

      {/* Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-[#2494CC]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.employees_total')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.totalEmployees}</p>
              </div>
              <Users className="w-8 h-8 text-[#2494CC]" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.fully_compliant')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.compliantEmployees}</p>
                <p className="text-xs text-green-600">
                  {Math.round((metrics.compliantEmployees / metrics.totalEmployees) * 100)}% {t('compliance.metrics.percent_compliant')}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.expiring_soon')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.expiringCertifications}</p>
                <p className="text-xs text-orange-600">{t('compliance.metrics.next_30_days')}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.high_risk')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.highRiskEmployees}</p>
                <p className="text-xs text-red-600">{t('compliance.metrics.immediate_attention')}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.pending_training')}</p>
                <p className="text-xl font-bold text-gray-900">{metrics.pendingTraining}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.violations')}</p>
                <p className="text-xl font-bold text-gray-900">{metrics.regulatoryViolations}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Target className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.audit_ready')}</p>
                <p className="text-xl font-bold text-gray-900">{metrics.auditReadiness}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('compliance.metrics.compliance_trend')}</p>
                <p className="text-xl font-bold text-green-600">+5.2%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="certifications" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">{t('compliance.tabs.overview_label')}</TabsTrigger>
          <TabsTrigger value="certifications">{t('compliance.tabs.certifications_label')}</TabsTrigger>
          <TabsTrigger value="regulatory">{t('compliance.tabs.regulatory_label')}</TabsTrigger>
          <TabsTrigger value="audit">{t('compliance.tabs.audit_label')}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Compliance Overview Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>{t('compliance.overview.status_title')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">{t('compliance.overview.trends_chart')}</p>
                    <p className="text-sm text-gray-500">{t('compliance.overview.analytics_coming')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Risk Heat Map */}
            <Card>
              <CardHeader>
                <CardTitle>{t('compliance.overview.risk_distribution')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {branches.map(branch => {
                    const branchEmployees = employees.filter(e => e.branch === branch)
                    const riskCount = branchEmployees.filter(emp =>
                      emp.accessRights.some(access => access.riskLevel === 'High' || access.riskLevel === 'Critical')
                    ).length
                    const riskPercentage = (riskCount / branchEmployees.length) * 100

                    return (
                      <div key={branch} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Building2 className="w-5 h-5 text-gray-400" />
                          <div>
                            <p className="font-medium text-gray-900">{branch}</p>
                            <p className="text-sm text-gray-600">{branchEmployees.length} {t('compliance.overview.employees')}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-gray-900">{riskCount} {t('compliance.overview.high_risk')}</p>
                          <Badge variant={riskPercentage > 30 ? 'destructive' : riskPercentage > 15 ? 'warning' : 'success'}>
                            {Math.round(riskPercentage)}%
                          </Badge>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="certifications" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                      placeholder={t('compliance.search_placeholder')}
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value as any)}
                  className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
                >
                  <option value="all">{t('compliance.filters.all')}</option>
                  <option value="expiring">{t('compliance.filters.expiring')}</option>
                  <option value="expired">{t('compliance.filters.expired')}</option>
                  <option value="missing">{t('compliance.filters.missing')}</option>
                </select>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
                >
                  <option value="all">{t('compliance.filters.all_branches')}</option>
                  {branches.map(branch => (
                    <option key={branch} value={branch}>{branch}</option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Certifications Table */}
          <Card>
            <CardHeader>
              <CardTitle>{t('compliance.certifications.status_title')} ({filteredStatuses.length} {t('audit.entries_count')})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredStatuses.map((status, index) => (
                  <div key={`${status.employee.id}-${status.certification.id}`} 
                       className={`p-4 rounded-lg border ${
                         status.actionRequired ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-white'
                       }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={status.employee.photo} />
                          <AvatarFallback className="bg-[#2494CC] text-white">
                            {getInitials(status.employee.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <h4 className="font-semibold text-gray-900">{status.employee.name}</h4>
                            <Badge variant="outline" className="text-xs">
                              {status.employee.currentRole.name}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">{status.certification.name}</p>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-xs text-gray-500">{status.employee.branch}</span>
                            <span className="text-xs text-gray-500">
                              {t('compliance.certifications.expires')}: {formatDate(status.certification.validUntil)}
                            </span>
                            {status.daysUntilExpiry >= 0 && (
                              <span className={`text-xs ${
                                status.daysUntilExpiry <= 7 ? 'text-red-600' :
                                status.daysUntilExpiry <= 30 ? 'text-orange-600' : 'text-gray-500'
                              }`}>
                                {status.daysUntilExpiry} {t('compliance.certifications.days_remaining')}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge variant={getRiskBadgeVariant(status.riskLevel) as any}>
                          {status.riskLevel.toUpperCase()}
                        </Badge>
                        {status.actionRequired && (
                          <Badge variant="destructive" className="animate-pulse">
                            {t('compliance.certifications.action_required')}
                          </Badge>
                        )}
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            {t('compliance.certifications.view_details')}
                          </Button>
                          {status.actionRequired && (
                            <Button size="sm" className="bg-[#F7A400] hover:bg-[#e09500]">
                              <Calendar className="w-4 h-4 mr-1" />
                              {t('compliance.certifications.schedule_training')}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regulatory" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('compliance.regulatory.requirements_title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regulatoryRequirements.map(req => (
                  <div key={req.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Scale className="w-5 h-5 text-gray-400" />
                          <h4 className="font-semibold text-gray-900">{req.name}</h4>
                          <Badge variant={getStatusBadgeVariant(req.status) as any}>
                            {req.status.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{req.description}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{t('compliance.regulatory.authority_label')}: {req.authority}</span>
                          <span>{t('compliance.regulatory.affected_label')}: {req.affectedEmployees} {t('compliance.overview.employees')}</span>
                          {req.deadline && (
                            <span className="text-orange-600">{t('compliance.regulatory.deadline_label')}: {formatDate(req.deadline)}</span>
                          )}
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        <FileText className="w-4 h-4 mr-1" />
                        {t('compliance.certifications.view_details')}
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {req.mandatoryFor.map(role => (
                        <Badge key={role} variant="outline" className="text-xs">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('compliance.audit.trail_title')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">{t('compliance.audit.integration_title')}</h3>
                <p className="text-gray-600 mb-4">
                  {t('compliance.audit.integration_desc')}
                </p>
                <Button variant="outline">
                  <Download className="w-4 h-4 mr-2" />
                  {t('compliance.audit.export_report')}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}