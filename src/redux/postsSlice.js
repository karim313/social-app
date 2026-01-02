import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { s } from "framer-motion/client";
import { create } from "framer-motion/m";
const initialState = {
    posts: [],
    isLoading: false,
    error: null
}
export const getPosts = createAsyncThunk("postsSlice/getPosts",async ()=>{
    const {data} = await axios.get("https://jsonplaceholder.typicode.com/posts")
    console.log(data);
    return data.data
})

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder.addCase(getPosts.pending, (state, action)=>{
            state.isLoading = true
        })
        builder.addCase(getPosts.fulfilled, (state, action)=>{
            state.isLoading = false
            state.posts = action.payload
        })
        builder.addCase(getPosts.rejected, (state, action)=>{
            state.isLoading = false
            state.error = action.error
        })
    
    }
})
export const postsReducer = postsSlice.reducer;