import React from 'react'
import Header from '../other/Header'
import TaskNumsEmpDash from '../other/TaskNumsEmpDash'
import Tasklist from '../TaskList/TaskList.jsx'
function EmployeeDashboard() {
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        <Header />
        <TaskNumsEmpDash />
        <Tasklist />
    </div>
  )
}

export default EmployeeDashboard