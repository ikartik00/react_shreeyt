import React from 'react'
import Post from './Post'

const AllImages = (props) => {
    return (
        <div className='flex flex-wrap justify-center gap-5'>
            {props.loading && <h1 className='text-center text-orange-700 font-bold text-7xl'>Loading....</h1>}
            {!props.loading && props.data.length == 0 && (<h1 className='text-center text-orange-700 font-bold text-7xl'>No User Available</h1>)}
            {props.data.map(function (elem, idx) {
                return <div key={idx}>
                    <Post url={elem.download_url} author={elem.author} />
                </div>
            })}
        </div>
    )
}

export default AllImages
