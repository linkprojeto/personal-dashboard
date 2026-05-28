import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-10">
      <div className="max-w-5xl w-full grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h1 className="text-6xl font-bold leading-tight mb-6">
            Personal
            <span className="text-blue-500"> Dashboard</span>
          </h1>

          <p className="text-gray-400 text-xl mb-8">
            Plataforma moderna para acompanhamento de alunos,
            treinos e evolução física.
          </p>

          <div className="flex gap-4">
            <Link
              href="/login"
              className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Entrar
            </Link>

            <button className="border border-gray-700 px-6 py-3 rounded-xl">
              Saiba Mais
            </button>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <div className="space-y-4">

            <div className="bg-zinc-800 p-4 rounded-xl">
              Segunda-feira • Pernas
            </div>

            <div className="bg-zinc-800 p-4 rounded-xl">
              Terça-feira • Peito
            </div>

            <div className="bg-zinc-800 p-4 rounded-xl">
              Quarta-feira • Cardio
            </div>

            <div className="bg-blue-600 p-4 rounded-xl">
              ✔ Treino concluído
            </div>

          </div>
        </div>

      </div>
    </main>
  )
}