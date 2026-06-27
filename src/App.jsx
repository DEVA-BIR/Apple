import { useState } from 'react'
import './App.css'
import Headers from './Headers'
import Maina from './Maina'
import Mainb from './Mainb'
import Mainc from './Mainc'
import Maind from './Maind'
import Maine from './Maine'
import Mainf from './Mainf'
import Youtube from './Youtube'
import Footer from './Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Headers />
      <Maina />
      <Mainb />
      <Mainc />
      <Maind />
      <Maine />
      <Mainf />
      <Youtube />
      <Footer />
    </div>
  )
}

export default App
