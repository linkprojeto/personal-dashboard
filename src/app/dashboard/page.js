'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {

  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const [workouts, setWorkouts] = useState([])
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')

  useEffect(() => {
    getData()
  }, [])

  async function getData() {

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    setProfile(profileData)

    const { data: workoutsData } = await supabase
      .from('workouts')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })

    setWorkouts(workoutsData || [])

    const { data: messagesData } = await supabase
      .from('messages')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    setMessages(messagesData || [])

    setLoading(false)
  }

  async function logout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  async function completeWorkout(id, completed) {

    await supabase
      .from('workouts')
      .update({
        completed: !completed
      })
      .eq('id', id)

    getData()
  }

  async function sendMessage() {

    if (!newMessage) return

    const {
      data: { user }
    } = await supabase.auth.getUser()

    await supabase
      .from('messages')
      .insert([
        {
          user_id: user.id,
          message: newMessage,
          response: ''
        }
      ])

    setNewMessage('')

    getData()
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center text-white">
        Carregando...
      </main>
    )
  }

  const completed = workouts.filter(w => w.completed).length

  return (

    <main className="min-h-screen bg-black text-white p-4 md:p-10">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <h1 className="text-4xl md:text-7xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-400 text-base md:text-2xl mt-2">
            Bem-vindo {profile?.email}
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 transition px-5 py-3 rounded-2xl font-bold w-full md:w-auto"
        >
          Sair
        </button>

      </div>

      <div className="mb-10">

        <div className="flex items-center justify-between mb-3">
          <h2 className="text-2xl md:text-4xl font-bold">
            Progresso dos treinos
          </h2>

          <span className="text-lg md:text-2xl text-blue-400">
            {completed}/{workouts.length}
          </span>
        </div>

        <div className="w-full h-5 bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600"
            style={{
              width: `${workouts.length ? (completed / workouts.length) * 100 : 0}%`
            }}
          />
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {workouts.map(workout => (

              <div
                key={workout.id}
                className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5"
              >

                <div className="flex items-start justify-between gap-3 mb-5">

                  <div>
                    <h2 className="text-2xl font-bold">
                      {workout.day}
                    </h2>

                    <p className="text-gray-400 mt-1">
                      {workout.exercise}
                    </p>
                  </div>

                  <button
                    onClick={() => completeWorkout(workout.id, workout.completed)}
                    className={`px-4 py-2 rounded-xl font-bold text-sm ${
                      workout.completed
                        ? 'bg-green-600'
                        : 'bg-blue-600'
                    }`}
                  >
                    {workout.completed ? 'Concluído' : 'Marcar'}
                  </button>

                </div>

                <div className="flex gap-4 mb-4">

                  <div className="bg-black rounded-2xl p-4 flex-1">
                    <p className="text-gray-400 text-sm">
                      Séries
                    </p>

                    <h3 className="text-2xl font-bold">
                      {workout.series || '-'}
                    </h3>
                  </div>

                  <div className="bg-black rounded-2xl p-4 flex-1">
                    <p className="text-gray-400 text-sm">
                      Reps
                    </p>

                    <h3 className="text-2xl font-bold">
                      {workout.reps || '-'}
                    </h3>
                  </div>

                </div>

                <div className="bg-black rounded-2xl p-4">
                  <p className="text-gray-400 text-sm mb-2">
                    Observações
                  </p>

                  <p>
                    {workout.notes || 'Sem observações'}
                  </p>
                </div>

              </div>

            ))}

          </div>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 h-fit">

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Mensagens
          </h2>

          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Digite uma mensagem..."
            className="w-full h-40 bg-black rounded-2xl p-4 outline-none border border-zinc-800 mb-4"
          />

          <button
            onClick={sendMessage}
            className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-2xl py-4 font-bold text-lg mb-6"
          >
            Enviar mensagem
          </button>

          <div className="space-y-4">

            {messages.map(message => (

              <div
                key={message.id}
                className="bg-black rounded-2xl p-4"
              >

                <p className="mb-4">
                  {message.message}
                </p>

                {message.response && (
                  <div className="bg-blue-950 border border-blue-800 rounded-2xl p-4">
                    <p className="text-sm text-blue-300 mb-2">
                      Resposta da personal
                    </p>

                    <p>
                      {message.response}
                    </p>
                  </div>
                )}

              </div>

            ))}

          </div>

        </div>

      </div>

    </main>

  )

}