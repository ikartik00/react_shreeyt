import React from 'react'
import { ArrowRight } from 'lucide-react'

const Card = (props) => {
    return (
        <div className='h-full w-80 overflow-hidden rounded-3xl relative shrink-0'>
            <img className='h-full w-full object-cover rounded-3xl' src={props.img} alt="" />
            <div className='absolute top-0 w-full h-full flex justify-between flex-col p-5'>
                <div className='flex w-10 h-10 bg-white rounded-[50%] justify-center items-center font-bold'>
                    <p>{props.idx}</p>
                </div>
                <div className=''>
                    <p className='text-white text-lg mb-10 leading-relaxed'>{props.desc}</p>
                    <div className='flex justify-between items-center'>
                        <button className='text-white bg-blue-700 pl-5 pr-10 rounded-full py-2 border-none'>{props.tag}</button>
                        <button className='text-white bg-blue-700 rounded-full py-2 px-2 border-none'><ArrowRight /></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Card
