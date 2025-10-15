import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  MapPin, 
  User,
  ChevronRight,
  Users,
  Building2
} from 'lucide-react'
import { employeeService } from '@/services/employeeService'
import { Employee } from '@/types'
import { getInitials } from '@/lib/utils'
import { t } from '@/lib/translations'

interface EmployeeDirectoryProps {
  onEmployeeSelect: (employee: Employee) => void
  searchQuery?: string
}

export function EmployeeDirectory({ onEmployeeSelect, searchQuery = '' }: EmployeeDirectoryProps) {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    branch: '',
    department: '',
    role: '',
    status: ''
  })

  useEffect(() => {
    loadEmployees()
  }, [])

  useEffect(() => {
    filterEmployees()
  }, [employees, searchQuery, filters])

  const loadEmployees = async () => {
    try {
      const data = await employeeService.getAllEmployees()
      setEmployees(data)
    } catch (error) {
      console.error('Failed to load employees:', error)
    } finally {
      setLoading(false)
    }
  }

  const filterEmployees = () => {
    let filtered = [...employees]

    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(emp => 
        emp.name.toLowerCase().includes(query) ||
        emp.email.toLowerCase().includes(query) ||
        emp.currentRole.name.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query)
      )
    }

    // Other filters
    if (filters.branch) {
      filtered = filtered.filter(emp => emp.branch === filters.branch)
    }
    if (filters.department) {
      filtered = filtered.filter(emp => emp.department === filters.department)
    }
    if (filters.role) {
      filtered = filtered.filter(emp => emp.currentRole.id === filters.role)
    }
    if (filters.status) {
      filtered = filtered.filter(emp => emp.status === filters.status)
    }

    setFilteredEmployees(filtered)
  }

  // Get unique values for filters
  const branches = [...new Set(employees.map(e => e.branch))].sort()
  const departments = [...new Set(employees.map(e => e.department))].sort()
  const roles = [...new Set(employees.map(e => e.currentRole.name))].sort()
  const statuses = [...new Set(employees.map(e => e.status))].sort()

  const stats = {
    total: employees.length,
    active: employees.filter(e => e.status === 'Active').length,
    departments: departments.length
  }

  const translateEmployeeStatus = (status: string) => {
    switch (status) {
      case 'Active':
        return t('status.active')
      case 'Pending':
        return t('status.pending')
      case 'Suspended':
        return t('status.suspended')
      default:
        return status
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-12 bg-gray-200 rounded"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('employees.directory_title')}</h1>
        <p className="text-gray-600">{t('employees.directory_subtitle')}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#2494CC]/10 rounded-lg">
                <Users className="w-6 h-6 text-[#2494CC]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('employees.stats.title_total')}</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <User className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('employees.stats.title_active')}</p>
                <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-[#F7A400]/10 rounded-lg">
                <Building2 className="w-6 h-6 text-[#F7A400]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">{t('employees.stats.title_departments')}</p>
                <p className="text-2xl font-bold text-gray-900">{stats.departments}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder={t('employees.search_placeholder')}
                className="pl-10"
                defaultValue={searchQuery}
                onChange={(e) => filterEmployees()}
              />
            </div>

            {/* Filter Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={filters.branch}
                onChange={(e) => setFilters({...filters, branch: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="">{t('employees.filters.all_branches')}</option>
                {branches.map(branch => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>

              <select
                value={filters.department}
                onChange={(e) => setFilters({...filters, department: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="">{t('employees.filters.all_departments')}</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>

              <select
                value={filters.role}
                onChange={(e) => setFilters({...filters, role: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="">{t('employees.filters.all_roles')}</option>
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>

              <select
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
                className="px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2494CC] focus:border-transparent"
              >
                <option value="">{t('employees.filters.all_statuses')}</option>
                {statuses.map(status => (
                  <option key={status} value={status}>{translateEmployeeStatus(status)}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Employee Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEmployees.map(employee => (
          <Card key={employee.id} className="hover:shadow-md transition-shadow cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={employee.photo} />
                    <AvatarFallback className="bg-[#2494CC] text-white">
                      {getInitials(employee.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900 group-hover:text-[#2494CC] transition-colors">
                      {employee.name}
                    </h3>
                    <p className="text-sm text-gray-600">{employee.currentRole.name}</p>
                  </div>
                </div>
                <Badge 
                  variant={
                    employee.status === 'Active' ? 'success' : 
                    employee.status === 'Pending' ? 'warning' : 
                    employee.status === 'Suspended' ? 'destructive' : 'secondary'
                  }
                >
                  {translateEmployeeStatus(employee.status)}
                </Badge>
              </div>

              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{employee.email}</span>
                </div>
                {employee.phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4" />
                    <span>{employee.phone}</span>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Building2 className="w-4 h-4" />
                  <span>{employee.branch}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>{employee.department}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex space-x-1">
                  {employee.certifications.slice(0, 3).map(cert => (
                    <div
                      key={cert.id}
                      className={`w-2 h-2 rounded-full ${
                        cert.status === 'Valid' ? 'bg-green-500' :
                        cert.status === 'Expiring_Soon' ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      title={cert.name}
                    />
                  ))}
                  {employee.certifications.length > 3 && (
                    <span className="text-xs text-gray-500 ml-1">
                      +{employee.certifications.length - 3}
                    </span>
                  )}
                </div>
                
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => onEmployeeSelect(employee)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  {t('employees.view_profile_button')}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('employees.no_employees_found')}</h3>
            <p className="text-gray-600">{t('employees.adjust_search')}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}