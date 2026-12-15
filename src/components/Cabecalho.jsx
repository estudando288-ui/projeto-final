function Cabecalho({ totalFavoritos }) {
  return (
    <header className="bg-teal-800 text-white px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Receitas do Mundo</h1>
          <p className="mt-1 text-teal-100">
            Procura pratos de todo o mundo e guarda os teus preferidos.
          </p>
        </div>
        <p className="rounded-full bg-white/15 px-4 py-2 font-semibold">
          &hearts; Favoritos: {totalFavoritos}
        </p>
      </div>
    </header>
  )
}

export default Cabecalho
