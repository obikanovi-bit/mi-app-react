import { useState } from "react"
import Card from "./components/Card"
import "./App.css"

function App() {
  const [modoOscuro, setModoOscuro] = useState(false)

  const cambiarModo = () => {
    setModoOscuro(!modoOscuro)
  }

  return (
    <div className={modoOscuro ? "app oscuro" : "app claro"}>
      <h1>Mi App de Temas</h1>
      <button onClick={cambiarModo}>
        {modoOscuro ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
      </button>
      <Card modoOscuro={modoOscuro} />
    </div>
  )
}

export default App