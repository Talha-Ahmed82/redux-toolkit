import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    // value: 0,
    items : localStorage.getItem("cart")? JSON.parse(localStorage.getItem("cart")) : [],
}

const addToCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem:(state,action)=>{
            //     if(state.value < 10){
            //     state.value = state.value + 1;
            //   }
            state.items.push(action.payload);
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        deleteItem:(state,action)=>{
            //   if(state.value > 0){
            //     state.value = state.value - 1;
            //   }
          const cartData = state.items.filter((item) => item.id != action.payload.id);
            state.items = cartData;
            localStorage.setItem("cart", JSON.stringify(cartData));
        },
         deletecart:(state)=>{
              state.value = [];
        }
    }
})

export const {addItem, deleteItem,deletecart} = addToCart.actions;
export default addToCart.reducer;