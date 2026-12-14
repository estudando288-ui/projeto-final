
function Cartao({ receita, guardado, aoAlternar }) {
  return (
    <article className="flex flex-col rounded-xl border border-stone-300 bg-orange-50 border-orange-200 p-4 shadow-md transition hover:shadow-lg">

      <h2 className="text-lg font-bold ">
        {receita.strMeal}
      </h2>

      <img
        src={receita.strMealThumb}
        alt={`Prato: ${receita.strMeal}`}
        className="mt-4 h-52 w-full rounded-lg object-cover"
      />

      <p className="mt-2 text-sm text-stone-600 py-2 ">
        Categoria: {receita.strCategory}
      </p>

      <p className="text-sm text-stone-600">
        Origem: {receita.strArea}
      </p>

      <button
        type="button"
        aria-pressed={guardado}
        onClick={() => aoAlternar(receita)}
        className={`mt-4 rounded-lg px-4 py-2 font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${
          guardado
            ? 'bg-emerald-700 text-white'
            : 'border border-emerald-700 text-emerald-800 hover:bg-emerald-50'
        }`}
      >
        {guardado ? 'Guardado' : 'Guardar'}
      </button>

    </article>
  )
}

export default Cartao
