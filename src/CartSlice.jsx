import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // cart items array
  },

  reducers: {

    // ADD ITEM TO CART
    addItem: (state, action) => {
      const { name, image, cost } = action.payload;

      const existingItem = state.items.find(item => item.name === name);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          name,
          image,
          cost,
          quantity: 1
        });
      }
    },

    // REMOVE ITEM FROM CART
    removeItem: (state, action) => {
      const name = action.payload; 
      state.items = state.items.filter(item => item.name !== name);
    },

    // UPDATE ITEM QUANTITY
    updateQuantity: (state, action) => {
      const { name, quantity } = action.payload;

      const itemToUpdate = state.items.find(item => item.name === name);

      if (itemToUpdate) {
        if (quantity <= 0) {
          // remove item if quantity becomes 0
          state.items = state.items.filter(item => item.name !== name);
        } else {
          itemToUpdate.quantity = quantity;
        }
      }
    },

  },
});

// EXPORT ACTIONS
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

// EXPORT REDUCER
export default CartSlice.reducer;