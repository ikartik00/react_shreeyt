import React from 'react'

const Buttons = ({page, setpage}) => {
    return (
        <div className='flex justify-center items-center gap-3 mt-5 '>
            <button
                style={{ opacity: page == 1 ? 0.5 : 1 }}
                disabled={page === 1}
                onClick={() => setpage(page - 1)}
                className='cursor-pointer bg-white text-black font-semibold px-3 py-1 border-noe rounded-md active:scale-95 hover:bg-orange-700 hover:text-white text-xl'>Prev</button >
            <p>Page {page}</p>
            <button
                onClick={() => setpage(page + 1)}
                className='cursor-pointer bg-white text-black font-semibold px-3 py-1 border-none rounded-md active:scale-95 hover:bg-orange-700 hover:text-white text-xl'>Next</button>
        </div>
    )
}

export default Buttons
