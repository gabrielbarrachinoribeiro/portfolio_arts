import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-16 text-zinc-100">
      <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="flex items-center gap-6">
          <img
            src={viteLogo}
            className="h-20 w-20 drop-shadow-[0_0_24px_rgba(100,108,255,0.45)]"
            alt="Vite logo"
          />
          <img
            src={reactLogo}
            className="h-20 w-20 drop-shadow-[0_0_24px_rgba(97,218,251,0.35)]"
            alt="React logo"
          />
        </div>

        <h1 className="mt-10 text-4xl font-bold tracking-tight sm:text-6xl">
          React + Vite + Tailwind
        </h1>

        <p className="mt-5 max-w-xl text-base leading-7 text-zinc-300 sm:text-lg">
          Seu projeto ja esta pronto para criar interfaces com classes do Tailwind.
        </p>

        <button
          type="button"
          className="mt-10 rounded-md bg-cyan-400 px-5 py-3 font-semibold text-zinc-950 shadow-lg shadow-cyan-400/20 transition hover:bg-cyan-300"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>
    </main>
  )
}

export default App
