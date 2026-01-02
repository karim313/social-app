import { createSlice } from "@reduxjs/toolkit";

let initialState = {
    counter:0,
    userName:''
}
const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers:{
        increase(state , action){
            state.counter += 1
        },
        decrease(state , action){
            state.counter -= 1
        },
        increaseByAmount(state , action){
            state.counter += action.payload
        }
    }
})

export const counterReducer = counterSlice.reducer
export const {increase, decrease , increaseByAmount } = counterSlice.actions