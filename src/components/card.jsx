import React from 'react'

const Card = ({title, body}) => {
  return (
    <div className='felx felx-col border-2 rounded-lg p-5 w-full h-full bg-green-200'>
      <h2 className='text-2xl font-bold'>{title}</h2>
      <p className='text-xl text-gray-800'>{body}</p>
    </div>
  )
}

export default Card
