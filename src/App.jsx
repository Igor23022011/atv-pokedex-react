import { useState, useEffect } from "react"

function App() {
  const [nome, setNome] = useState("")
  const [busca, setBusca] = useState("")
  const [pokemon, setPokemon] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState("")
  const [historico, setHistorico] = useState([])
  const [favoritos, setFavoritos] = useState(() => {
  const salvo = localStorage.getItem("pokedex-favoritos")
  return salvo ? JSON.parse(salvo) : []
})

  useEffect(() => {
    if (!busca) return 

    setCarregando(true)
    setErro("")

    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error("Pokémon não encontrado...")
        }
        return resposta.json()
      })
      .then((dados) => {
        setPokemon(dados)
        setHistorico((anterior) => [dados.name, ...anterior.filter((n) => n !== dados.name)].slice(0, 5))
      })
      .catch(() => {
        setErro("Pokémon não encontrado. Tente novamente.")
        setPokemon(null)
      })
      .finally(() => {
        setCarregando(false)
      })
  }, [busca])

  useEffect(() => {
  localStorage.setItem("pokedex-favoritos", JSON.stringify(favoritos))
}, [favoritos])

  function buscar() {
  const texto = nome.trim().toLowerCase()
  if (texto === "") return
  setBusca(texto)
}

  function aleatorio() {
  const numero = Math.floor(Math.random() * 151) + 1
  setBusca(String(numero))
}

function favoritar() {
  if (!pokemon) return
  if (favoritos.some((fav) => fav.id === pokemon.id)) return

  const novo = {
    id: pokemon.id,
    nome: pokemon.name,
    imagem: pokemon.sprites.front_default
  }
  setFavoritos([...favoritos, novo])
}

