'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function AdminPage() {

  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState(null)
  const [students, setStudents] = useState([])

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

    if (!profileData) {
      router.push('/dashboard')
      return
    }

    if (profileData.role !== 'admin') {
      router.push('/dashboard')
      return
    }

    setProfile(profileData)

    const { data: studentsData } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'student')

    setStudents(studentsData || [])

    setLoading(false)
  }

  function createWorkout(student) {
    router.push(`/create-workout?student=${student.id}`)
  }

  async function logout() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center text-white">
        Carregando...
      </main>
    )
  }

  return (

    <main className="min-h-screen bg-black text-white p-4 md:p-10">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">

        <div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Painel Admin
          </h1>

          <p className="text-gray-400 text-lg md:text-2xl mt-2">
            Bem-vindo, {profile?.email}
          </p>

        </div>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 transition px-5 py-3 rounded-2xl font-bold w-full md:w-auto"
        >
          Sair
        </button>

      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 bg-zinc-900 border border-zinc-800 rounded-3xl p-5 md:p-8">

          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Alunos
          </h2>

          <div className="space-y-4">

            {students.map(student => (

              <div
                key={student.id}
                className="bg-black border border-zinc-800 rounded-3xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-5"
              >

                <div>

                  <h3 className="text-2xl md:text-3xl font-bold break-all">
                    {student.name}
                  </h3>

                  <p className="text-gray-400 mt-1 break-all">
                    {student.email}
                  </p>

                  <span className="inline-block mt-4 bg-blue-600 px-4 py-1 rounded-full text-sm">
                    {student.role}
                  </span>

                </div>

                <button
                  onClick={() => createWorkout(student)}
                  className="bg-white text-black font-bold px-6 py-4 rounded-2xl hover:scale-105 transition"
                >
                  Criar treino
                </button>

              </div>

            ))}

          </div>

        </div>

      </div>

    </main>

  )

}