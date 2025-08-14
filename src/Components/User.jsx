import React from 'react'
import { useParams } from 'react-router-dom'

const User = () => {
  const { username } = useParams()

  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-blue-500 m-[10px] rounded-xl p-[20px] text-white">
      <h1 className="text-4xl font-bold mb-4">User Profile</h1>
      <p className="text-lg">
        Welcome, <span className="font-semibold">{username}</span>!
      </p>
    </section>
  )
}

export default User