import React from 'react'

const Post = (props) => {
    return (
        <div className='flex flex-col justify-center items-center w-60 h-60 p-1 border border-black bg-white'>
            <div className='overflow-hidden w-57 h-50 flex justify-center'>
                <img className='h-full w-full object-cover' src={props.url} alt="" />
            </div>
            <h3 className='mt-3 text-orange-700 rounded-md font-bold text-lg'>{props.author}</h3>
        </div>

    )
}

export default Post
