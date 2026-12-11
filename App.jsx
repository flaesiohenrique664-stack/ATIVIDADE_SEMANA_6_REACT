import { useEffect, useRef, useState } from 'react'
import PokemonCard from './components/PokemonCard'
import Loading from './components/Loading'
import { EmptyState, ErrorState } from './components/Feedback'

const API_URL = 'https://pokeapi.co/api/v2/pokemon/'

async function buscarPokemon(identificador, signal) {
  const resposta = await fetch(`${API_URL}${encodeURIComponent(identificador.toLowerCase().trim())}`, { signal })

  if (resposta.status === 404) {
    const erro = new Error('not-found')
    erro.name = 'NotFoundError'
    throw erro
  }

  if (!resposta.ok) {
    throw new Error(`A API respondeu com o status ${resposta.status}.`)
  }

  return resposta.json()
}

export default function App() {
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [status, setStatus] = useState('loading')
  const [mensagemErro, setMensagemErro] = useState('')
  const [naoEncontrado, setNaoEncontrado] = useState(false)
  const [ultimaBusca, setUltimaBusca] = useState('pikachu')
  const controllerRef = useRef(null)

  // Exercício guiado: chamada assíncrona dentro do useEffect ao abrir a aplicação.
  useEffect(() => {
    const controller = new AbortController()
    controllerRef.current = controller

    async function carregarInicial() {
      setStatus('loading')
      try {
        const dados = await buscarPokemon('pikachu', controller.signal)
        setPokemon(dados)
        setStatus('success')
      } catch (erro) {
        if (erro.name === 'AbortError') return
        setStatus('error')
        setMensagemErro('Verifique sua conexão com a internet e tente novamente.')
      }
    }

    carregarInicial()
    return () => controller.abort()
  }, [])

  async function executarBusca(identificador) {
    const termo = identificador.trim()
    if (!termo) return

    controllerRef.current?.abort()
    const controller = new AbortController()
    controllerRef.current = controller

    setBusca(termo)
    setUltimaBusca(termo)
    setPokemon(null)
    setNaoEncontrado(false)
    setMensagemErro('')
    setStatus('loading')

    try {
      const dados = await buscarPokemon(termo, controller.signal)
      setPokemon(dados)
      setStatus('success')
    } catch (erro) {
      if (erro.name === 'AbortError') return
      if (erro.name === 'NotFoundError') {
        setNaoEncontrado(true)
        setStatus('empty')
      } else {
        setMensagemErro('Ocorreu uma falha ao consultar a PokéAPI. Confira sua conexão e tente novamente.')
        setStatus('error')
      }
    }
  }

  function enviarBusca(event) {
    event.preventDefault()
    executarBusca(busca)
  }

  function limparBusca() {
    controllerRef.current?.abort()
    setBusca('')
    setPokemon(null)
    setNaoEncontrado(false)
    setMensagemErro('')
    setStatus('idle')
  }

  function tentarNovamente() {
    executarBusca(ultimaBusca)
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-4 border-white bg-red-500 text-xl shadow">◉</div>
            <div><p className="text-xl font-black tracking-tight">Poké<span className="text-red-400">Busca</span></p><p className="text-xs text-slate-400">Sua enciclopédia Pokémon</p></div>
          </div>
          <span className="hidden rounded-full border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 sm:block">Dados da PokéAPI</span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10">
        <section className="mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-red-600 to-orange-500 p-7 text-white shadow-lg md:p-10">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-red-100">Explore o universo Pokémon</p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">Quem você quer encontrar?</h1>
          <p className="mt-3 max-w-xl text-red-50">Pesquise pelo nome ou número e descubra tipos, atributos e informações do seu Pokémon favorito.</p>
          <form onSubmit={enviarBusca} className="mt-6 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row">
            <label htmlFor="busca" className="sr-only">Nome ou número do Pokémon</label>
            <input id="busca" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Ex.: pikachu ou 25" className="min-w-0 flex-1 rounded-xl px-4 py-3 text-slate-900 outline-none placeholder:text-slate-400" />
            <button type="submit" disabled={!busca.trim() || status === 'loading'} className="rounded-xl bg-slate-950 px-6 py-3 font-bold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50">Buscar Pokémon</button>
          </form>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-white/90">
            <span>Experimente:</span>
            {['charizard', 'eevee', '25', 'bulbasaur'].map((nome) => <button key={nome} onClick={() => { setBusca(nome); executarBusca(nome) }} className="rounded-full bg-white/20 px-3 py-1 hover:bg-white/30">{nome}</button>)}
          </div>
        </section>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div><h2 className="text-xl font-black">Resultado da busca</h2><p className="text-sm text-slate-500">As informações são carregadas diretamente da API pública.</p></div>
          {status === 'success' && <button onClick={limparBusca} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-600 hover:border-red-300 hover:text-red-600">Limpar resultado</button>}
        </div>

        {status === 'loading' && <Loading />}
        {status === 'success' && pokemon && <div className="mx-auto max-w-md"><PokemonCard pokemon={pokemon} /></div>}
        {status === 'empty' && naoEncontrado && <EmptyState onClear={limparBusca} />}
        {status === 'error' && <ErrorState message={mensagemErro} onRetry={tentarNovamente} onClear={limparBusca} />}
        {status === 'idle' && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <p className="text-5xl">🎒</p><h2 className="mt-4 text-xl font-black">Pronto para uma nova busca?</h2><p className="mt-2 text-sm text-slate-500">Digite um nome ou número de Pokémon no campo acima.</p>
          </div>
        )}

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-relaxed text-slate-600 shadow-sm">
          <p className="font-black text-slate-800">Sobre este projeto</p>
          <p className="mt-1">Esta aplicação consome a <a href="https://pokeapi.co/" target="_blank" rel="noreferrer" className="font-bold text-red-600 underline">PokéAPI</a> usando <code>fetch</code> e <code>async/await</code>. A interface trata carregamento, falhas de conexão e Pokémon não encontrado.</p>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white px-5 py-6 text-center text-sm text-slate-500">PokéBusca • Projeto acadêmico de consumo de API com React</footer>
    </div>
  )
}