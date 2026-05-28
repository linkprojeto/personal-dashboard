'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AdminPage() {

  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const [students, setStudents] = useState([])

  const [showModal, setShowModal] = useState(false)

  const [selectedStudent, setSelectedStudent] = useState(null)

  const [day, setDay] = useState('')
  const [exercise, setExercise] = useState('')
  const [series, setSeries] = useState('')
  const [reps, setReps] = useState('')
  const [notes, setNotes] = useState('')

  const [editingWorkout, setEditingWorkout] = useState(null)

  useEffect(() => {
    getProfile()
  }, [])

  async function getProfile() {

    const {
      data: { user }
    } = await supabase.auth.getUser()

    if (!user) {
      router.push('/login')
      return
    }

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (!data || data.role !== 'admin') {
      router.push('/dashboard')
      return
    }

    setProfile(data)

    getStudents()

    setLoading(false)
  }

  async function getStudents() {

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'student')

    if (!data) return

    const studentsWithWorkouts = await Promise.all(

      data.map(async (student) => {

        const { data: workouts } = await supabase
          .from('workouts')
          .select('*')
          .eq('user_id', student.id)

        return {
          ...student,
          workouts
        }

      })

    )

    setStudents(studentsWithWorkouts)
  }

  function openCreateWorkout(student) {

    setEditingWorkout(null)

    setSelectedStudent(student)

    setDay('')
    setExercise('')
    setSeries('')
    setReps('')
    setNotes('')

    setShowModal(true)
  }

  function editWorkout(workout) {

    setEditingWorkout(workout)

    setDay(workout.day)
    setExercise(workout.exercise)
    setSeries(workout.series)
    setReps(workout.reps)
    setNotes(workout.notes)

    setSelectedStudent({
      id: workout.user_id,
      email: 'Aluno'
    })

    setShowModal(true)
  }

  async function createWorkout() {

    if (!selectedStudent) return

    // EDITAR TREINO

    if (editingWorkout) {

      const { error } = await supabase
        .from('workouts')
        .update({
          day,
          exercise,
          series,
          reps,
          notes
        })
        .eq('id', editingWorkout.id)

      if (error) {
        alert('Erro ao atualizar treino')
        return
      }

      alert('Treino atualizado')

    } else {

      // CRIAR TREINO

      const { error } = await supabase
        .from('workouts')
        .insert([
          {
            user_id: selectedStudent.id,
            day,
            exercise,
            series,
            reps,
            notes,
            completed: false
          }
        ])

      if (error) {
        alert('Erro ao criar treino')
        return
      }

      alert('Treino criado')

    }

    setShowModal(false)

    setEditingWorkout(null)

    setDay('')
    setExercise('')
    setSeries('')
    setReps('')
    setNotes('')

    getStudents()
  }

  async function deleteWorkout(id) {

    const confirmDelete = confirm('Deseja excluir esse treino?')

    if (!confirmDelete) return

    await supabase
      .from('workouts')
      .delete()
      .eq('id', id)

    getStudents()
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center text-white">
        Carregando...
      </main>
    )
  }

  return (

    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-7xl font-bold mb-3">
        Painel Admin
      </h1>

      <p className="text-gray-400 text-2xl mb-12">
        Bem-vindo, {profile?.email}
      </p>

      <div className="grid gap-8">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <h2 className="text-5xl font-bold mb-8">
            Alunos
          </h2>

          <div className="space-y-6">

            {students.map(student => (

              <div
                key={student.id}
                className="bg-black border border-zinc-800 rounded-3xl p-6"
              >

                <div className="flex items-center justify-between mb-6">

                  <div>

                    <h3 className="text-3xl font-bold">
                      {student.email}
                    </h3>

                    <p className="text-gray-400 text-xl">
                      {student.email}
                    </p>

                  </div>

                  <button
                    onClick={() => openCreateWorkout(student)}
                    className="bg-white text-black px-6 py-4 rounded-2xl font-bold hover:bg-gray-200 transition"
                  >
                    Criar treino
                  </button>

                </div>

                <div className="space-y-4">

                  {student.workouts?.map(workout => (

                    <div
                      key={workout.id}
                      className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
                    >

                      <div className="flex items-center justify-between mb-4">

                        <div>

                          <h4 className="text-2xl font-bold">
                            {workout.exercise}
                          </h4>

                          <p className="text-gray-400">
                            {workout.day}
                          </p>

                        </div>

                        <div className="flex gap-3">

                          <button
                            onClick={() => editWorkout(workout)}
                            className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded-xl font-semibold"
                          >
                            Editar
                          </button>

                          <button
                            onClick={() => deleteWorkout(workout.id)}
                            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl font-semibold"
                          >
                            Excluir
                          </button>

                        </div>

                      </div>

                      <div className="flex gap-4 mb-4">

                        <div className="bg-black border border-zinc-800 rounded-2xl p-4">

                          <p className="text-gray-400">
                            Séries
                          </p>

                          <p className="text-2xl font-bold">
                            {workout.series}
                          </p>

                        </div>

                        <div className="bg-black border border-zinc-800 rounded-2xl p-4">

                          <p className="text-gray-400">
                            Reps
                          </p>

                          <p className="text-2xl font-bold">
                            {workout.reps}
                          </p>

                        </div>

                      </div>

                      {workout.notes && (

                        <div className="bg-black border border-zinc-800 rounded-2xl p-4">

                          <p className="text-gray-400 mb-2">
                            Observações
                          </p>

                          <p>
                            {workout.notes}
                          </p>

                        </div>

                      )}

                    </div>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

      {showModal && (

        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 w-full max-w-2xl">

            <h2 className="text-6xl font-bold mb-2">

              {editingWorkout
                ? 'Editar treino'
                : 'Criar treino'}

            </h2>

            <p className="text-gray-400 text-2xl mb-8">
              Aluno: {selectedStudent?.email}
            </p>

            <div className="space-y-5">

              <input
                type="text"
                placeholder="Dia"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-2xl p-5 text-xl"
              />

              <input
                type="text"
                placeholder="Exercício"
                value={exercise}
                onChange={(e) => setExercise(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-2xl p-5 text-xl"
              />

              <div className="grid grid-cols-2 gap-4">

                <input
                  type="text"
                  placeholder="Séries"
                  value={series}
                  onChange={(e) => setSeries(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-2xl p-5 text-xl"
                />

                <input
                  type="text"
                  placeholder="Reps"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-2xl p-5 text-xl"
                />

              </div>

              <textarea
                placeholder="Observações"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-2xl p-5 text-xl h-40"
              />

              <div className="flex gap-4 pt-4">

                <button
                  onClick={createWorkout}
                  className="bg-blue-600 hover:bg-blue-700 px-8 py-5 rounded-2xl font-bold text-xl"
                >

                  {editingWorkout
                    ? 'Salvar alterações'
                    : 'Salvar treino'}

                </button>

                <button
                  onClick={() => setShowModal(false)}
                  className="bg-zinc-800 hover:bg-zinc-700 px-8 py-5 rounded-2xl font-bold text-xl"
                >
                  Cancelar
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </main>

  )

}