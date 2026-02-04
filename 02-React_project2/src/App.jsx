import React from 'react'
import Section1 from './components/section1/section1'

const App = () => {
  const users = [
    {
      img : "https://images.unsplash.com/photo-1677944632802-2cc2dd9da2bf?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem, nemo consequatur.",
      tag : "satisfied"
    },
    {
      img : "https://images.unsplash.com/photo-1712863132626-60bb701a6f4a?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem, nemo consequatur.",
      tag : "unsatisfied"
    },
    {
      img : "https://images.unsplash.com/photo-1555515597-a1f74be3beb8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem, nemo consequatur.",
      tag : "Depricated"
    },
      {
      img : "https://images.unsplash.com/photo-1555515597-a1f74be3beb8?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      desc : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem, nemo consequatur.",
      tag : "Depricated"
    }
  ]
  return (
    <div className=''>
      <Section1 users = {users}/>
    </div>
  )
}

export default App
