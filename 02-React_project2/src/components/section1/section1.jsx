import React from 'react'
import Navbar from './navbar'
import Maincontent from './maincontent'

const Section1 = ({users}) => {
  return (
    <div>
      <Navbar/>
      <Maincontent users = {users}/>
    </div>
  )
}

export default Section1
