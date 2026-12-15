

import { useEffect, useState } from 'react'
import Cabecalho from './components/Cabecalho'
import Cartao from './components/Cartao'

const NhaLink = 'https://www.themealdb.com/api/json/v1/1/search.php?s='

function App() {
  const [receitas, DifineReceitas] = useState([])
  const [aCarregar, DifineCarregando] = useState(true)
  const [erro, DifineErro] = useState('')
  const [texto, DifineTexto] = useState('ex: pasta')
  const [favoritos, DifineFavoritos] = useState([])
  const [soFavoritos, DifineApenasFavoritos] = useState(false)


  async function procurar(valor) {
    DifineCarregando(true)
    DifineErro('')
    try {
      const resposta = await fetch(NhaLink + encodeURIComponent(valor))
      if (!resposta.ok) {
        throw new Error(`Erro ${resposta.status} ao contactar a API.`)
      }
      const dados = await resposta.json()
      DifineReceitas(dados.meals || [])
    } catch (erroDe) {
      DifineErro('Não foi possível carregar as receitas. Verifica a tua ligação à Internet e tenta novamente.')
      DifineReceitas([])
    } finally {
      DifineCarregando(false)
    }
  }

  useEffect(() => {
    procurar('pasta')
  }, [])

  function aoSubmeter(evento) {
    evento.preventDefault()
    DifineApenasFavoritos(false)
    procurar(texto.trim())
  }

  function alternarFavorito(receita) {
    DifineFavoritos((atuais) =>
      atuais.some((f) => f.idMeal === receita.idMeal)
        ? atuais.filter((f) => f.idMeal !== receita.idMeal)
        : [...atuais, receita],
    )
  }

  const lista = soFavoritos ? favoritos : receitas

  return (
    <>
      <Cabecalho totalFavoritos={favoritos.length} />

      <main className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-8 flex flex-wrap items-end gap-4">
          <form onSubmit={aoSubmeter} className="flex flex-wrap items-end gap-2">
            <div className="flex flex-col">
              <label htmlFor="pesquisa" className="mb-1 text-sm font-semibold">
                Ingrediente ou prato
              </label>
              <input
                id="pesquisa"
                type="text"
                value={texto}
                onChange={(evento) => DifineTexto(evento.target.value)}
                className="rounded-lg border border-stone-400 bg-white px-3 py-2"
              />
            </div>
            <button
              type="submit"
              className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white hover:bg-teal-800"
            >
              Procurar
            </button>
          </form>

          <button
            type="button"
            onClick={() => DifineApenasFavoritos(!soFavoritos)}
            className="rounded-lg border border-stone-400 px-4 py-2 font-semibold hover:bg-stone-100"
          >
            {soFavoritos ? 'Mostrar todos' : 'Só favoritos'}
          </button>

        </div>

        {aCarregar && <p role="status">A carregar...</p>}

        {!aCarregar && erro && (
          <p role="alert" className="text-red-700">
            Erro: {erro}
          </p>
        )}

        {!aCarregar && !erro && lista.length === 0 && (
          <p>
            {soFavoritos
              ? 'Nenhuma receita guardada ainda.'
              : 'Sem resultados. Tenta denovo.'}
          </p>
        )}

        {!aCarregar && !erro && lista.length > 0 && (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {lista.map((receita) => (
              <Cartao
                key={receita.idMeal}
                receita={receita}
                guardado={favoritos.some((f) => f.idMeal === receita.idMeal)}
                aoAlternar={alternarFavorito}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="bg-teal-800 text-white px-6 py-8">
      
      <p>&copy;All Right; Janine, Keven, Tiza</p>
      </footer>

    </>
  )
}

export default App


