import React from 'react'

interface Params {
    params: Promise<{
        username: string
    }>
}

async function UsersPage ({params}: Params) {
    const {username} = await params
  return (
    <div>Welcome, {username}</div>
  )
}

export default UsersPage