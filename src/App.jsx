import { useState } from 'react'

import './App.css'
import Atuntication from './component/Atuntication'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Atuntication/>
    </div>
  )
}

export default App
