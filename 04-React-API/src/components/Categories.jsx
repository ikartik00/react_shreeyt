import React from 'react'

const Categories = ({filteredArray, onsearch, inputsearch}) => {
    return (
        <div>
            <ul className='flex flex-wrap justify-center gap-8 mb-5'>
                <li
                    onClick={(e) => filteredArray(e.target.innerText)}
                    className='cursor-pointer active:scale-95 hover:text-orange-400 bg-white text-2xl rounded-full px-2 py-1 border-none border-2 border-orange-700 text-orange-700 font-bold'>All Photos</li>
                <li
                    onClick={(e) => filteredArray(e.target.innerText)}
                    className='cursor-pointer active:scale-95 hover:text-orange-400 bg-white text-2xl rounded-full px-2 py-1 border-none border-2 border-orange-700 text-orange-700 font-bold'>Paul Jarvis</li>
                <li
                    onClick={(e) => filteredArray(e.target.innerText)}
                    className='cursor-pointer active:scale-95 hover:text-orange-400 bg-white text-2xl rounded-full px-2 py-1 border-none border-2 border-orange-700 text-orange-700 font-bold'>Alejandro Escamilla</li>
                <li
                    onClick={(e) => filteredArray(e.target.innerText)}
                    className='cursor-pointer active:scale-95 hover:text-orange-400 bg-white text-2xl rounded-full px-2 py-1 border-none border-2 border-orange-700 text-orange-700 font-bold'>Aleks Dorohovich</li>
                <input
                    onChange={(e) => { onsearch(e.target.value) }}
                    value={inputsearch}
                    type="text"
                    placeholder='Search eg. Paul Jarvis'
                    className='border-2 outline-none rounded-full px-3 py-1 font-semibold text-2xl text-white' />
            </ul>
        </div>
    )
}

export default Categories
