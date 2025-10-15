import { Employee, Role, OrgUnit, Flow, Certification, AccessBundle, AuditLog } from '@/types'
import { t } from '@/lib/translations'

export const roles: Role[] = [
  {
    id: 'role-1',
    name: t('role.teller'),
    description: t('role.teller_desc'),
    level: 'Junior',
    requiredCertifications: ['cert-1', 'cert-3'],
    accessBundles: ['access-1'],
    salaryBandMin: 35000,
    salaryBandMax: 45000
  },
  {
    id: 'role-2',
    name: t('role.sme_lending'),
    description: t('role.sme_lending_desc'),
    level: 'Senior',
    requiredCertifications: ['cert-1', 'cert-2', 'cert-3'],
    accessBundles: ['access-1', 'access-2'],
    salaryBandMin: 55000,
    salaryBandMax: 75000
  },
  {
    id: 'role-3',
    name: t('role.corporate_advisor'),
    description: t('role.corporate_advisor_desc'),
    level: 'Senior',
    requiredCertifications: ['cert-1', 'cert-2', 'cert-3', 'cert-4'],
    accessBundles: ['access-1', 'access-2', 'access-3'],
    salaryBandMin: 65000,
    salaryBandMax: 85000
  },
  {
    id: 'role-4',
    name: t('role.compliance_officer'),
    description: t('role.compliance_officer_desc'),
    level: 'Lead',
    requiredCertifications: ['cert-1', 'cert-2', 'cert-4'],
    accessBundles: ['access-1', 'access-4'],
    salaryBandMin: 70000,
    salaryBandMax: 90000
  },
  {
    id: 'role-5',
    name: t('role.it_admin'),
    description: t('role.it_admin_desc'),
    level: 'Senior',
    requiredCertifications: ['cert-3'],
    accessBundles: ['access-1', 'access-5'],
    salaryBandMin: 60000,
    salaryBandMax: 80000
  },
  {
    id: 'role-6',
    name: t('role.branch_manager'),
    description: t('role.branch_manager_desc'),
    level: 'Manager',
    requiredCertifications: ['cert-1', 'cert-2', 'cert-3', 'cert-4'],
    accessBundles: ['access-1', 'access-2', 'access-3', 'access-4'],
    salaryBandMin: 85000,
    salaryBandMax: 110000
  }
]

export const certifications: Certification[] = [
  {
    id: 'cert-1',
    name: t('cert.aml_basic'),
    description: t('cert.aml_basic_desc'),
    validUntil: '2024-12-31',
    status: 'Valid',
    issuedBy: 'Bankeninstitut',
    category: 'Compliance'
  },
  {
    id: 'cert-2',
    name: t('cert.kyc_practitioner'),
    description: t('cert.kyc_practitioner_desc'),
    validUntil: '2024-08-15',
    status: 'Expiring_Soon',
    issuedBy: t('authority.fma_austria'),
    category: 'Regulatory'
  },
  {
    id: 'cert-3',
    name: t('cert.infosec_essentials'),
    description: t('cert.infosec_essentials_desc'),
    validUntil: '2025-03-20',
    status: 'Valid',
    issuedBy: 'IT-Sicherheitsrat',
    category: 'Technical'
  },
  {
    id: 'cert-4',
    name: t('cert.risk_assessment'),
    description: t('cert.risk_assessment_desc'),
    validUntil: '2024-06-30',
    status: 'Expired',
    issuedBy: 'Risikomanagement-Institut',
    category: 'Management'
  },
  {
    id: 'cert-5',
    name: t('cert.gdpr_data_protection'),
    description: t('cert.gdpr_data_protection_desc'),
    validUntil: '2024-11-30',
    status: 'Valid',
    issuedBy: t('authority.data_protection_austria'),
    category: 'Regulatory'
  },
  {
    id: 'cert-6',
    name: t('cert.basel_iii'),
    description: t('cert.basel_iii_desc'),
    validUntil: '2024-09-15',
    status: 'Expiring_Soon',
    issuedBy: t('authority.basel_committee'),
    category: 'Regulatory'
  },
  {
    id: 'cert-7',
    name: t('cert.mifid_ii'),
    description: t('cert.mifid_ii_desc'),
    validUntil: '2024-07-20',
    status: 'Expiring_Soon',
    issuedBy: t('authority.esma'),
    category: 'Regulatory'
  },
  {
    id: 'cert-8',
    name: t('cert.operational_risk'),
    description: t('cert.operational_risk_desc'),
    validUntil: '2024-05-10',
    status: 'Expired',
    issuedBy: 'Risikomanagement-Institut',
    category: 'Management'
  }
]

