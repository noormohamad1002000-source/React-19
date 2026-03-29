import { creatAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const fetchProducts = creatAsyncThunk('fetch/user', async () => {
    const response = await fetch("https://dummyjson.com/products")
    return response.json()
})

const initialState = {
    productData: [],
    isLoading: false,
    error: null
}

const productSlice = createSlice({
    name: Product,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.isLoading=true
                state.error = null
            })
            .addCase(fetchProducts.fulfilled,(state,action)=>{
                
            })
    }
}

)