'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {

  const router = useRouter()

  const [loading, setLoading] = useState(true)

  const [user, setUser] = useState(null)

  const [workouts, setWorkouts] = useState([])

  useEffect(() => {
    getUser()
  }, [])

  async function getUser() {

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    setUser(user)

    const { data } = await supabase
      .from('workouts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })

    if (data) {
      setWorkouts(data)
    }

    setLoading(false)
  }

  async function logout() {

    await supabase.auth.signOut()

    router.push('/login')
  }

  async function toggleWorkout(workout) {

    await supabase
      .from('workouts')
      .update({
        completed: !workout.completed
      })
      .eq('id', workout.id)

    getUser()
  }

  const completedWorkouts =
    workouts.filter(w => w.completed).length

  const progress =
    workouts.length > 0
      ? (completedWorkouts / workouts.length) * 100
      : 0

  if (loading) {

    return (
      <main className="min-h-screen bg-black flex items-center justify-center text-white">
        Carregando...
      </main>
    )

  }

  return (

    <main className="min-h-screen bg-black text-white p-8">

      <div className="flex items-start justify-between mb-10">

        <div>

          <h1 className="text-7xl font-bold mb-2">
            Dashboard
          </h1>

          <p className="text-gray-400 text-2xl">
            Bem-vindo {user?.email}
          </p>

        </div>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 px-6 py-4 rounded-2xl font-bold"
        >
          Sair
        </button>

      </div>

      <div className="mb-10">

        <div className="flex items-center justify-between mb-3">

          <h2 className="text-3xl font-bold">
            Progresso dos treinos
          </h2>

          <p className="text-2xl">
            {completedWorkouts}/{workouts.length}
          </p>

        </div>

        <div className="w-full bg-zinc-800 rounded-full h-5 overflow-hidden">

          <div
            style={{ width: `${progress}%` }}
            className="bg-blue-600 h-5 rounded-full transition-all"
          />

        </div>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {workouts.map(workout => (

          <div
            key={workout.id}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
          >

            <div className="flex items-start justify-between mb-6">

              <div>

                <p className="text-gray-400 mb-2">
                  {workout.day}
                </p>

                <h2 className="text-4xl font-bold">
                  {workout.exercise}
                </h2>

              </div>

              <button
                onClick={() => toggleWorkout(workout)}
                className={`px-5 py-3 rounded-2xl font-bold transition ${
                  workout.completed
                    ? 'bg-green-600'
                    : 'bg-zinc-700 hover:bg-zinc-600'
                }`}
              >
                {workout.completed
                  ? 'Concluído'
                  : 'Marcar'}
              </button>

            </div>

            <div className="flex gap-4 mb-5">

              <div className="bg-black border border-zinc-800 rounded-2xl p-4 flex-1">

                <p className="text-gray-400 mb-2">
                  Séries
                </p>

                <p className="text-3xl font-bold">
                  {workout.series}
                </p>

              </div>

              <div className="bg-black border border-zinc-800 rounded-2xl p-4 flex-1">

                <p className="text-gray-400 mb-2">
                  Reps
                </p>

                <p className="text-3xl font-bold">
                  {workout.reps}
                </p>

              </div>

            </div>

            {workout.notes && (

              <div className="bg-black border border-zinc-800 rounded-2xl p-4">

                <p className="text-gray-400 mb-2">
                  Observações
                </p>

                <p className="text-lg">
                  {workout.notes}
                </p>

              </div>

            )}

          </div>

        ))}

      </div>

    </main>

  )

}