import connectDB from '@/lib/db'
import React from 'react'

const HomePage = async() => {
  await connectDB()
  return (
    <div>HomePage</div>
  )
}

export default HomePage