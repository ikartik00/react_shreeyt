import React from 'react'

const NotesForm = (props) => {
    
    return (
        <div className='flex justify-between w-full gap-4 border-b-2 border-white pb-8'>
            <div className='flex flex-col gap-5 sm:w-1/2 w-full'>
                <h1 className='bg-blue-400 text-white font-bold rounded-md py-2 text-center text-3xl'>Create a New Note</h1>
                <form 
                onSubmit={(e)=>{props.submitHandler(e)}}
                className='flex flex-col gap-3'>
                    <input value={props.title} onChange={(e)=>props.settitle(e.target.value)
                    } type="text" placeholder='Enter The Title' className='py-1 rounded-md  px-3 border-2 border-white text-white font-bold outline-none' />
                    <textarea value={props.desc} onChange={(e)=>props.setdesc(e.target.value)} rows={3} className='py-1 rounded-md px-3 border-2 border-white text-white font-bold outline-none' placeholder='Enter The Details'></textarea>
                    <button className='border-none border-2  bg-white text-black font-bold rounded-sm py-2 text-center cursor-pointer'>Add Note</button>
                </form>
            </div>
            <div className='w-80 sm:flex hidden'>
                <img className = 'w-full' src="https://as1.ftcdn.net/jpg/01/93/11/08/1000_F_193110840_7UfIiCJGuY7ZqTISfWoVkAhWcn3HLs8I.jpg" alt="" />
            </div>
        </div>
    )
}

export default NotesForm
