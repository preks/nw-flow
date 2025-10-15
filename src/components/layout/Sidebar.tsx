import React from 'react'
import {
  Users,
  GitBranch,
  Shield,
  Activity,
  Home
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { t } from '@/lib/translations'

interface SidebarProps {
  currentView: string
  onViewChange: (view: string) => void
}

const navigationItems = [
  {
    id: 'dashboard',
    title: 'dashboard.title',
    icon: Home,
    description: 'dashboard.description'
  },
  {
    id: 'employees',
    title: 'employees.directory_title',
    icon: Users,
    description: 'employees.directory_description'
  },
  {
    id: 'flows',
    title: 'flows.title',
    icon: GitBranch,
    description: 'flows.description'
  },
  {
    id: 'compliance',
    title: 'compliance.board_title',
    icon: Shield,
    description: 'compliance.board_description'
  },
  {
    id: 'audit',
    title: 'audit.logs_title',
    icon: Activity,
    description: 'audit.logs_description'
  }
]

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const [isExpanded, setIsExpanded] = React.useState(false)

  return (
    <div 
      className={cn(
        "bg-white border-r border-gray-200 h-full flex flex-col transition-all duration-300",
        isExpanded ? "w-64" : "w-16"
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* Navigation */}
      <nav className="flex-1 p-2 space-y-2 pt-6">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-all duration-200 group",
                isActive 
                  ? "bg-[#2494CC] text-white shadow-md" 
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <Icon 
                className={cn(
                  "w-5 h-5 transition-colors flex-shrink-0",
                  isActive ? "text-white" : "text-gray-400 group-hover:text-gray-600"
                )} 
              />
              {isExpanded && (
                <div className="flex-1 min-w-0 flex items-center">
                  <div className="flex-1 min-w-0">
                    <div className={cn(
                      "text-sm font-medium truncate",
                      isActive ? "text-white" : "text-gray-900"
                    )}>
                      {t(item.title)}
                    </div>
                    <div className={cn(
                      "text-xs truncate",
                      isActive ? "text-blue-100" : "text-gray-500"
                    )}>
                      {t(item.description)}
                    </div>
                  </div>
                  {isActive && (
                    <div className="w-2 h-2 bg-[#F7A400] rounded-full animate-pulse ml-2" />
                  )}
                </div>
              )}
              {!isExpanded && isActive && (
                <div className="absolute right-1 w-2 h-2 bg-[#F7A400] rounded-full animate-pulse" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      {isExpanded && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>v2.1.0</span>
            <span>{t('sidebar.flow_ready')}</span>
          </div>
        </div>
      )}
    </div>
  )
}