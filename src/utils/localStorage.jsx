const employees = [
    {
      id: 1,
      email: "employee1@company.com",
      password: "123",
      tasks: [
        {
          active: true,
          newTask: true,
          completed: false,
          failed: false,
          title: "Submit report",
          description: "Submit the monthly sales report",
          date: "2026-02-01",
          category: "Work"
        },
        {
          active: false,
          newTask: false,
          completed: true,
          failed: false,
          title: "Team meeting",
          description: "Attend weekly team sync",
          date: "2026-01-28",
          category: "Meeting"
        },
        {
          active: true,
          newTask: false,
          completed: false,
          failed: false,
          title: "Client follow-up",
          description: "Email client about feedback",
          date: "2026-02-03",
          category: "Communication"
        }
      ]
    },
  
    {
      id: 2,
      email: "employee2@company.com",
      password: "123",
      tasks: [
        {
          active: true,
          newTask: true,
          completed: false,
          failed: false,
          title: "Design banner",
          description: "Create homepage banner",
          date: "2026-02-02",
          category: "Design"
        },
        {
          active: false,
          newTask: false,
          completed: true,
          failed: false,
          title: "Fix UI bug",
          description: "Resolve navbar alignment issue",
          date: "2026-01-25",
          category: "Development"
        },
        {
          active: false,
          newTask: false,
          completed: false,
          failed: true,
          title: "API test",
          description: "Test login API",
          date: "2026-01-30",
          category: "Testing"
        },
        {
          active: true,
          newTask: false,
          completed: false,
          failed: false,
          title: "Write documentation",
          description: "Document new features",
          date: "2026-02-05",
          category: "Documentation"
        }
      ]
    },
  
    {
      id: 3,
      email: "employee3@company.com",
      password: "123",
      tasks: [
        {
          active: true,
          newTask: true,
          completed: false,
          failed: false,
          title: "Database backup",
          description: "Backup production DB",
          date: "2026-02-01",
          category: "IT"
        },
        {
          active: false,
          newTask: false,
          completed: true,
          failed: false,
          title: "Server restart",
          description: "Restart staging server",
          date: "2026-01-29",
          category: "IT"
        },
        {
          active: true,
          newTask: false,
          completed: false,
          failed: false,
          title: "Monitor logs",
          description: "Check error logs",
          date: "2026-02-04",
          category: "Maintenance"
        }
      ]
    },
  
    {
      id: 4,
      email: "employee4@company.com",
      password: "123",
      tasks: [
        {
          active: true,
          newTask: true,
          completed: false,
          failed: false,
          title: "Recruitment call",
          description: "Interview candidate",
          date: "2026-02-02",
          category: "HR"
        },
        {
          active: false,
          newTask: false,
          completed: true,
          failed: false,
          title: "Payroll processing",
          description: "Process salaries",
          date: "2026-01-27",
          category: "Finance"
        },
        {
          active: false,
          newTask: false,
          completed: false,
          failed: true,
          title: "Policy update",
          description: "Update leave policy",
          date: "2026-01-26",
          category: "HR"
        }
      ]
    },
  
    {
      id: 5,
      email: "employee5@company.com",
      password: "123",
      tasks: [
        {
          active: true,
          newTask: true,
          completed: false,
          failed: false,
          title: "Social media post",
          description: "Post on company page",
          date: "2026-02-01",
          category: "Marketing"
        },
        {
          active: false,
          newTask: false,
          completed: true,
          failed: false,
          title: "Ad campaign",
          description: "Launch ad campaign",
          date: "2026-01-24",
          category: "Marketing"
        },
        {
          active: true,
          newTask: false,
          completed: false,
          failed: false,
          title: "Market research",
          description: "Analyze competitors",
          date: "2026-02-06",
          category: "Research"
        }
      ]
    }
  ];
  
  const admin = [
    {
      id: 101,
      email: "admin@company.com",
      password: "123"
    }
  ];

export const setLocalStorage = ()=>{
    localStorage.setItem('Employees',JSON.stringify(employees))
    localStorage.setItem('Admin',JSON.stringify(admin))
}

export const getLocalStorage = ()=>{
    const admin = JSON.parse(localStorage.getItem('Admin'))
    const employees = JSON.parse(localStorage.getItem('Employees'))
    return {employees,admin}
}