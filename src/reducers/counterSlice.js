import {createSlice} from '@reduxjs/toolkit'

const initialState = {count: 0}

const counterSlice = createSlice({
  name: 'counter',
  initialState: initialState,
  reducers: {
    increment: (state, action) => {
      return {
        ...state,
        count: state.count + action.payload.value,
      }
    },
    decrement: (state, action) => {
      return {
        ...state,
        count: state.count - action.payload.value,
      }
    },
  },
})
export const {increment, decrement} = counterSlice.actions
const counterReducer = counterSlice.reducer
export default counterReducer

/*

ACTION CREATORS will be created automatically when we write line number 23 

const increment=(payload)=>{
  return{
    type:"counter/increment",
    payload:payload
  }
}

const decrement=(payload)=>{
  return{
    type:"counter/decrement",
    payload:payload
  }
}
 */
