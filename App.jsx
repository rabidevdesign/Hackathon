import { useEffect, useState } from 'react'
import './App.css'
import doctor from './assets/doctor.png'
import Patient from './assets/patient.png'

function App() {
  const [sign, setSign] = useState(true) 
  const [logIn, setLogIn] = useState(false)
  const [show, setShow] = useState(false)

  const [email, setEmail] = useState('')  
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const savedEmail = localStorage.getItem('userEmail')
    if (savedEmail) {
      setEmail(savedEmail)
      setShow(true)
      setSign(false)
      setLogIn(false)
    }
  }, [])

  // Email validation function
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const handleSignUp = (e) => {
    e.preventDefault()
    // Validation
    if (!name.trim()) {
      setError('Name is required')
      return
    }
    if (!email.trim() || !isValidEmail(email)) {
      setError('Valid email is required')
      return
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    // If validation passes
    setError('')
    localStorage.setItem('userEmail', email)
    setSign(false)
    setLogIn(true)
  }

  const handleLogIn = (e) => {
    e.preventDefault()
    if (!email.trim() || !isValidEmail(email)) {
      setError('Valid email is required')
      return
    }
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setError('')
    localStorage.setItem('userEmail', email)
    setLogIn(false)
    setShow(true)
  }

  return (
    <>
      {sign && <div className="signUp">
        <h2 className='heading'><span>Your</span> Health</h2>
        <div className="display">        
          <div className="left">
            <img src={doctor} alt="" />
            <div className="text">            
              <h2>We have <br/> Doctors</h2>
              <p>Digital Clinic connects  you with <br /> trusted doctors online, letting you book appointments, get advice</p>
            </div>
          </div>      
          <div className="right">
            <form>
              <h2>Sign Up</h2>
              {error && <p className="error">{error}</p>}
              <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder='Full Name' required />
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder='Email' required />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder='Password' required/>
              <select name="" id="">
                <option value="">Doctor</option>
                <option value="">Patient</option>
                <option value="">Receptionist</option>
              </select>
              <button onClick={handleSignUp}>Log In</button>
            </form>
          </div>
        </div>
      </div>}

      {logIn && <div className='signUp'>
        <h2 className='heading'><span>Digital</span> Clinic</h2>
        <div className="display">        
          <div className="left">
            <img src={Patient} alt="" />
            <div className="text">            
              <h2>Confirm <br /> Patient</h2>
              <p>Log in to Digital Clinic to access your account, <br /> manage appointments, and get trusted medical advice online.</p>
            </div>
          </div>
          <div className="right">
            <form>
              <h2>Log In</h2>
              {error && <p className="error">{error}</p>}
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder='Email' />
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder='Password' />
              <button onClick={handleLogIn}>Continue &rarr; </button>
            </form>
          </div>
        </div>
      </div>}

      {show && <div>
        <aside>
          <h2 className='h2'> <span>Digital</span> Clinic</h2>
          <ul>
            <li>Dashboard</li>
            <li>{email}</li>
          </ul>
        </aside>
      </div>}
    </>
  )
}

export default App