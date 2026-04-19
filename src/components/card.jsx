function Card({ modoOscuro }) {
  return (
    <div className={modoOscuro ? "card card-oscura" : "card card-clara"}>
      <img
        src="https://picsum.photos/300/200"
        alt="Imagen de ejemplo"
      />
      <h2>Bienvenido</h2>
      <p>
        Esta es mi primera aplicación en React. 
        Puedes cambiar entre modo claro y  modo oscuro.
      </p>
    </div>
  )
}

export default Card