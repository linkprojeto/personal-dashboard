'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function CreateWorkoutPage() {

  const [day, setDay] = useState('')
  const [exercise, setExercise] = useState('')
  const [sets, setSets] = useState('')
  const [reps, setReps] = useState('')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleCreateWorkout(e) {
    e.preventDefault()

    setLoading(true)

    const {
      data: { user }
    } = await supabase.auth.getUser()

    const { error } = await supabase
      .from('workouts')
      .insert([
        {
          user_id: user.id,
          day,
          exercise,
          sets,
          reps,
          notes
        }
      ])

    setLoading(false)

    if (error) {
      console.log(error)
      alert('Erro ao salvar treino')
      return
    }

    alert('Treino salvo com sucesso')

    setDay('')
    setExercise('')
    setSets('')
    setReps('')
    setNotes('')
  }

  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6 py-20">

      <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-3xl p-10">

        <h1 className="text-3xl font-bold text-white mb-2">
          Novo Treino
        </h1>

        <p className="text-gray-400 mb-8">
          Cadastre um exercício
        </p>

        <form
          onSubmit={handleCreateWorkout}
          className="space-y-5"
        >

          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-5 py-4 text-white outline-none"
          >
            <option value="">
              Selecione o dia
            </option>

            <option value="Segunda-feira">
              Segunda-feira
            </option>

            <option value="Terça-feira">
              Terça-feira
            </option>

            <option value="Quarta-feira">
              Quarta-feira
            </option>

            <option value="Quinta-feira">
              Quinta-feira
            </option>

            <option value="Sexta-feira">
              Sexta-feira
            </option>

          </select>

          <input
            type="text"
            placeholder="Nome do exercício"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-5 py-4 text-white outline-none"
          />

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Séries"
              value={sets}
              onChange={(e) => setSets(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-5 py-4 text-white outline-none"
            />

            <input
              type="text"
              placeholder="Repetições"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-5 py-4 text-white outline-none"
            />

          </div>

          <textarea
            placeholder="Observações"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-5 py-4 text-white outline-none h-32 resize-none"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 rounded-2xl py-4 text-white font-semibold transition"
          >
            {loading ? 'Salvando...' : 'Salvar treino'}
          </button>

        </form>

      </div>

    </main>
  )
}