import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import axios from "axios"

export interface IImages{
  imageId : string
  imageName : string
}

export interface IData{
    id: number
    name: string
    description : string
    isCompleted : boolean
}

export interface CounterState {
  data: IData[]
  isLoading : boolean
  isError : boolean
}


const api : string = "http://37.27.29.18:8001/api/to-dos"

export const getData = createAsyncThunk("Store/getData", async() =>
{
  try {
    const {data} = await axios.get(api)
    return data.data
  } catch (error) {
    console.log(error);
    
  }
})


export const addData = createAsyncThunk("Store/addData", async(newUser, {dispatch})=>
{
  try {
    await axios.post(api, newUser)
    dispatch(getData())
  } catch (error) {
    console.log(error);
    
  }
})


export const delData = createAsyncThunk("Store/delData", async(id, {dispatch})=>
{
  try {
    await axios.delete(`${api}?id=${id}`)
    dispatch(getData())
    
  } catch (error) {
    console.log(error);
    
  }
})

const initialState: CounterState = {
  data : [],
  isLoading : false,
  isError :  false

}

export const StoreSlice = createSlice({
  name: 'Store',
  initialState,
  reducers: {},
  extraReducers : (builder)=>
  {
    builder.addCase(getData.pending, (state, action)=>
    {
      state.isLoading = true
      state.isError = false

    })
    builder.addCase(getData.fulfilled, (state, action)=>
    {
      state.data = action.payload
      state.isLoading = false
      state.isError = false

    })
    builder.addCase(getData.rejected, (state, action)=>
    {
      state.isLoading = false
      state.isError = true

    })
    
  }
})


export const {  } = StoreSlice.actions

export default StoreSlice.reducer









    