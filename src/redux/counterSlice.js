import { createSlice } from "@reduxjs/toolkit";

// why counter slice- Trying to create a slice which correspond to a counter functionality
// slice is like a small section of store for particular feature which have its own state, action,reducer.Jo eska state ha wo store ka state ka he part ha. state of all slice cobine to form state of store.

const counterSlice = createSlice({
  // createSlice -A function that accepts an initial state, an object full of reducer functions, and a "slice name", and automatically generates action creators and action types that correspond to the reducers and state.

  name: "myCounterSlice",
  initialState: { value: 0 },
  reducers: {
    increment(state) {
      state.value += 1;
    },
    decrement(state) {
      state.value -= 1;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;

/*Redux Toolkit returns an object that looks conceptually like:

const counterSlice = {
  name: "myCounterSlice",

  actions: {
    increment: function () {},
    decrement: function () {},
  },

  reducer: function () {},
};

5. Where does state come from?

You wrote:

increment(state) {
  state.value += 1;
}

and asked:

How is state appearing automatically?

Good question.

You are not calling this function yourself.

Redux calls it for you.

Think of Redux doing something like:

increment(currentState);

Behind the scenes*/