export const accessBundles: AccessBundle[] = [
  {
    id: 'access-1',
    name: 'Kernbank-Zugriff',
    systems: [t('access.core_banking'), t('access.customer_portal'), 'E-Mail'],
    riskLevel: 'Medium',
    description: 'Standard-Zugriff für alle Bankmitarbeiter',
    requires2FA: true
  },
  {
    id: 'access-2',
    name: 'Kreditsysteme',
    systems: [t('access.loan_origination'), t('access.credit_analysis'), t('access.document_vault')],
    riskLevel: 'High',
    description: 'Zugriff auf Kredit- und Darlehenssysteme',
    requires2FA: true
  },
  {
    id: 'access-3',
    name: 'Firmenkunden-Banking',
    systems: [t('access.corporate_portal'), t('access.trade_finance'), t('access.cash_management')],
    riskLevel: 'High',
    description: 'Firmenkunden-Banking-Systemzugriff',
    requires2FA: true
  },
  {
    id: 'access-4',
    name: 'Compliance-Tools',
    systems: [t('access.aml_monitor'), t('access.regulatory_reporting'), t('access.audit_trail')],
    riskLevel: 'Critical',
    description: 'Compliance- und regulatorische Systeme',
    requires2FA: true
  },
  {
    id: 'access-5',
    name: 'IT-Administration',
    systems: [t('access.server_admin'), t('access.network_monitor'), t('access.security_console')],
    riskLevel: 'Critical',
    description: 'IT-Infrastruktur-Administration',
    requires2FA: true
  }
]

export const orgUnits: OrgUnit[] = [
  {
    id: 'org-1',
    name: 'NEWWORK Bank',
    type: 'Division',
    managerId: 'emp-1'
  },
  {
    id: 'org-2',
    name: 'Linz Headquarters',
    type: 'Branch',
    parentId: 'org-1',
    managerId: 'emp-2'
  },
  {
    id: 'org-3',
    name: 'Wels Branch',
    type: 'Branch',
    parentId: 'org-1',
    managerId: 'emp-8'
  },
  {
    id: 'org-4',
    name: 'Steyr Branch',
    type: 'Branch',
    parentId: 'org-1',
    managerId: 'emp-12'
  },
  {
    id: 'org-5',
    name: 'IT Department',
    type: 'Department',
    parentId: 'org-2',
    managerId: 'emp-5'
  },
  {
    id: 'org-6',
    name: 'Compliance Department',
    type: 'Department',
    parentId: 'org-2',
    managerId: 'emp-6'
  }
]

export const employees: Employee[] = [
  {
    id: 'emp-1',
    name: 'Michael Weber',
    email: 'michael.weber@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.executive'),
    currentRole: roles[5], // Branch Manager
    certifications: [certifications[0], certifications[1], certifications[2]],
    accessRights: [accessBundles[0], accessBundles[1], accessBundles[2], accessBundles[3]],
    status: 'Active',
    hireDate: '2015-03-15',
    phone: '+43 732 123456',
    location: 'Linz, Austria'
  },
  {
    id: 'emp-2',
    name: 'Anna Schmidt',
    email: 'anna.schmidt@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.customer_service'),
    currentRole: roles[0], // Teller
    certifications: [certifications[0], certifications[2], certifications[4]],
    accessRights: [accessBundles[0]],
    managerId: 'emp-1',
    status: 'Active',
    hireDate: '2020-08-10',
    phone: '+43 732 123457'
  },
  {
    id: 'emp-3',
    name: 'Thomas Müller',
    email: 'thomas.mueller@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.lending'),
    currentRole: roles[1], // SME Lending Advisor
    certifications: [certifications[0], certifications[1], certifications[2], certifications[5]],
    accessRights: [accessBundles[0], accessBundles[1]],
    managerId: 'emp-1',
    status: 'Active',
    hireDate: '2018-05-20'
  },
  {
    id: 'emp-4',
    name: 'Lisa Hoffmann',
    email: 'lisa.hoffmann@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.corporate_banking'),
    currentRole: roles[2], // Corporate Advisor
    certifications: [certifications[0], certifications[1], certifications[2], certifications[6]],
    accessRights: [accessBundles[0], accessBundles[1], accessBundles[2]],
    managerId: 'emp-1',
    status: 'Active',
    hireDate: '2017-11-12'
  },
  {
    id: 'emp-5',
    name: 'Stefan Gruber',
    email: 'stefan.gruber@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.it'),
    currentRole: roles[4], // IT Administrator
    certifications: [certifications[2], certifications[4]],
    accessRights: [accessBundles[0], accessBundles[4]],
    managerId: 'emp-1',
    status: 'Active',
    hireDate: '2019-02-28'
  },
  {
    id: 'emp-6',
    name: 'Maria Huber',
    email: 'maria.huber@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.compliance'),
    currentRole: roles[3], // Compliance Officer
    certifications: [certifications[0], certifications[1], certifications[3], certifications[7]],
    accessRights: [accessBundles[0], accessBundles[3]],
    managerId: 'emp-1',
    status: 'Active',
    hireDate: '2016-09-05'
  },
  {
    id: 'emp-7',
    name: 'Peter Bauer',
    email: 'peter.bauer@newwork.bank',
    branch: t('branch.wels'),
    department: t('dept.customer_service'),
    currentRole: roles[0], // Teller
    certifications: [certifications[0], certifications[2], certifications[4]],
    accessRights: [accessBundles[0]],
    managerId: 'emp-8',
    status: 'Active',
    hireDate: '2021-01-15'
  },
  {
    id: 'emp-8',
    name: 'Sandra Wagner',
    email: 'sandra.wagner@newwork.bank',
    branch: t('branch.wels'),
    department: t('dept.management'),
    currentRole: roles[5], // Branch Manager
    certifications: [certifications[0], certifications[1], certifications[2], certifications[4]],
    accessRights: [accessBundles[0], accessBundles[1], accessBundles[2]],
    status: 'Active',
    hireDate: '2014-07-22'
  },
  {
    id: 'emp-9',
    name: 'Robert Fischer',
    email: 'robert.fischer@newwork.bank',
    branch: t('branch.wels'),
    department: t('dept.lending'),
    currentRole: roles[1], // SME Lending Advisor
    certifications: [certifications[0], certifications[1], certifications[2], certifications[5]],
    accessRights: [accessBundles[0], accessBundles[1]],
    managerId: 'emp-8',
    status: 'Active',
    hireDate: '2019-04-18'
  },
  {
    id: 'emp-10',
    name: 'Julia Schwarz',
    email: 'julia.schwarz@newwork.bank',
    branch: t('branch.wels'),
    department: t('dept.customer_service'),
    currentRole: roles[0], // Teller
    certifications: [certifications[0], certifications[2], certifications[4]],
    accessRights: [accessBundles[0]],
    managerId: 'emp-8',
    status: 'Pending',
    hireDate: '2024-01-08'
  },
  {
    id: 'emp-11',
    name: 'Andreas Wolf',
    email: 'andreas.wolf@newwork.bank',
    branch: t('branch.steyr'),
    department: t('dept.customer_service'),
    currentRole: roles[0], // Teller
    certifications: [certifications[0], certifications[4]],
    accessRights: [accessBundles[0]],
    managerId: 'emp-12',
    status: 'Active',
    hireDate: '2020-11-30'
  },
  {
    id: 'emp-12',
    name: 'Christine Lang',
    email: 'christine.lang@newwork.bank',
    branch: t('branch.steyr'),
    department: t('dept.management'),
    currentRole: roles[5], // Branch Manager
    certifications: [certifications[0], certifications[1], certifications[2], certifications[4]],
    accessRights: [accessBundles[0], accessBundles[1], accessBundles[2]],
    status: 'Active',
    hireDate: '2013-12-02'
  },
  {
    id: 'emp-13',
    name: 'Martin Steiner',
    email: 'martin.steiner@newwork.bank',
    branch: t('branch.steyr'),
    department: t('dept.lending'),
    currentRole: roles[1], // SME Lending Advisor
    certifications: [certifications[0], certifications[1], certifications[5]],
    accessRights: [accessBundles[0], accessBundles[1]],
    managerId: 'emp-12',
    status: 'Active',
    hireDate: '2018-06-14'
  },
  {
    id: 'emp-14',
    name: 'Eva Zimmermann',
    email: 'eva.zimmermann@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.hr'),
    currentRole: roles[3], // Compliance Officer (HR focus)
    certifications: [certifications[0], certifications[1], certifications[4]],
    accessRights: [accessBundles[0], accessBundles[3]],
    managerId: 'emp-1',
    status: 'Active',
    hireDate: '2017-03-25'
  },
  {
    id: 'emp-15',
    name: 'Daniel Berger',
    email: 'daniel.berger@newwork.bank',
    branch: t('branch.linz_hq'),
    department: t('dept.customer_service'),
    currentRole: roles[0], // Teller
    certifications: [certifications[0], certifications[2], certifications[7]],
    accessRights: [accessBundles[0]],
    managerId: 'emp-1',
    status: 'Suspended',
    hireDate: '2022-09-12'
  }
]

