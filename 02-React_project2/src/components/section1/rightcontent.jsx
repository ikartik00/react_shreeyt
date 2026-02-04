import React from 'react'
import Card from './card'

const Rightcontent = ({ users }) => {
    return (
        <div className="rightcontent right md:w-2/3 w-full h-[85vh] p-5 flex gap-6 flex-nowrap overflow-x-auto">
            {users.map(function (elem, idx) {
                return <div key={idx}>
                    <Card idx = {idx+1} img = {elem.img} tag = {elem.tag} desc = {elem.desc}/>
                </div>
            })}
        </div>
    )
}

export default Rightcontent
