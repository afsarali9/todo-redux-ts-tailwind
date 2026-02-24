import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type Todo = {
  id: number;
  task: string;
  complete: boolean
}
const initialState: Todo[] = []

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => [...state, { id: Date.now(), task: action.payload, complete: false }],
    checkTask: (state, action: PayloadAction<number>) => state.map(todo => todo.id === action.payload ? { ...todo, complete: !todo.complete } : todo),
    removeTask: (state, action: PayloadAction<number>) => state.filter(({ id }) => id !== action.payload)
  }
})

export const { addTask, checkTask, removeTask } = todoSlice.actions
export default todoSlice.reducer