// Add manager references
employees.forEach(emp => {
  if (emp.managerId) {
    emp.manager = employees.find(m => m.id === emp.managerId)
  }
})

export const flows: Flow[] = [
  {
    id: 'flow-1',
    type: 'Role_Change',
    title: 'Role Change: Anna Schmidt → SME Lending Advisor',
    employeeId: 'emp-2',
    employee: employees[1],
    status: 'Active',
    createdAt: '2024-01-15T09:00:00Z',
    createdBy: 'emp-1',
    priority: 'High',
    steps: [
      {
        id: 'step-1',
        title: 'Position Availability Check',
        description: 'Verify SME Lending Advisor position is available in current department',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2024-01-17T17:00:00Z',
        completedAt: '2024-01-16T14:30:00Z',
        notes: 'Position confirmed available. Budget approved.',
        order: 1
      },
      {
        id: 'step-2',
        title: 'Certification Verification',
        description: 'Ensure employee has required certifications for SME Lending Advisor role',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-20T17:00:00Z',
        notes: 'KYC certification needs renewal before role change',
        order: 2
      },
      {
        id: 'step-3',
        title: 'Access Rights Update',
        description: 'Provision access to Lending Systems and update permissions',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-22T17:00:00Z',
        order: 3
      },
      {
        id: 'step-4',
        title: 'Training Assignment',
        description: 'Assign SME lending specific training modules',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Pending',
        dueDate: '2024-01-25T17:00:00Z',
        order: 4
      },
      {
        id: 'step-5',
        title: 'Final Approval',
        description: 'Manager approval for role change completion',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Pending',
        dueDate: '2024-01-30T17:00:00Z',
        order: 5
      }
    ]
  },
  {
    id: 'flow-2',
    type: 'Certification_Renewal',
    title: 'KYC Certification Renewal - Multiple Employees',
    employeeId: 'emp-3',
    employee: employees[2],
    status: 'Active',
    createdAt: '2024-01-10T08:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-6',
        title: 'Training Schedule',
        description: 'Schedule KYC renewal training for affected employees',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2024-01-12T17:00:00Z',
        completedAt: '2024-01-11T16:00:00Z',
        order: 1
      },
      {
        id: 'step-7',
        title: 'Examination Booking',
        description: 'Book certification examination slots',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-18T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-3',
    type: 'Onboarding',
    title: 'New Employee Onboarding: Julia Schwarz',
    employeeId: 'emp-10',
    employee: employees[9],
    status: 'Active',
    createdAt: '2024-01-08T10:00:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-8',
        title: 'IT Setup',
        description: 'Provision workstation, accounts, and basic access',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Completed',
        dueDate: '2024-01-10T17:00:00Z',
        completedAt: '2024-01-09T15:30:00Z',
        order: 1
      },
      {
        id: 'step-9',
        title: 'Initial Training',
        description: 'Complete mandatory banking and compliance training',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        order: 2
      },
      {
        id: 'step-10',
        title: 'Buddy Assignment',
        description: 'Assign experienced colleague as mentor',
        assignedTo: 'emp-8',
        assignedToName: 'Sandra Wagner (Manager)',
        status: 'Completed',
        dueDate: '2024-01-12T17:00:00Z',
        completedAt: '2024-01-11T10:00:00Z',
        notes: 'Peter Bauer assigned as buddy mentor',
        order: 3
      }
    ]
  }
  ,
  {
    id: 'flow-4',
    type: 'Role_Change',
    title: 'Rollenwechsel: Thomas Müller → Corporate Advisor',
    employeeId: 'emp-3',
    employee: employees[2],
    status: 'Completed',
    createdAt: '2023-12-15T09:00:00Z',
    completedAt: '2024-01-05T16:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-11',
        title: 'HR Position & Budget-Validierung',
        description: 'Corporate Advisor Position verfügbar und Gehaltsband-Ausrichtung prüfen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2023-12-18T17:00:00Z',
        completedAt: '2023-12-17T11:20:00Z',
        notes: 'Position genehmigt, Budget verfügbar für Q1 2024',
        order: 1
      },
      {
        id: 'step-12',
        title: 'Compliance Zertifizierungs-Überprüfung',
        description: 'MiFID II und Corporate Banking Zertifizierungen validieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2023-12-22T17:00:00Z',
        completedAt: '2023-12-21T14:45:00Z',
        notes: 'Alle erforderlichen Zertifizierungen vorhanden und gültig',
        order: 2
      },
      {
        id: 'step-13',
        title: 'IT Zugriffsaktualisierung',
        description: 'Corporate Banking Systeme bereitstellen, SME Zugriffe entfernen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Completed',
        dueDate: '2024-01-02T17:00:00Z',
        completedAt: '2024-01-02T09:15:00Z',
        notes: 'Corporate Portal und Trade Finance Zugriff aktiviert',
        order: 3
      },
      {
        id: 'step-14',
        title: 'Schulungszuweisung',
        description: 'Corporate Banking Schulungsmodule zuweisen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2024-01-05T17:00:00Z',
        completedAt: '2024-01-04T16:30:00Z',
        notes: 'Corporate Banking Intensivkurs abgeschlossen',
        order: 4
      }
    ]
  },
  {
    id: 'flow-5',
    type: 'Offboarding',
    title: 'Mitarbeiter-Offboarding: Daniel Berger',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-12T14:45:00Z',
    createdBy: 'emp-1',
    priority: 'High',
    steps: [
      {
        id: 'step-15',
        title: 'Systemzugriffe sperren',
        description: 'Alle Bankensysteme und E-Mail-Zugriffe sofort deaktivieren',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Completed',
        dueDate: '2024-01-12T17:00:00Z',
        completedAt: '2024-01-12T15:20:00Z',
        notes: 'Alle Zugriffe deaktiviert, Geräte gesperrt',
        order: 1
      },
      {
        id: 'step-16',
        title: 'Compliance-Überprüfung',
        description: 'Überprüfung ausstehender Transaktionen und Kundenkontakte',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-19T17:00:00Z',
        notes: 'Überprüfung der letzten 30 Tage Aktivitäten läuft',
        order: 2
      },
      {
        id: 'step-17',
        title: 'Ausrüstung zurückgeben',
        description: 'Laptop, Schlüsselkarten und Firmeneigentum einsammeln',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Pending',
        dueDate: '2024-01-22T17:00:00Z',
        order: 3
      },
      {
        id: 'step-18',
        title: 'Abschlussdokumentation',
        description: 'Offboarding-Dokumentation und Compliance-Bericht erstellen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Pending',
        dueDate: '2024-01-25T17:00:00Z',
        order: 4
      }
    ]
  },
  {
    id: 'flow-6',
    type: 'Certification_Renewal',
    title: 'Basel III Schulung - Führungskräfte',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-05T08:30:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-19',
        title: 'Schulungsanbieter kontaktieren',
        description: 'Externe Basel III Schulung für Führungskräfte organisieren',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2024-01-08T17:00:00Z',
        completedAt: '2024-01-07T13:45:00Z',
        notes: 'Bankeninstitut Wien bestätigt Termine für Februar',
        order: 1
      },
      {
        id: 'step-20',
        title: 'Teilnehmer benachrichtigen',
        description: 'Alle Filialleiter über Schulungstermine informieren',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2024-01-10T17:00:00Z',
        completedAt: '2024-01-09T10:30:00Z',
        notes: 'Alle 3 Filialleiter bestätigt für 15.-16. Februar',
        order: 2
      },
      {
        id: 'step-21',
        title: 'Vorbereitungsmaterial verteilen',
        description: 'Basel III Dokumentation und Vorbereitungsunterlagen senden',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-20T17:00:00Z',
        notes: 'Aktuelle EBA Guidelines werden zusammengestellt',
        order: 3
      }
    ]
  },
  {
    id: 'flow-7',
    type: 'Leave',
    title: 'Elternzeit-Antrag: Lisa Hoffmann',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-11T11:15:00Z',
    createdBy: 'emp-4',
    priority: 'Medium',
    steps: [
      {
        id: 'step-22',
        title: 'Antrag prüfen',
        description: 'Elternzeit-Antrag auf Vollständigkeit und Berechtigung prüfen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2024-01-15T17:00:00Z',
        completedAt: '2024-01-13T14:20:00Z',
        notes: 'Antrag vollständig, 12 Monate ab März 2024',
        order: 1
      },
      {
        id: 'step-23',
        title: 'Vertretung organisieren',
        description: 'Temporäre Vertretung für Corporate Banking Kunden finden',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gespräche mit externen Beratern laufen',
        order: 2
      },
      {
        id: 'step-24',
        title: 'Kundenkommunikation',
        description: 'Corporate Banking Kunden über Vertretungsregelung informieren',
        assignedTo: 'emp-4',
        assignedToName: 'Lisa Hoffmann',
        status: 'Pending',
        dueDate: '2024-02-15T17:00:00Z',
        order: 3
      },
      {
        id: 'step-25',
        title: 'Systemzugriffe anpassen',
        description: 'Zugriffe für Elternzeit-Periode deaktivieren, Vertretung aktivieren',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-02-28T17:00:00Z',
        order: 4
      }
    ]
  },
  {
    id: 'flow-8',
    type: 'Role_Change',
    title: 'Beförderung: Peter Bauer → SME Lending Advisor',
    employeeId: 'emp-7',
    employee: employees[6],
    status: 'Active',
    createdAt: '2024-01-16T10:30:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-26',
        title: 'Leistungsbeurteilung',
        description: 'Jährliche Leistungsbeurteilung und Beförderungseignung prüfen',
        assignedTo: 'emp-8',
        assignedToName: 'Sandra Wagner (Manager)',
        status: 'Completed',
        dueDate: '2024-01-18T17:00:00Z',
        completedAt: '2024-01-17T16:45:00Z',
        notes: 'Überdurchschnittliche Leistung, bereit für Beförderung',
        order: 1
      },
      {
        id: 'step-27',
        title: 'Zertifizierungslücken identifizieren',
        description: 'Fehlende Zertifizierungen für SME Lending Advisor ermitteln',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'KYC Practitioner Zertifizierung erforderlich',
        order: 2
      },
      {
        id: 'step-28',
        title: 'Schulungsplan erstellen',
        description: 'Individuellen Schulungsplan für fehlende Qualifikationen erstellen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Pending',
        dueDate: '2024-01-26T17:00:00Z',
        order: 3
      }
    ]
  },
  {
    id: 'flow-9',
    type: 'Onboarding',
    title: 'Neuer IT-Administrator: Max Huber',
    employeeId: 'emp-new-1',
    employee: {
      id: 'emp-new-1',
      name: 'Max Huber',
      email: 'max.huber@newwork.bank',
      branch: 'Linz Zentrale',
      department: 'IT',
      currentRole: roles[4], // IT Administrator
      certifications: [],
      accessRights: [],
      status: 'Pending',
      hireDate: '2024-02-01'
    } as Employee,
    status: 'Active',
    createdAt: '2024-01-14T09:00:00Z',
    createdBy: 'emp-5',
    priority: 'High',
    steps: [
      {
        id: 'step-29',
        title: 'Sicherheitsüberprüfung',
        description: 'Erweiterte Sicherheitsüberprüfung für IT-Administrator Position',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Hintergrundprüfung läuft, Referenzen werden kontaktiert',
        order: 1
      },
      {
        id: 'step-30',
        title: 'IT-Infrastruktur vorbereiten',
        description: 'Admin-Workstation und Sicherheitstools konfigurieren',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-30T17:00:00Z',
        order: 2
      },
      {
        id: 'step-31',
        title: 'Privilegierte Zugriffe einrichten',
        description: 'Server-Admin und Netzwerk-Monitor Zugriffe nach Genehmigung',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 3
      }
    ]
  },
  {
    id: 'flow-10',
    type: 'Certification_Renewal',
    title: 'DSGVO Auffrischung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Completed',
    createdAt: '2023-11-01T08:00:00Z',
    completedAt: '2023-12-15T17:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-32',
        title: 'E-Learning Plattform aktualisieren',
        description: 'DSGVO Schulungsinhalte für 2024 aktualisieren',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Completed',
        dueDate: '2023-11-15T17:00:00Z',
        completedAt: '2023-11-12T14:30:00Z',
        notes: 'Neue EU-Richtlinien und Österreich-spezifische Updates integriert',
        order: 1
      },
      {
        id: 'step-33',
        title: 'Mitarbeiter-Schulungen durchführen',
        description: 'Alle 15 Mitarbeiter müssen DSGVO Auffrischung absolvieren',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'Completed',
        dueDate: '2023-12-10T17:00:00Z',
        completedAt: '2023-12-08T16:45:00Z',
        notes: '100% Abschlussrate erreicht, alle Zertifikate ausgestellt',
        order: 2
      },
      {
        id: 'step-34',
        title: 'Compliance-Bericht erstellen',
        description: 'Schulungsnachweis für Datenschutzbehörde dokumentieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2023-12-15T17:00:00Z',
        completedAt: '2023-12-14T11:20:00Z',
        notes: 'Bericht an Österreichische Datenschutzbehörde übermittelt',
        order: 3
      }
    ]
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  // New Flow Types - Additional Examples
  {
    id: 'flow-11',
    type: 'LocationChange',
    title: 'Standortwechsel: Robert Fischer → Linz Zentrale',
    employeeId: 'emp-9',
    employee: employees[8],
    status: 'Active',
    createdAt: '2024-01-18T14:20:00Z',
    createdBy: 'emp-8',
    priority: 'Medium',
    steps: [
      {
        id: 'step-35',
        title: 'HR Vertragsanpassung',
        description: 'Arbeitsvertrag für Standortwechsel von Wels nach Linz anpassen',
        assignedTo: 'emp-14',
        assignedToName: 'Eva Zimmermann (HR)',
        status: 'In_Progress',
        dueDate: '2024-01-25T17:00:00Z',
        notes: 'Gehaltsanpassung für Linz-Standort wird geprüft',
        order: 1
      },
      {
        id: 'step-36',
        title: 'IT Zugriff überprüfen',
        description: 'Systemzugriffe für neuen Standort anpassen',
        assignedTo: 'emp-5',
        assignedToName: 'Stefan Gruber (IT)',
        status: 'Pending',
        dueDate: '2024-01-28T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-12',
    type: 'CertExpiry',
    title: 'AML Zertifikat-Erneuerung: Andreas Wolf',
    employeeId: 'emp-11',
    employee: employees[10],
    status: 'Active',
    createdAt: '2024-01-19T09:15:00Z',
    createdBy: 'emp-6',
    priority: 'High',
    steps: [
      {
        id: 'step-37',
        title: 'Ablauf kennzeichnen',
        description: 'AML Basic Zertifikat läuft in 30 Tagen ab',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'Completed',
        dueDate: '2024-01-19T12:00:00Z',
        completedAt: '2024-01-19T10:30:00Z',
        notes: 'Zertifikat läuft am 20.02.2024 ab',
        order: 1
      },
      {
        id: 'step-38',
        title: 'Erneuerungsschulung zuweisen',
        description: 'AML Auffrischungskurs automatisch zuweisen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'In_Progress',
        dueDate: '2024-01-22T17:00:00Z',
        notes: 'Online-Kurs gestartet, 80% Fortschritt',
        order: 2
      }
    ]
  },
  {
    id: 'flow-13',
    type: 'NewRegulation',
    title: 'ESG-Richtlinie Umsetzung - Alle Mitarbeiter',
    employeeId: 'emp-1',
    employee: employees[0],
    status: 'Active',
    createdAt: '2024-01-20T11:00:00Z',
    createdBy: 'emp-6',
    priority: 'Critical',
    steps: [
      {
        id: 'step-39',
        title: 'Compliance-Richtlinien aktualisieren',
        description: 'Neue ESG-Richtlinien in Unternehmensrichtlinien integrieren',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-27T17:00:00Z',
        notes: 'EU-Taxonomie-Verordnung wird eingearbeitet',
        order: 1
      },
      {
        id: 'step-40',
        title: 'Schulungen ausrollen',
        description: 'ESG-Schulung für alle Mitarbeiter bereitstellen',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Pending',
        dueDate: '2024-02-05T17:00:00Z',
        order: 2
      }
    ]
  },
  {
    id: 'flow-14',
    type: 'PortfolioTransfer',
    title: 'Portfolio-Übertragung: Lisa Hoffmann → Thomas Müller',
    employeeId: 'emp-4',
    employee: employees[3],
    status: 'Active',
    createdAt: '2024-01-21T13:30:00Z',
    createdBy: 'emp-1',
    priority: 'Medium',
    steps: [
      {
        id: 'step-41',
        title: 'Manager initiiert Übertragung',
        description: 'Portfolio-Übertragung wegen Elternzeit einleiten',
        assignedTo: 'emp-1',
        assignedToName: 'Michael Weber (Manager)',
        status: 'Completed',
        dueDate: '2024-01-21T17:00:00Z',
        completedAt: '2024-01-21T14:15:00Z',
        notes: '12 Corporate Banking Kunden zu übertragen',
        order: 1
      },
      {
        id: 'step-42',
        title: 'KYC & Compliance Prüfung',
        description: 'Kundenprofile und Compliance-Status überprüfen',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-26T17:00:00Z',
        notes: 'Überprüfung von 12 Firmenkunden läuft',
        order: 2
      }
    ]
  },
  {
    id: 'flow-15',
    type: 'SpecialEvent',
    title: 'Whistleblowing-Untersuchung: Verdacht auf Interessenskonflikt',
    employeeId: 'emp-15',
    employee: employees[14],
    status: 'Active',
    createdAt: '2024-01-22T16:45:00Z',
    createdBy: 'system',
    priority: 'Critical',
    steps: [
      {
        id: 'step-43',
        title: 'Vorfall-Aufnahme',
        description: 'Whistleblowing-Meldung bezüglich möglichem Interessenskonflikt',
        assignedTo: 'system',
        assignedToName: 'NEWWORK System',
        status: 'Completed',
        dueDate: '2024-01-22T20:00:00Z',
        completedAt: '2024-01-22T17:00:00Z',
        notes: 'Anonyme Meldung über Compliance-Hotline eingegangen',
        order: 1
      },
      {
        id: 'step-44',
        title: 'Compliance-Untersuchung',
        description: 'Detaillierte Untersuchung des gemeldeten Vorfalls',
        assignedTo: 'emp-6',
        assignedToName: 'Maria Huber (Compliance)',
        status: 'In_Progress',
        dueDate: '2024-01-29T17:00:00Z',
        notes: 'Untersuchung eingeleitet, Beweise werden gesammelt',
        order: 2
      }
    ]
  }
  }
]

