import React, { useEffect } from 'react'
import { useState } from 'react'
import Buttons from './components/buttons'
import Categories from './components/Categories'
import AllImages from './components/AllImages'

const App = () => {
  const [loading, setloading] = useState(true)
  const [data, setdata] = useState([])
  const [filteredarr, setfilteredarr] = useState([])
  const [inputsearch, setinputsearch] = useState('')
  const [page, setpage] = useState(1)

  useEffect(() => {
    const fetchdata = async () => {
      setloading(true)
      setdata([])
      try {
        const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=50`)
        if (response) {
          const data = await response.json()
          setdata(data)
          setfilteredarr(data)
          setloading(false)
        }
      } catch (err) {
        console.log(err);
        setloading(false)
      }
    }
    fetchdata()
  }, [page])

  const filteredArray = (text) => {
    setdata([])
    if (text == "All Photos") {
      setdata(filteredarr)
    } else {
      const filtered = filteredarr.filter((elem) => {
        return elem.author == text
      })
      setdata(filtered)
    }
  }
  const onsearch = (value) => {
    setinputsearch(value)
    handleinput(value)
  }

  const handleinput = (text) => {
    setdata([])
    const filtered = filteredarr.filter((elem) =>
      elem.author.toLowerCase().includes(text.toLowerCase())
    )
    setdata(filtered)
  }

  return (
    <div className="bg-black text-white p-4">
      <h1 className='text-center text-5xl font-bold mb-8'><span className='text-red-600 text-6xl'>E</span>xplore <span className='text-red-600 text-6xl'>Y</span>our <span className='text-6xl text-red-600'>G</span>allery</h1>

      <Categories filteredArray = {filteredArray} onsearch = {onsearch} inputsearch = {inputsearch}/>

      <AllImages loading = {loading} data = {data} />
      <Buttons page = {page} setpage = {setpage}/>
    </div>
  )
}

export default App
