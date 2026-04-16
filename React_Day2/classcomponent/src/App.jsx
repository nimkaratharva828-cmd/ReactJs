import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Classcomp1 from './classcomp/classcomp1'
import Classcomp2 from './classcomp/Classcomp2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Class Component session </h1>
      <Classcomp1></Classcomp1>
      <Classcomp2/>
    </>
  )
}

export default App