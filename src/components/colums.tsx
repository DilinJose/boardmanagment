import React, { useState } from 'react'
import { ColumnData, type TaskTypes } from '../utils/data';
import { useDispatch } from 'react-redux';
import { addTask, deleteColumn, deleteTask, editColumn, editTask } from '../redux/slice/columnSlice';
import { Trash } from 'lucide-react';
import { PencilOff } from 'lucide-react';


const Colums: React.FC<TaskTypes> = ({ id, title, data }) => {
    const dispatch = useDispatch()
    const [displayForm, setDisplayForm] = useState(false)
    const [showEditForm, setShowEditForm] = useState(false)
    const [showEditTaskForm, setShowEditTaskForm] = useState(false)
    const [editTitle, setEditTitle] = useState(title)
    const [editTaskValue, setEditTaskValue] = useState({ id: 0, desc: "" })

    const [task, setTask] = useState("")

    const handleTaskCreate = (e: React.FormEvent, id: number) => {
        e.preventDefault();
        dispatch(addTask({ columnId: id, task: task }))
        setDisplayForm(false);
    }

    const handleColumnEdit = (e: React.FormEvent, id: number) => {
        e.preventDefault()
        dispatch(editColumn({ id, title: editTitle }))
        setShowEditForm(!showEditForm);
    }


    const handleTitleEdit = (id: number, desc: string) => {
        setShowEditForm(!showEditForm);
    }

    const handleColumnDelete = (id: number) => {
        dispatch(deleteColumn({ id }))
    }




    //Task Handlers

    const handleTaskEditFormOpen = (id: number, desc: string) => {
        setEditTaskValue({ id, desc });
        setShowEditTaskForm(!showEditTaskForm);
    }

    const handleTaskEdit = (e: React.FormEvent, columnId: number) => {
        e.preventDefault()
        dispatch(editTask({ columnId: columnId, taskId: editTaskValue.id, desc: editTaskValue.desc }))
        setShowEditTaskForm(!showEditTaskForm);
    }

    const handleTaskDelete = (id: number) => {
        dispatch(deleteTask({ columnId: id, taskId: id }))
    }

    return (
        <div className='flex flex-col gap-5'>

            <div>
                {displayForm && <div >
                    <form onSubmit={(e) => handleTaskCreate(e, id)}>
                        <div className='flex flex-col gap-2'>
                            <label>Create New Task:</label>
                            <input className='p-2 border border-dark' type='text' placeholder='Enter new Task' onChange={(e) => setTask(e.target.value)} />
                        </div>
                        <button className='border rounded-4xl bg-green-300' type='submit'>Create New Task</button>
                        <button className='border rounded-4xl bg-red-300 mx-2' onClick={() => setDisplayForm(false)}>Cancel</button>
                    </form>
                </div>}


                {showEditForm && <div className=''>
                    <form className='' onSubmit={(e) => handleColumnEdit(e, id)}>
                        <div className='flex flex-col gap-2'>
                            <label>Edit Title:</label>
                            <input className='p-2 border border-dark' type='text' value={editTitle} placeholder='Title' onChange={(e) => setEditTitle(e.target.value)} />
                        </div>
                        <button className='border rounded-4xl bg-green-300' type='submit'>Edit title</button>
                        <button className='border rounded-4xl bg-red-300 mx-2' onClick={() => setShowEditForm(false)}>Cancel</button>

                    </form>
                </div>}

                {showEditTaskForm && <div className=''>
                    <form className='' onSubmit={(e) => handleTaskEdit(e, id)}>
                        <div className='flex flex-col gap-2'>
                            <label>Edit Task:</label>
                            <input className='p-2 border border-dark' type='text' value={editTaskValue.desc} placeholder='Task' onChange={(e) => setEditTaskValue({ ...editTaskValue, desc: e.target.value })} />
                        </div>
                        <button className='border rounded-4xl bg-green-300' type='submit'>Edit Task</button>
                        <button className='border rounded-4xl bg-red-300 mx-2' onClick={() => setShowEditTaskForm(false)}>Cancel</button>

                    </form>
                </div>}


            </div>

            <div className='border border-darkgray rounded-md p-4 w-64 mx-2 bg-white'>
                <div className='flex items-center justify-between'>
                    <h1 className='flex items-center gap-2'>{title} <span className='flex items-center gap-2'> <PencilOff size={15} onClick={() => handleTitleEdit(id, title)} /> <Trash size={15} onClick={() => handleColumnDelete(id)} /></span></h1>
                    <button className='bg-blue-300 px-2 py-1 rounded-md' onClick={() => setDisplayForm(true)}>+ Add Task</button>
                </div>
                {
                    data.map(({ id, desc }) => (
                        <div key={id} className='bg-gray-200 p-2 my-2 rounded-md'>
                            <p className='flex items-center gap-2'>{desc} <span className='flex items-center gap-2'> <PencilOff size={15} onClick={() => handleTaskEditFormOpen(id, desc)} /> <Trash size={15} onClick={() => handleTaskDelete(id)} /></span></p>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default Colums