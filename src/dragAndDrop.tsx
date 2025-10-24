import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from './redux/store'
import { addColumn } from './redux/slice/columnSlice'
import Colums from './components/colums'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'



const DragAndDrop = () => {
  const dispatch = useDispatch()
  const [columnValue, setColumnValue] = useState('')
  const data = useSelector((state: RootState) => state.data)

  const handleColumnCreate = (e) => {
    e.preventDefault();
    dispatch(addColumn({ title: columnValue }))
  }

  return (
    <>
      <div className='border border-gray-400 rounded-2xl p-5 my-10'>
        <h4 className='text-center font-bold'>Create a New Column </h4>
        <form className='flex items-center justify-center gap-5' onSubmit={(e) => handleColumnCreate(e)}>
          <input type='text' placeholder='Enter Column Name' className='p-2 border border-dark' onChange={(e) => setColumnValue(e.target.value)} />
          <button className='border rounded-4xl bg-blue-300' type='submit'>Create New Column</button>
        </form>
      </div>

      <div className='flex items-center justify-center gap-5'>
        <DndProvider backend={HTML5Backend}>
          {
            data.map(({ id, title, data }) => {
              return (
                <Colums id={id} title={title} data={data} />
              )
            })
          }
        </DndProvider>
      </div>
    </>
  )
}

export default DragAndDrop