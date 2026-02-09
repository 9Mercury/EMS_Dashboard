import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { useContext } from 'react'
import { useState } from 'react'
import { AuthContext } from './context/AuthProvider'
function App() {
  const [user, setUser] = useState('')
  const [loggedinuserdata, setLoggedinuserdata] = useState(null)
  const authData = useContext(AuthContext)
  console.log(authData.employees)
  const handleLogin = (email, password) => {
    if (authData) {
      employee = authData.admin.find((e) => e.email == email && e.password == password)
      if (employee) {
        setUser('admin')
        localStorage.setItem('LoggedInUser', JSON.stringify({ role: 'admin' }))
        setLoggedinuserdata(employee)
      }
    } else if (authData) {
      employee = authData.employees.find((e) => e.email == email && e.password == password)
      if (employee) {
        setUser('employee')
        localStorage.setItem('LoggedInUser', JSON.stringify({ role: 'employee' }))
        setLoggedinuserdata(employee)
      }
    }
    else {
      alert("Invalid Credentials")
    }
  }
  return (
    <>
      {!user ? <Login handlelogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard /> : <EmployeeDashboard />}
    </>
  )
}

export default App