export const auditLogs: AuditLog[] = [
  {
    id: 'audit-1',
    actor: 'emp-1',
    actorName: 'Michael Weber',
    action: 'Employee Role Change Initiated',
    entity: 'Employee',
    entityId: 'emp-2',
    before: { role: 'Teller' },
    after: { role: 'SME Lending Advisor (Pending)' },
    explanation: 'Branch Manager initiated role change request for Anna Schmidt from Teller to SME Lending Advisor due to performance excellence and business expansion needs. Requires compliance verification and training completion.',
    timestamp: '2024-01-15T09:00:00Z',
    category: 'HR'
  },
  {
    id: 'audit-2',
    actor: 'emp-5',
    actorName: 'Stefan Gruber',
    action: 'System Access Rights Provisioned',
    entity: 'Employee',
    entityId: 'emp-10',
    before: { accessRights: [] },
    after: { accessRights: ['Core Banking Access'], systems: ['Core Banking System', 'Customer Portal', 'Email'] },
    explanation: 'Initial system access rights provisioned for new employee Julia Schwarz during onboarding process. Core banking access granted with 2FA requirement enabled.',
    timestamp: '2024-01-09T15:30:00Z',
    category: 'Access'
  },
  {
    id: 'audit-3',
    actor: 'system',
    actorName: 'Compliance Monitoring System',
    action: 'Certification Expiry Alert Generated',
    entity: 'Certification',
    entityId: 'cert-2',
    explanation: 'Automated compliance alert generated for KYC Practitioner certification expiring within 30 days. Affected employees notified for mandatory renewal training scheduling.',
    timestamp: '2024-01-14T08:00:00Z',
    category: 'Compliance'
  },
  {
    id: 'audit-4',
    actor: 'emp-6',
    actorName: 'Maria Huber',
    action: 'Role Change Compliance Review Initiated',
    entity: 'Employee',
    entityId: 'emp-2',
    explanation: 'Compliance Officer initiated comprehensive certification and regulatory review for Anna Schmidt role change. Verifying AML, KYC, and InfoSec requirements for SME Lending Advisor position.',
    timestamp: '2024-01-16T10:15:00Z',
    category: 'Compliance'
  },
  {
    id: 'audit-5',
    actor: 'emp-1',
    actorName: 'Michael Weber',
    action: 'Employee Status Changed to Suspended',
    entity: 'Employee',
    entityId: 'emp-15',
    before: { status: 'Active' },
    after: { status: 'Suspended', reason: 'pending_investigation', accessRevoked: true },
    explanation: 'Employee Daniel Berger suspended pending internal investigation as per HR policy 2.3.1. All system access temporarily revoked. Investigation case #INV-2024-001 opened.',
    timestamp: '2024-01-12T14:45:00Z',
    category: 'Security'
  },
  {
    id: 'audit-6',
    actor: 'emp-3',
    actorName: 'Thomas Müller',
    action: 'Large Cash Transaction Reported',
    entity: 'Transaction',
    entityId: 'txn-cash-15000',
    before: { amount: 0, reported: false },
    after: { amount: 15000, currency: 'EUR', reported: true, fiuNotified: true },
    explanation: 'Large cash deposit of €15,000 processed and automatically reported to Financial Intelligence Unit (FIU) as per AML regulations. Customer ID verification completed.',
    timestamp: '2024-01-17T11:30:00Z',
    category: 'Compliance'
  },
  {
    id: 'audit-7',
    actor: 'system',
    actorName: 'AML Monitoring System',
    action: 'Suspicious Activity Pattern Detected',
    entity: 'CustomerAccount',
    entityId: 'acc-12345',
    explanation: 'Automated AML system detected unusual transaction pattern: multiple cash deposits just below €10,000 threshold. Case escalated to compliance team for manual review.',
    timestamp: '2024-01-17T09:15:00Z',
    category: 'Compliance'
  },
  {
    id: 'audit-8',
    actor: 'emp-4',
    actorName: 'Lisa Hoffmann',
    action: 'Corporate Credit Facility Approved',
    entity: 'CreditFacility',
    entityId: 'credit-corp-789',
    before: { limit: 0, status: 'under_review' },
    after: { limit: 500000, status: 'approved', collateral: 'real_estate', guarantor: 'verified' },
    explanation: 'Corporate credit facility of €500,000 approved for SME client after comprehensive risk assessment, collateral verification, and guarantor validation.',
    timestamp: '2024-01-16T16:20:00Z',
    category: 'HR'
  },
  {
    id: 'audit-9',
    actor: 'emp-8',
    actorName: 'Sandra Wagner',
    action: 'Dual Control Vault Access',
    entity: 'VaultAccess',
    entityId: 'vault-wels-001',
    before: { lastAccess: null, witnesses: [] },
    after: { lastAccess: '2024-01-17T08:00:00Z', witnesses: ['emp-7', 'emp-9'], purpose: 'atm_replenishment' },
    explanation: 'Dual control vault access executed for ATM cash replenishment at Wels Branch. Witnesses: Peter Bauer and Robert Fischer. €50,000 cash transferred.',
    timestamp: '2024-01-17T08:00:00Z',
    category: 'Security'
  },
  {
    id: 'audit-10',
    actor: 'emp-6',
    actorName: 'Maria Huber',
    action: 'GDPR Data Subject Request Processed',
    entity: 'DataRequest',
    entityId: 'gdpr-req-2024-001',
    before: { status: 'received', dueDate: '2024-02-15' },
    after: { status: 'completed', dataProvided: true, completedDate: '2024-01-17' },
    explanation: 'Customer GDPR data portability request processed within regulatory 30-day timeframe. Personal data exported and securely transmitted to customer.',
    timestamp: '2024-01-17T14:30:00Z',
    category: 'Compliance'
  }
]