function removerFavorito(id) {
  setFavoritos(favoritos.filter((fav) => fav.id !== id))
}

  return (
    <div style={{
      maxWidth: "460px",
      margin: "20px auto",
      padding: "24px",
      background: "linear-gradient(160deg, #35557a 0%, #2a4262 100%)",
      color: "#e3eaf2",
      borderRadius: "20px",
      border: "4px solid #1b2838",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.45)",
      textAlign: "center",
      fontFamily: "system-ui, sans-serif"
    }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "20px" }}>
      <div style={{
        width: "18px",
        height: "18px",
        borderRadius: "50%",
        backgroundColor: "#7fb2e5",
        border: "2px solid #1b2838",
        boxShadow: "0 0 8px #7fb2e5"
      }} />
      <h1 style={{ margin: 0, fontSize: "26px", letterSpacing: "1px" }}>Minha Pokédex</h1>
    </div>
      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
        <input
          value={nome}
          onChange={(evento) => { setNome(evento.target.value) }}
          placeholder="Digite o nome do Pokémon..."
          onKeyDown={(evento) => {
            if (evento.key === "Enter") buscar()
          }}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#e3eaf2",
            color: "#1b2838",
            outline: "none",
            boxShadow: "inset 0 2px 4px rgba(0, 0, 0, 0.2)",
          }}
        />
        <button
          onClick={buscar}
          style={{
            backgroundColor: "#4f7298",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "10px 16px",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 3px 0 #1b2838",
          }}
        >
          Buscar
        </button>
        <button
            onClick={aleatorio}
            style={{
              backgroundColor: "#3a5a7c",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              padding: "10px 16px",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 3px 0 #1b2838",
            }}
          >
            🎲
        </button>
      </div>
      <p style={{ fontSize: "13px", color: "#a9c1db", margin: "14px 0 0 0" }}>
        Buscando: {busca}
      </p>
      {carregando && (
          <p style={{ color: "#a9c1db", fontStyle: "italic" }}>Carregando...</p>
      )}

      {erro && (
        <p style={{
          backgroundColor: "#5a3a4a",
          color: "#f3dde4",
          padding: "10px",
          borderRadius: "8px",
          marginTop: "16px"
          }}>
          {erro}
        </p>
      )}

      {pokemon && (
        <div style={{
          marginTop: "16px",
          padding: "16px",
          backgroundColor: "#8da9c4",
          color: "#1b2838",
          borderRadius: "12px",
          border: "3px solid #1b2838",
          textAlign: "left"
        }}>

          
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: "0 0 8px 0", textTransform: "capitalize" }}>{pokemon.name}</h2>
              <p style={{ margin: "4px 0" }}>Número: {pokemon.id}</p>
              <p style={{ margin: "4px 0" }}>Altura: {pokemon.height / 10} m</p>
              <p style={{ margin: "4px 0" }}>Peso: {pokemon.weight / 10} kg</p>
              <p style={{ margin: "4px 0 12px 0" }}>
                Tipo: {pokemon.types.map((item) => item.type.name).join(", ")}
              </p>
              <button
                onClick={favoritar}
                style={{
                  backgroundColor: "#2f4a6b",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 14px",
                  cursor: "pointer"
                }}
              >
                ⭐ Favoritar
              </button>
            </div>

            <div style={{ flex: 1 }}>
              <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
                style={{ width: "100%", imageRendering: "pixelated" }}
              />
            </div>
          </div>

          <div style={{ marginTop: "16px", fontSize: "13px" }}>
            <strong style={{ display: "block", marginBottom: "6px" }}>Atributos base</strong>
            {pokemon.stats.map((atributo) => (
              <div
                key={atributo.stat.name}
                style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "5px" }}
              >
                <span style={{ width: "90px", textTransform: "capitalize" }}>
                  {atributo.stat.name.replace("special-", "sp. ")}
                </span>
                <span style={{ width: "28px", fontWeight: "bold" }}>{atributo.base_stat}</span>
                <div style={{
                  flex: 1,
                  height: "8px",
                  backgroundColor: "#6f8aa6",
                  borderRadius: "4px",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${(atributo.base_stat / 255) * 100}%`,
                    height: "100%",
                    backgroundColor: "#2f4a6b",
                    borderRadius: "4px"
                  }} />
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {historico.length > 0 && (
        <div style={{ marginTop: "16px", fontSize: "14px" }}>
          <p style={{ margin: "0 0 8px 0", color: "#a9c1db" }}>Últimos pesquisados:</p>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "center" }}>
            {historico.map((item) => (
              <span
                key={item}
                style={{
                  backgroundColor: "#4f7298",
                  padding: "4px 10px",
                  borderRadius: "12px",
                  textTransform: "capitalize",
                  border: "1px solid #1b2838",
                  fontSize: "13px"
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

        <div style={{ marginTop: "16px", fontSize: "14px" }}>
          <p style={{ margin: "0 0 8px 0", color: "#a9c1db" }}>⭐ Meus favoritos:</p>

          {favoritos.length === 0 && (
            <p style={{ fontSize: "13px", color: "#a9c1db" }}>Nenhum favorito ainda.</p>
          )}

          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
            {favoritos.map((fav) => (
              <div
                key={fav.id}
                style={{
                  backgroundColor: "#3a5a7c",
                  border: "1px solid #1b2838",
                  borderRadius: "12px",
                  padding: "6px 10px",
                  textAlign: "center"
                }}
              >
                <img src={fav.imagem} alt={fav.nome} style={{ width: "48px", display: "block", margin: "0 auto" }} />
                <span style={{ textTransform: "capitalize", fontSize: "13px" }}>{fav.nome}</span>

                <button
                  onClick={() => removerFavorito(fav.id)}
                  style={{
                    display: "block",
                    margin: "4px auto 0",
                    backgroundColor: "#5a3a4a",
                    color: "#f3dde4",
                    border: "none",
                    borderRadius: "6px",
                    padding: "2px 8px",
                    fontSize: "11px",
                    cursor: "pointer"
                  }}
                >
                  Remover
                </button>
              </div>
            ))}
          </div>
        </div>
    </div>
  )
}

export default App;