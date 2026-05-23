import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";

const fetchProducts = createAsyncThunk(
  "products",
  async () => {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();

    return data.products;
  }
);

const initialState = {
    items: [],
    status: undefined,
    error: null
}

const productSlice = createSlice({
    name: "products",
    initialState,
   extraReducers: (builder) => {
  builder
    .addCase(fetchProducts.pending, (state) => {
      state.status = "loading";
    })
    .addCase(fetchProducts.fulfilled, (state, action) => {
      state.status = "succeeded";
      state.items = action.payload;
    })
    .addCase(fetchProducts.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message;
    });
}
})


export default productSlice.reducer;
export {fetchProducts};