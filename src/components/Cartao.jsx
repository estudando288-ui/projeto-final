
import { useState } from 'react'

function Cartao({ receita, guardado, aoAlternar }) {
  const [mostrarReceita, setMostrarReceita] = useState(false)

  // Organiza ingredientes
  const ingredientes = Array.from({ length: 20 }, (_, i) => {
    const ingrediente = receita[`strIngredient${i + 1}`]
    const quantidade = receita[`strMeasure${i + 1}`]

    if (ingrediente && ingrediente.trim() !== '') {
      return {
        nome: ingrediente,
        quantidade: quantidade
      }
    }

    return null
  }).filter(Boolean)

  return (
    <article className="flex flex-col rounded-xl border border-orange-200 bg-orange-50 p-4 shadow-md transition hover:shadow-lg">

      <img
        src={receita.strMealThumb}
        alt={receita.strMeal}
        className="h-48 w-full rounded-lg object-cover"
      />

      <h2 className="mt-3 text-xl font-bold text-stone-800">
        {receita.strMeal}
      </h2>

      {/* Botão de favoritos */}
      <button
        type="button"
        onClick={() => aoAlternar(receita)}
        className="mt-2 text-teal-700 font-semibold"
      >
        {guardado ? <>&hearts; Guardado</> : <>&#9825; Guardar</>}
      </button>

      {/* Botão mostrar receita */}
      <button
        type="button"
        aria-expanded={mostrarReceita}
        onClick={() => setMostrarReceita(!mostrarReceita)}
        className="mt-4 w-full rounded-full bg-orange-600 px-4 py-2 font-semibold text-white transition hover:bg-orange-700"
      >
        {mostrarReceita ? 'Ocultar Receita' : 'Mostrar Receita'}
      </button>

      {/* Detalhes da receita */}
      {mostrarReceita && (
        <div className="mt-4 border-t border-orange-200 pt-4">

          <h3 className="text-lg font-bold text-stone-800">
            Ingredientes
          </h3>

          <ul className="mt-2 list-disc space-y-1 pl-5 text-stone-700">
            {ingredientes.map((item, index) => (
              <li key={index}>
                {item.quantidade} - {item.nome}
              </li>
            ))}
          </ul>

          <h3 className="mt-5 text-lg font-bold text-stone-800">
            Modo de Preparação
          </h3>

          <p className="mt-2 whitespace-pre-line leading-relaxed text-stone-700">
            {receita.strInstructions}
          </p>

        </div>
      )}

    </article>
  )
}

export default Cartao
