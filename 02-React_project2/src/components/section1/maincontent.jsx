import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

const Maincontent = ({users}) => {
    return (
        <div className="main flex px-14 gap-5 md:flex-row flex-col">
            <Leftcontent/>
            <Rightcontent users = {users}/>
        </div>
    )
}

export default Maincontent
