export function EmptyState({ onClear }) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center shadow-sm">
      <p className="text-6xl">🔎</p>
      <h2 className="mt-4 text-xl font-black text-slate-800">Pokémon não encontrado</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">Não encontramos esse Pokémon. Confira o nome ou número e tente novamente.</p>
      <button onClick={onClear} className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-sm font-bold text-white transition hover:bg-red-600">Limpar busca</button>
    </div>
  )
}

export function ErrorState({ message, onRetry, onClear }) {
  return (
    <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-12 text-center">
      <p className="text-5xl">⚠️</p>
      <h2 className="mt-4 text-xl font-black text-rose-900">Não foi possível carregar</h2>
      <p className="mt-2 text-sm text-rose-700">{message}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button onClick={onRetry} className="rounded-full bg-rose-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-700">Tentar novamente</button>
        <button onClick={onClear} className="rounded-full border border-rose-300 bg-white px-5 py-2.5 text-sm font-bold text-rose-700 hover:bg-rose-100">Limpar</button>
      </div>
    </div>
  )
}