 import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { ColumnData, type TaskTypes } from '../../utils/data'

export interface ColumnState {
  data: TaskTypes[]
}

const initialState: ColumnState = {
  data: ColumnData,
}

export const ColumnSlice = createSlice({
  name: 'columns',
  initialState,
  reducers: {
   addColumn: (state, action: PayloadAction<{ title: string }>) => {
      const newColumn: TaskTypes = {
        id: state.data.length + 1,
        title: action.payload.title,
        data: []
      };
      state.data.push(newColumn);
    },

    editColumn: (state, action: PayloadAction<{ id: number; title: string }>) => {
      const { id, title } = action.payload;
      const column = state.data.find(col => col.id === id);
      if (column) {
        column.title = title;
      }
    },
    deleteColumn: (state, action: PayloadAction<{ id: number }>) => {
      const { id } = action.payload;
      state.data = state.data.filter(col => col.id !== id);
    },
    addTask:(state,action)=>{
        const { columnId, task } = action.payload;
        const column = state.data.find(col => col.id === columnId);
        if (column) {
          const newTask = {
            id: column.data.length + 1,
            desc: task
          };
          column.data.push(newTask);
        }
    },
    editTask: (state, action: PayloadAction<{ columnId: number; taskId: number; desc: string }>) => {
      const { columnId, taskId, desc } = action.payload;
      const column = state.data.find(col => col.id === columnId);
      if (column) {
        const task = column.data.find(t => t.id === taskId);
        if (task) {
          task.desc = desc;
        }
      }
    },
    deleteTask: (state, action: PayloadAction<{ columnId: number; taskId: number }>) => {
      const { columnId, taskId } = action.payload;
      const column = state.data.find(col => col.id === columnId);
      if (column) {
        column.data = column.data.filter(t => t.id !== taskId);
      }
    },  
  },
})

// Action creators are generated for each case reducer function
export const { addColumn,editColumn,deleteColumn,addTask,editTask,deleteTask} = ColumnSlice.actions

export default ColumnSlice.reducer