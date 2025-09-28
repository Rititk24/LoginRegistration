import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Registration from './Components/Registration'
import Login from './Components/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Registration/>
     <br></br>
     <Login/>
     </>
  )
}

export default App
