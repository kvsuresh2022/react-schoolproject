import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@/store'

type State = { value: number }

const initialState: State = { value: 0 }

const slice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
    set: (state, action: PayloadAction<number>) => { state.value = action.payload }
  }
})

export const { increment, decrement, set } = slice.actions
export default slice.reducer

export const selectCount = (state: RootState) => state.counter.value
