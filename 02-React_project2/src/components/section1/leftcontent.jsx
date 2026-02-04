import React from 'react'
import {ArrowUpRight} from 'lucide-react'

const Leftcontent = () => {
    return (
        <div className="md:w-1/3 w-full flex flex-col justify-between mt-5">
            <div className='md:text-left text-center'>
                <h1 className='lg:text-5xl text-4xl font-bold'>Prospective <br /> <span className='text-gray-800'>customer</span> <br /> segmentation</h1>
                <p className='mt-4 text-md text-slate-800'>Depending on customer satisfaction <br /> and access to baking products, <br /> potential target audience can be <br /> divided into three groups</p>
            </div>
            <div>
                <ArrowUpRight size={55} />
            </div>
        </div>
    )
}
export default Leftcontent
