import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [number, setNumber] = useState(0)
  const [soz, setSoz] = useState("Astaghfirulloh")

  function salomber() {
    let yangiSon = number + 1 

    if (yangiSon > 99) {
      yangiSon = 0
    }
    if (yangiSon >= 0 && yangiSon <= 32) {
      setSoz("Astaghfirulloh")
    }
    if (yangiSon >= 33 && yangiSon <= 65) {
      setSoz("Alhamdulillah")
    }
    if (yangiSon >= 66 && yangiSon <= 99) {
      setSoz("Allohu Akbar")
    }
    setNumber(yangiSon)
  }
  return (
    <div>
      <h1>{soz}</h1>
      <h2>{number}</h2>

      <button onClick={salomber}>
        Bosish
      </button>
    </div>
  )
}

export default App