import React from 'react'
import { CircleX, Pencil } from 'lucide-react'

const Note = (props) => {
  return (
    <div className='note relative p-2 w-80 h-50 border-2 text-white bg-black rounded-xl shrink-0 overflow-y-auto'>
      <h1 className='text-center font-bold text-xl border-b-2 pb-2 border-white'>{props.title}</h1>
      <p className='pt-1 text-md'>{props.desc}</p>
      <CircleX 
      onClick={()=>props.deletenote(props.idx)}
      size={35} 
      className='absolute top-1 right-2 px-2 py-2 cursor-pointer bg-white text-black rounded-[50%]'/>
      <Pencil 
      onClick={()=>props.handleEdit(props.idx)}
      size={38} 
      className='absolute bottom-2 right-2 px-2 py-3 bg-white cursor-pointer text-black rounded-[50%]'/>
    </div>
  )
}

export default Note
