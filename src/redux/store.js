// configureStore is used to create your store
// counterReducer is just varible name and it will recive reducer from counterSlice.js file as we are exporting reducers from their by default.
// A slice does not create a separate store. A slice owns a portion of the store's state. The store's state is the combination of all slice states.
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";

//initilize the store,call the configure store and inside it pass the reducer
const store = configureStore({
  //  all the multiple reducer will be combined together in below single object
  reducer: {
    CounterSlice: counterReducer,
  },
});

export default store;
