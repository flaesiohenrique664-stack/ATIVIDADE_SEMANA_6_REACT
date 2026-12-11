export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm" role="status" aria-live="polite">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-red-500" />
      <p className="mt-4 font-bold text-slate-800">Buscando Pokémon...</p>
      <p className="mt-1 text-sm text-slate-500">A Pokédex está procurando na PokéAPI.</p>
    </div>
  )
}