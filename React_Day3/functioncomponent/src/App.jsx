import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Funccomp1 from './funccomp/funccomp1'
import Fsunccomp2 from './funccomp/funccomp2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Welcome</h1>
      <Funccomp1/>
      <Fsunccomp2/>
    </>
  )
}

export default App