// Seed some role change requests for demo
import { RoleChangeRequest } from '@/types'

export const seedRoleChangeRequests: RoleChangeRequest[] = [
  {
    id: 'rcr_1',
    employeeId: 'emp-2',
    employee: employees[1], // Anna Schmidt
    fromRoleId: 'role-1',
    fromRole: roles[0], // Teller
    toRoleId: 'role-2', 
    toRole: roles[1], // SME Lending Advisor
    effectiveDate: '2024-02-01',
    reason: 'Performance excellence and business expansion needs',
    initiatorId: 'emp-1',
    initiatorName: 'Michael Weber',
    status: 'running',
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-16T14:30:00Z',
    flowInstanceId: 'flow_demo_anna_schmidt'
  },
  {
    id: 'rcr_2',
    employeeId: 'emp-3',
    employee: employees[2], // Thomas Müller
    fromRoleId: 'role-2',
    fromRole: roles[1], // SME Lending Advisor
    toRoleId: 'role-3',
    toRole: roles[2], // Corporate Advisor
    effectiveDate: '2024-01-05',
    reason: 'Beförderung nach erfolgreicher Leistungsbeurteilung und Geschäftserweiterung',
    initiatorId: 'emp-1',
    initiatorName: 'Michael Weber',
    status: 'completed',
    createdAt: '2023-12-15T09:00:00Z',
    updatedAt: '2024-01-05T16:30:00Z',
    flowInstanceId: 'flow-4'
  },
  {
    id: 'rcr_3',
    employeeId: 'emp-7',
    employee: employees[6], // Peter Bauer
    fromRoleId: 'role-1',
    fromRole: roles[0], // Teller
    toRoleId: 'role-2',
    toRole: roles[1], // SME Lending Advisor
    effectiveDate: '2024-03-01',
    reason: 'Interne Beförderung nach überdurchschnittlicher Leistung und Zertifizierungsabschluss',
    initiatorId: 'emp-8',
    initiatorName: 'Sandra Wagner',
    status: 'in_review',
    createdAt: '2024-01-16T10:30:00Z',
    updatedAt: '2024-01-17T16:45:00Z',
    flowInstanceId: 'flow-8'
  },
  {
    id: 'rcr_4',
    employeeId: 'emp-11',
    employee: employees[10], // Andreas Wolf
    fromRoleId: 'role-1',
    fromRole: roles[0], // Teller
    toRoleId: 'role-2',
    toRole: roles[1], // SME Lending Advisor
    effectiveDate: '2024-04-01',
    reason: 'Karriereentwicklung und Spezialisierung im KMU-Kreditbereich',
    initiatorId: 'emp-12',
    initiatorName: 'Christine Lang',
    status: 'draft',
    createdAt: '2024-01-18T14:20:00Z',
    updatedAt: '2024-01-18T14:20:00Z'
  },
  {
    id: 'rcr_5',
    employeeId: 'emp-new-1',
    employee: {
      id: 'emp-new-1',
      name: 'Max Huber',
      email: 'max.huber@newwork.bank',
      branch: 'Linz Zentrale',
      department: 'IT',
      currentRole: roles[4], // IT Administrator
      certifications: [],
      accessRights: [],
      status: 'Pending',
      hireDate: '2024-02-01'
    } as Employee,
    fromRoleId: 'role-external',
    fromRole: {
      id: 'role-external',
      name: 'Externer Bewerber',
      description: 'Neue Einstellung von extern',
      level: 'Senior',
      requiredCertifications: [],
      accessBundles: [],
      salaryBandMin: 0,
      salaryBandMax: 0
    },
    toRoleId: 'role-5',
    toRole: roles[4], // IT Administrator
    effectiveDate: '2024-02-01',
    reason: 'Neue Einstellung zur Verstärkung des IT-Teams und Modernisierung der Infrastruktur',
    initiatorId: 'emp-5',
    initiatorName: 'Stefan Gruber',
    status: 'running',
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-15T11:30:00Z',
    flowInstanceId: 'flow-9'
  }
]