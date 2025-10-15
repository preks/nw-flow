import React, { useState } from 'react'
import { Sidebar } from './components/layout/Sidebar'
import { Header } from './components/layout/Header'
import { DashboardView } from './components/dashboard/DashboardView'
import { EmployeeDirectory } from './components/employees/EmployeeDirectory'
import { EmployeeProfile } from './components/employees/EmployeeProfile'
import { FlowsView } from './components/flows/FlowsView'
import { ComplianceBoard } from './components/compliance/ComplianceBoard'
import { AuditLogView } from './components/audit/AuditLogView'
import { Employee } from './types'
import { t } from './lib/translations'
import { useToast } from './components/ui/toast'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null)
  const { showToast } = useToast()

  const handleViewChange = (view: string) => {
    setCurrentView(view)
    setSelectedEmployee(null)
    setSelectedFlowId(null)
  }

  const handleEmployeeSelect = (employee: Employee) => {
    setSelectedEmployee(employee)
  }

  const handleBackToDirectory = () => {
    setSelectedEmployee(null)
  }

  const handleFlowStarted = (flowId: string) => {
    setCurrentView('flows')
    setSelectedFlowId(flowId)
    showToast('Flow erfolgreich gestartet! Der Flow wird jetzt ausgeführt.', 'success')
  }

  const handleFlowOpened = () => {
    setSelectedFlowId(null)
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    // If searching, automatically switch to employees view
    if (query && currentView !== 'employees') {
      setCurrentView('employees')
    }
  }

  const renderMainContent = () => {
    if (selectedEmployee) {
      return (
        <EmployeeProfile 
          employee={selectedEmployee} 
          onBack={handleBackToDirectory}
          onFlowStarted={handleFlowStarted}
        />
      )
    }

    switch (currentView) {
      case 'dashboard':
        return <DashboardView />
      case 'employees':
        return (
          <EmployeeDirectory 
            onEmployeeSelect={handleEmployeeSelect}
            searchQuery={searchQuery}
          />
        )
      case 'orgchart':
        return (
          <div className="p-6">
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('placeholder.orgchart.title')}</h2>
              <p className="text-gray-600 mb-4">{t('placeholder.orgchart.description')}</p>
              <div className="text-sm text-gray-500">{t('placeholder.orgchart.coming_soon')}</div>
            </div>
          </div>
        )
      case 'flows':
        return <FlowsView selectedFlowId={selectedFlowId} onFlowOpened={handleFlowOpened} />
      case 'requests':
        return (
          <div className="p-6">
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('placeholder.requests.title')}</h2>
              <p className="text-gray-600 mb-4">{t('placeholder.requests.description')}</p>
              <div className="text-sm text-gray-500">{t('placeholder.requests.system')}</div>
            </div>
          </div>
        )
      case 'compliance':
        return <ComplianceBoard />
      case 'audit':
        return <AuditLogView />
      case 'analytics':
        return (
          <div className="p-6">
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('placeholder.analytics.title')}</h2>
              <p className="text-gray-600 mb-4">{t('placeholder.analytics.description')}</p>
              <div className="text-sm text-gray-500">{t('placeholder.analytics.dashboard')}</div>
            </div>
          </div>
        )
      default:
        return <DashboardView />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header - Full Width */}
      <Header currentView={currentView} onSearch={handleSearch} />
      
      {/* Main Layout with Sidebar and Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar currentView={currentView} onViewChange={handleViewChange} />
        
        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {renderMainContent()}
        </main>
      </div>
    </div>
  )
}

export default App