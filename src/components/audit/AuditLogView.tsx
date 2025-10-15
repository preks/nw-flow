import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Activity, 
  Shield, 
  User, 
  Key, 
  FileText, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Search,
  Filter,
  Download,
  Calendar,
  Eye,
  RefreshCw,
  Building2,
  Database,
  Lock,
  UserCheck,
  CreditCard,
  Scale,
  Gavel,
  TrendingUp,
  BarChart3,
  AlertCircle,
  Info
} from 'lucide-react'
import { AuditLog, Employee } from '@/types'
import { auditLogs, employees } from '@/data/mockData'
import { formatDate, formatDateTime, getInitials } from '@/lib/utils'
import { t } from '@/lib/translations'

interface AuditMetrics {
  totalLogs: number
  securityEvents: number
  complianceEvents: number
  hrEvents: number
  systemEvents: number
  accessEvents: number
  criticalEvents: number
  todayEvents: number
}

interface AuditFilter {
  category: string
  actor: string
  entity: string
  dateRange: string
  severity: string
  branch: string
}

export function AuditLogView() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [filteredLogs, setFilteredLogs] = useState<AuditLog[]>([])
  const [metrics, setMetrics] = useState<AuditMetrics>({
    totalLogs: 0,
    securityEvents: 0,
    complianceEvents: 0,
    hrEvents: 0,
    systemEvents: 0,
    accessEvents: 0,
    criticalEvents: 0,
    todayEvents: 0
  })
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<AuditFilter>({
    category: 'all',
    actor: 'all',
    entity: 'all',
    dateRange: 'all',
    severity: 'all',
    branch: 'all'
  })
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null)

  useEffect(() => {
    loadAuditLogs()
  }, [])

  useEffect(() => {
    filterLogs()
  }, [logs, searchQuery, filters])

  const loadAuditLogs = async () => {
    try {
      // In a real app, this would fetch from an API
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Generate additional banking-specific audit logs
      const additionalLogs = generateBankingAuditLogs()
      const allLogs = [...auditLogs, ...additionalLogs].sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      
      setLogs(allLogs)
      
      // Calculate metrics
      const today = new Date().toDateString()
      const calculatedMetrics: AuditMetrics = {
        totalLogs: allLogs.length,
        securityEvents: allLogs.filter(log => log.category === 'Security').length,
        complianceEvents: allLogs.filter(log => log.category === 'Compliance').length,
        hrEvents: allLogs.filter(log => log.category === 'HR').length,
        systemEvents: allLogs.filter(log => log.category === 'System').length,
        accessEvents: allLogs.filter(log => log.category === 'Access').length,
        criticalEvents: allLogs.filter(log => 
          log.action.includes('Failed') || 
          log.action.includes('Suspended') || 
          log.action.includes('Violation') ||
          log.action.includes('Breach')
        ).length,
        todayEvents: allLogs.filter(log => 
          new Date(log.timestamp).toDateString() === today
        ).length
      }
      
      setMetrics(calculatedMetrics)
    } catch (error) {
      console.error('Failed to load audit logs:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateBankingAuditLogs = (): AuditLog[] => {
    const bankingLogs: AuditLog[] = [
      {
        id: 'audit-banking-1',
        actor: 'emp-3',
        actorName: 'Thomas Müller',
        action: 'Customer Data Access',
        entity: 'CustomerRecord',
        entityId: 'cust-12345',
        before: { accessLevel: 'none' },
        after: { accessLevel: 'read', purpose: 'loan_application_review' },
        explanation: 'Accessed customer financial records for SME loan application review under KYC compliance',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        category: 'Access'
      },
      {
        id: 'audit-banking-2',
        actor: 'system',
        actorName: 'AML Monitoring System',
        action: 'Suspicious Transaction Alert',
        entity: 'Transaction',
        entityId: 'txn-98765',
        explanation: 'Automated AML system flagged transaction exceeding €10,000 threshold for manual review',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        category: 'Compliance'
      },
      {
        id: 'audit-banking-3',
        actor: 'emp-4',
        actorName: 'Lisa Hoffmann',
        action: 'Corporate Account Opening',
        entity: 'Account',
        entityId: 'acc-corp-456',
        before: { status: 'pending' },
        after: { status: 'active', complianceCheck: 'completed' },
        explanation: 'Corporate banking account activated after successful KYC and due diligence verification',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        category: 'Compliance'
      },
      {
        id: 'audit-banking-4',
        actor: 'emp-5',
        actorName: 'Stefan Gruber',
        action: 'Failed Login Attempt',
        entity: 'UserSession',
        entityId: 'session-failed-789',
        explanation: 'Multiple failed login attempts detected from unusual IP address - account temporarily locked',
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
        category: 'Security'
      },
      {
        id: 'audit-banking-5',
        actor: 'emp-6',
        actorName: 'Maria Huber',
        action: 'Regulatory Report Generated',
        entity: 'Report',
        entityId: 'reg-report-2024-01',
        explanation: 'Monthly AML compliance report generated for Austrian Financial Market Authority submission',
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
        category: 'Compliance'
      },
      {
        id: 'audit-banking-6',
        actor: 'emp-2',
        actorName: 'Anna Schmidt',
        action: 'Cash Transaction Processed',
        entity: 'Transaction',
        entityId: 'txn-cash-321',
        before: { amount: 0 },
        after: { amount: 8500, currency: 'EUR', reportable: true },
        explanation: 'Large cash deposit processed with mandatory reporting to financial intelligence unit',
        timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
        category: 'Compliance'
      },
      {
        id: 'audit-banking-7',
        actor: 'emp-1',
        actorName: 'Michael Weber',
        action: 'Credit Limit Approval',
        entity: 'CreditFacility',
        entityId: 'credit-sme-789',
        before: { limit: 0, status: 'pending' },
        after: { limit: 250000, status: 'approved', collateral: 'verified' },
        explanation: 'SME credit facility approved after risk assessment and collateral verification',
        timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000).toISOString(),
        category: 'HR'
      },
      {
        id: 'audit-banking-8',
        actor: 'system',
        actorName: 'Core Banking System',
        action: 'Daily Reconciliation Completed',
        entity: 'Reconciliation',
        entityId: 'recon-daily-2024-01-17',
        explanation: 'Automated daily reconciliation completed successfully - all transactions balanced',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        category: 'System'
      },
      {
        id: 'audit-banking-9',
        actor: 'emp-6',
        actorName: 'Maria Huber',
        action: 'GDPR Data Request Processed',
        entity: 'DataRequest',
        entityId: 'gdpr-req-456',
        before: { status: 'received' },
        after: { status: 'completed', dataProvided: true },
        explanation: 'Customer GDPR data portability request processed within regulatory 30-day timeframe',
        timestamp: new Date(Date.now() - 28 * 60 * 60 * 1000).toISOString(),
        category: 'Compliance'
      },
      {
        id: 'audit-banking-10',
        actor: 'emp-8',
        actorName: 'Sandra Wagner',
        action: 'Branch Vault Access',
        entity: 'VaultAccess',
        entityId: 'vault-wels-001',
        before: { accessTime: null },
        after: { accessTime: new Date().toISOString(), purpose: 'cash_replenishment' },
        explanation: 'Dual-control vault access for ATM cash replenishment with witness verification',
        timestamp: new Date(Date.now() - 32 * 60 * 60 * 1000).toISOString(),
        category: 'Security'
      }
    ]
    
    return bankingLogs
  }

  const filterLogs = () => {
    let filtered = [...logs]

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(log =>
        log.action.toLowerCase().includes(query) ||
        log.actorName.toLowerCase().includes(query) ||
        log.explanation.toLowerCase().includes(query) ||
        log.entity.toLowerCase().includes(query)
      )
    }

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(log => log.category === filters.category)
    }

    // Actor filter
    if (filters.actor !== 'all') {
      filtered = filtered.filter(log => log.actor === filters.actor)
    }

    // Entity filter
    if (filters.entity !== 'all') {
      filtered = filtered.filter(log => log.entity === filters.entity)
    }

    // Date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date()
      let cutoffDate = new Date()
      
      switch (filters.dateRange) {
        case 'today':
          cutoffDate.setHours(0, 0, 0, 0)
          break
        case 'week':
          cutoffDate.setDate(now.getDate() - 7)
          break
        case 'month':
          cutoffDate.setMonth(now.getMonth() - 1)
          break
        case 'quarter':
          cutoffDate.setMonth(now.getMonth() - 3)
          break
      }
      
      filtered = filtered.filter(log => new Date(log.timestamp) >= cutoffDate)
    }

    // Severity filter (based on action keywords)
    if (filters.severity !== 'all') {
      const criticalKeywords = ['Failed', 'Suspended', 'Violation', 'Breach', 'Alert']
      const mediumKeywords = ['Modified', 'Updated', 'Changed', 'Processed']
      
      filtered = filtered.filter(log => {
        const isCritical = criticalKeywords.some(keyword => log.action.includes(keyword))
        const isMedium = mediumKeywords.some(keyword => log.action.includes(keyword))
        
        switch (filters.severity) {
          case 'critical':
            return isCritical
          case 'medium':
            return isMedium && !isCritical
          case 'low':
            return !isCritical && !isMedium
          default:
            return true
        }
      })
    }

    // Branch filter (based on actor's branch)
    if (filters.branch !== 'all') {
      filtered = filtered.filter(log => {
        const actor = employees.find(emp => emp.id === log.actor)
        return actor?.branch === filters.branch
      })
    }

    setFilteredLogs(filtered)
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Security':
        return <Shield className="w-4 h-4" />
      case 'Compliance':
        return <Scale className="w-4 h-4" />
      case 'HR':
        return <User className="w-4 h-4" />
      case 'Access':
        return <Key className="w-4 h-4" />
      case 'System':
        return <Database className="w-4 h-4" />
      default:
        return <Activity className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Security':
        return 'text-red-600 bg-red-100'
      case 'Compliance':
        return 'text-orange-600 bg-orange-100'
      case 'HR':
        return 'text-blue-600 bg-blue-100'
      case 'Access':
        return 'text-purple-600 bg-purple-100'
      case 'System':
        return 'text-gray-600 bg-gray-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  const getSeverityBadge = (action: string) => {
    const criticalKeywords = ['Failed', 'Suspended', 'Violation', 'Breach', 'Alert']
    const mediumKeywords = ['Modified', 'Updated', 'Changed', 'Processed']
    
    const isCritical = criticalKeywords.some(keyword => action.includes(keyword))
    const isMedium = mediumKeywords.some(keyword => action.includes(keyword))
    
    if (isCritical) {
      return <Badge variant="destructive" className="text-xs">Critical</Badge>
    } else if (isMedium) {
      return <Badge variant="warning" className="text-xs">Medium</Badge>
    } else {
      return <Badge variant="secondary" className="text-xs">Low</Badge>
    }
  }

  const exportLogs = (format: 'csv' | 'json') => {
    const dataToExport = filteredLogs.map(log => ({
      timestamp: log.timestamp,
      actor: log.actorName,
      action: log.action,
      entity: log.entity,
      entityId: log.entityId,
      category: log.category,
      explanation: log.explanation,
      before: log.before ? JSON.stringify(log.before) : '',
      after: log.after ? JSON.stringify(log.after) : ''
    }))

    if (format === 'csv') {
      const headers = Object.keys(dataToExport[0]).join(',')
      const csvContent = [
        headers,
        ...dataToExport.map(row => Object.values(row).map(val => `"${val}"`).join(','))
      ].join('\n')
      
      const blob = new Blob([csvContent], { type: 'text/csv' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`
      a.click()
    } else {
      const jsonContent = JSON.stringify(dataToExport, null, 2)
      const blob = new Blob([jsonContent], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `audit-logs-${new Date().toISOString().split('T')[0]}.json`
      a.click()
    }
  }

  const branches = [...new Set(employees.map(e => e.branch))].sort()
  const categories = [...new Set(logs.map(l => l.category))].sort()
  const entities = [...new Set(logs.map(l => l.entity))].sort()
  const actors = [...new Set(logs.map(l => l.actorName))].sort()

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
          <h1 className="text-2xl font-bold text-gray-900">{t('audit.title_banking')}</h1>
          <p className="text-gray-600 mt-1">{t('audit.subtitle_banking')}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={loadAuditLogs}>
            <RefreshCw className="w-4 h-4 mr-2" />
            {t('audit.actions.refresh')}
          </Button>
          <Button variant="outline" onClick={() => exportLogs('csv')}>
            <Download className="w-4 h-4 mr-2" />
            {t('audit.actions.export_csv')}
          </Button>
          <Button variant="outline" onClick={() => exportLogs('json')}>
            <Download className="w-4 h-4 mr-2" />
            {t('audit.actions.export_json')}
          </Button>
        </div>
      </div>

      {/* Metrics Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-[#2494CC]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.audit_logs')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.totalLogs}</p>
              </div>
              <Activity className="w-8 h-8 text-[#2494CC]" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.security')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.securityEvents}</p>
              </div>
              <Shield className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.compliance')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.complianceEvents}</p>
              </div>
              <Scale className="w-8 h-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.access')}</p>
                <p className="text-2xl font-bold text-gray-900">{metrics.accessEvents}</p>
              </div>
              <Key className="w-8 h-8 text-purple-500" />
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
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.hr')}</p>
                <p className="text-xl font-bold text-gray-900">{metrics.hrEvents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Database className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.system')}</p>
                <p className="text-xl font-bold text-gray-900">{metrics.systemEvents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.critical')}</p>
                <p className="text-xl font-bold text-gray-900">{metrics.criticalEvents}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('audit.metrics.today')}</p>
                <p className="text-xl font-bold text-gray-900">{metrics.todayEvents}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder={t('audit.search_placeholder')}
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Filter Row */}
            <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
              <select
                value={filters.category}
                onChange={(e) => setFilters({...filters, category: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="all">{t('audit.filters.all_categories')}</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              <select
                value={filters.actor}
                onChange={(e) => setFilters({...filters, actor: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="all">{t('audit.filters.all_actors')}</option>
                {actors.map(actor => (
                  <option key={actor} value={actor}>{actor}</option>
                ))}
              </select>

              <select
                value={filters.entity}
                onChange={(e) => setFilters({...filters, entity: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="all">{t('audit.filters.all_entities')}</option>
                {entities.map(entity => (
                  <option key={entity} value={entity}>{entity}</option>
                ))}
              </select>

              <select
                value={filters.dateRange}
                onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="all">{t('audit.filters.all_dates')}</option>
                <option value="today">{t('audit.filters.today')}</option>
                <option value="week">{t('audit.filters.last_week')}</option>
                <option value="month">{t('audit.filters.last_month')}</option>
                <option value="quarter">{t('audit.filters.last_quarter')}</option>
              </select>

              <select
                value={filters.severity}
                onChange={(e) => setFilters({...filters, severity: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="all">{t('audit.filters.all_severity')}</option>
                <option value="critical">{t('audit.severity.critical')}</option>
                <option value="medium">{t('audit.severity.medium')}</option>
                <option value="low">{t('audit.severity.low')}</option>
              </select>

              <select
                value={filters.branch}
                onChange={(e) => setFilters({...filters, branch: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="all">{t('audit.filters.all_branches')}</option>
                {branches.map(branch => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Audit Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>{t('audit.log_entries')} ({filteredLogs.length} {t('audit.entries_count')})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredLogs.map((log) => {
              const actor = employees.find(emp => emp.id === log.actor)
              
              return (
                <div key={log.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      {/* Actor Avatar */}
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={actor?.photo} />
                        <AvatarFallback className="bg-[#2494CC] text-white">
                          {log.actorName === 'NEWWORK System' || log.actorName.includes('System') ? 
                            'SYS' : getInitials(log.actorName)
                          }
                        </AvatarFallback>
                      </Avatar>

                      {/* Log Details */}
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-semibold text-gray-900">{log.action}</h4>
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getCategoryColor(log.category)}`}>
                            {getCategoryIcon(log.category)}
                            <span className="ml-1">{t(`audit.category.${log.category.toLowerCase()}`)}</span>
                          </div>
                          {getSeverityBadge(log.action)}
                        </div>
                        
                        <p className="text-sm text-gray-600 mb-2">{log.explanation}</p>
                        
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center">
                            <User className="w-3 h-3 mr-1" />
                            {log.actorName}
                          </span>
                          <span className="flex items-center">
                            <Database className="w-3 h-3 mr-1" />
                            {log.entity}: {log.entityId}
                          </span>
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {formatDateTime(log.timestamp)}
                          </span>
                          {actor?.branch && (
                            <span className="flex items-center">
                              <Building2 className="w-3 h-3 mr-1" />
                              {actor.branch}
                            </span>
                          )}
                        </div>

                        {/* Before/After Changes */}
                        {(log.before || log.after) && (
                          <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                              {log.before && (
                                <div>
                                  <span className="font-medium text-red-600">{t('audit.before_state')}:</span>
                                  <pre className="mt-1 text-gray-600 whitespace-pre-wrap">
                                    {JSON.stringify(log.before, null, 2)}
                                  </pre>
                                </div>
                              )}
                              {log.after && (
                                <div>
                                  <span className="font-medium text-green-600">{t('audit.after_state')}:</span>
                                  <pre className="mt-1 text-gray-600 whitespace-pre-wrap">
                                    {JSON.stringify(log.after, null, 2)}
                                  </pre>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedLog(log)}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        {t('audit.actions.view_details')}
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <Activity className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">{t('audit.no_logs')}</h3>
              <p className="text-gray-600">{t('audit.adjust_filters')}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Log Detail Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedLog(null)}>
          <Card className="max-w-2xl w-full max-h-[80vh] overflow-y-auto bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{t('audit.modal_title')}</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => setSelectedLog(null)} className="text-gray-500 hover:text-gray-700">
                  <span className="text-xl">×</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 bg-white">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">{t('audit.log_id')}</label>
                  <p className="font-mono text-sm">{selectedLog.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">{t('audit.timestamp')}</label>
                  <p className="text-sm">{formatDateTime(selectedLog.timestamp)}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">{t('audit.actor')}</label>
                  <p className="text-sm">{selectedLog.actorName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">{t('audit.category')}</label>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${getCategoryColor(selectedLog.category)}`}>
                    {getCategoryIcon(selectedLog.category)}
                    <span className="ml-1">{t(`audit.category.${selectedLog.category.toLowerCase()}`)}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-600">{t('audit.action')}</label>
                <p className="text-sm font-semibold">{selectedLog.action}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">{t('audit.entity')}</label>
                <p className="text-sm">{selectedLog.entity}: {selectedLog.entityId}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-600">{t('audit.explanation')}</label>
                <p className="text-sm">{selectedLog.explanation}</p>
              </div>
              
              {selectedLog.before && (
                <div>
                  <label className="text-sm font-medium text-red-600">{t('audit.before_state')}</label>
                  <pre className="text-xs bg-red-50 p-3 rounded border overflow-x-auto text-gray-800">
                    {JSON.stringify(selectedLog.before, null, 2)}
                  </pre>
                </div>
              )}

              {selectedLog.after && (
                <div>
                  <label className="text-sm font-medium text-green-600">{t('audit.after_state')}</label>
                  <pre className="text-xs bg-green-50 p-3 rounded border overflow-x-auto text-gray-800">
                    {JSON.stringify(selectedLog.after, null, 2)}
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}