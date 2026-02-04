import React, { useEffect, useState } from 'react'
import NotesForm from './components/NotesForm'
import ShowNotes from './components/ShowNotes'

const App = () => {
  const [title, settitle] = useState('')
  const [desc, setdesc] = useState('')
  const [notes, setnotes] = useState([])
  const [editindex, seteditindex] = useState(null)

  const submitHandler = (e) => {
    e.preventDefault()
    settitle('')
    setdesc('')
    settoLocalStorage();
  }
  const deletenote = (idx) => {
    const newnotes = [...notes]
    newnotes.splice(idx, 1)
    setnotes(newnotes)
    localStorage.setItem("notes", JSON.stringify(newnotes));
  }
  const handleEdit = (idx) => {
    let newnote = notes[idx]
    settitle(newnote.title)
    setdesc(newnote.desc)
    seteditindex(idx)
  }

  const settoLocalStorage = () => {
    if (editindex != null) {
      let updated = [...notes]
      updated[editindex] = { title, desc }
      setnotes(updated)
      localStorage.setItem("notes", JSON.stringify(updated))
    } else {
      let newnotes = [...notes]
      newnotes.push({ title: title, desc: desc })
      setnotes(newnotes)
      localStorage.setItem("notes", JSON.stringify(newnotes));
    }
    seteditindex(null)
  }

  useEffect(() => {
    let notes = localStorage.getItem("notes")
    if (notes) {
      notes = JSON.parse(notes)
      setnotes(notes)
    }
  }, [])

  return (
    <div className='p-5'>
      <NotesForm submitHandler={submitHandler} title={title} settitle={settitle} desc={desc} setdesc={setdesc} />
      <ShowNotes notes={notes} deletenote={deletenote} handleEdit={handleEdit} />
    </div>
  )
}

export default App
