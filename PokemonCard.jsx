const tiposCores = {
  fire: 'bg-orange-100 text-orange-700',
  water: 'bg-blue-100 text-blue-700',
  grass: 'bg-green-100 text-green-700',
  electric: 'bg-yellow-100 text-yellow-800',
  bug: 'bg-lime-100 text-lime-800',
  poison: 'bg-purple-100 text-purple-700',
  normal: 'bg-stone-100 text-stone-700',
  flying: 'bg-indigo-100 text-indigo-700',
  ground: 'bg-amber-100 text-amber-800',
  fairy: 'bg-pink-100 text-pink-700',
  fighting: 'bg-red-100 text-red-700',
  psychic: 'bg-fuchsia-100 text-fuchsia-700',
  rock: 'bg-yellow-100 text-yellow-800',
  steel: 'bg-slate-200 text-slate-700',
  ice: 'bg-cyan-100 text-cyan-800',
  ghost: 'bg-violet-100 text-violet-800',
  dragon: 'bg-violet-100 text-violet-800',
  dark: 'bg-slate-200 text-slate-800',
}

const nomeTipo = (tipo) => ({
  fire: 'Fogo', water: 'Água', grass: 'Planta', electric: 'Elétrico',
  bug: 'Inseto', poison: 'Veneno', normal: 'Normal', flying: 'Voador',
  ground: 'Terrestre', fairy: 'Fada', fighting: 'Lutador', psychic: 'Psíquico',
  rock: 'Pedra', steel: 'Aço', ice: 'Gelo', ghost: 'Fantasma',
  dragon: 'Dragão', dark: 'Sombrio',
}[tipo] || tipo)

export default function PokemonCard({ pokemon }) {
  const imagem = pokemon.sprites.other?.['official-artwork']?.front_default || pokemon.sprites.front_default
  const experiencia = pokemon.base_experience ?? '—'
  const altura = (pokemon.height / 10).toFixed(1)
  const peso = (pokemon.weight / 10).toFixed(1)

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
      <div className="relative bg-gradient-to-br from-red-500 via-rose-500 to-orange-400 px-6 pb-5 pt-7 text-center text-white">
        <span className="absolute right-5 top-4 text-sm font-black text-white/70">#{String(pokemon.id).padStart(3, '0')}</span>
        {imagem ? <img src={imagem} alt={pokemon.name} className="mx-auto h-52 w-52 object-contain drop-shadow-xl" /> : <div className="flex h-52 items-center justify-center text-7xl">❔</div>}
        <h2 className="mt-1 text-3xl font-black capitalize">{pokemon.name}</h2>
        <div className="mt-3 flex justify-center gap-2">
          {pokemon.types.map(({ type }) => (
            <span key={type.name} className={`rounded-full px-3 py-1 text-xs font-black ${tiposCores[type.name] || 'bg-white/90 text-slate-700'}`}>{nomeTipo(type.name)}</span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-3 divide-x divide-slate-100 px-3 py-5 text-center">
        <div><p className="text-xs font-semibold text-slate-400">Altura</p><p className="mt-1 text-lg font-black text-slate-800">{altura} m</p></div>
        <div><p className="text-xs font-semibold text-slate-400">Peso</p><p className="mt-1 text-lg font-black text-slate-800">{peso} kg</p></div>
        <div><p className="text-xs font-semibold text-slate-400">Experiência base</p><p className="mt-1 text-lg font-black text-slate-800">{experiencia}</p></div>
      </div>
      <div className="border-t border-slate-100 p-5">
        <h3 className="mb-3 font-black text-slate-800">Atributos base</h3>
        <div className="space-y-3">
          {pokemon.stats.map(({ base_stat, stat }) => (
            <div key={stat.name}>
              <div className="mb-1 flex justify-between gap-3 text-xs">
                <span className="font-semibold capitalize text-slate-600">{stat.name.replace('-', ' ')}</span>
                <span className="font-black text-slate-800">{base_stat}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-red-500" style={{ width: `${Math.min(base_stat / 2, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}