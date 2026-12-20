import { createSlice } from '@reduxjs/toolkit';

const productslice = createSlice({
  name: "productslice",
  initialState: {
    products: JSON.parse(localStorage.getItem('products')) || [],
    cartitems: JSON.parse(localStorage.getItem('cartitems')) || [],
    loading: false,
    error: null
  },
  reducers: {
   
 addcartitem: (state, action) => {
  const index = state.cartitems.findIndex(it => it.id === action.payload.id);
  const requestedQty = action.payload.quantity || 1;
  if (index !== -1) {
    
    const maxRooms = action.payload.availableRooms ?? state.cartitems[index].availableRooms;
    state.cartitems[index].quantity = Math.min(
      state.cartitems[index].quantity + requestedQty,
      maxRooms
    );
  } else {
   
    state.cartitems.push({ ...action.payload });
  }
  localStorage.setItem('cartitems', JSON.stringify(state.cartitems));
},
    setproduct: (state, action) => {
      state.products = action.payload;
      localStorage.setItem('products', JSON.stringify(state.products));
    },
    updateproduct: (state, action) => {
      const index = state.products.findIndex(pr => pr.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
        localStorage.setItem('products', JSON.stringify(state.products));
      }
    },
    deleteproduct: (state, action) => {
      state.products = state.products.filter(pr => pr.id !== action.payload);
      localStorage.setItem('products', JSON.stringify(state.products));
    },

    // Cart
    addcartitem: (state, action) => {
      const index = state.cartitems.findIndex(it => it.id === action.payload.id);
      if (index !== -1) {
        state.cartitems[index].quantity += 1;
      } else {
        // Ensure cart item carries availableRooms
        state.cartitems.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem('cartitems', JSON.stringify(state.cartitems));
    },

    quantityincrement: (state, action) => {
      const item = state.cartitems.find(i => i.id === action.payload.id);
      if (item) {
        const max = action.payload.hotelRooms ?? item.availableRooms;
        if (item.quantity < max) {
          item.quantity += 1;
          localStorage.setItem('cartitems', JSON.stringify(state.cartitems));
        }
      }
    },

    qualitydecrement: (state, action) => {
      const item = state.cartitems.find(i => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        localStorage.setItem('cartitems', JSON.stringify(state.cartitems));
      }
    },

    handlecartitem: (state, action) => {
      state.cartitems = state.cartitems.filter(it => it.id !== action.payload);
      localStorage.setItem('cartitems', JSON.stringify(state.cartitems));
    }
  }
});

export const {
  addproduct,
  addcartitem,
  quantityincrement,
  qualitydecrement,
  handlecartitem,
  updateproduct,
  deleteproduct,
  setproduct
} = productslice.actions;

export const selectCartItems = state => state.productstate.cartitems;
export const selectProducts = state => state.productstate.products;

export default productslice.reducer;