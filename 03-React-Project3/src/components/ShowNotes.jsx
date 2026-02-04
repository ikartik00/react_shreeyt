import React from 'react'
import Note from './Note'

const ShowNotes = (props) => {
    return (
        <div>
            <h1 className='text-3xl text-white font-bold mt-4 mb-4'>Your Notes</h1>
            <div className='notes flex gap-5 flex-nowrap overflow-x-auto'>
                {props.notes.map(function(elem, idx){
                    return <div key={idx}>
                        <Note idx = {idx} title = {elem.title} desc = {elem.desc} deletenote = {props.deletenote} handleEdit = {props.handleEdit} />
                    </div>
                })}
            </div>
        </div>
    )
}

export default ShowNotes
