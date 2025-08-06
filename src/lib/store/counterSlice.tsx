
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const getInitialTodos = () => {
  if (typeof window !== "undefined" && typeof localStorage !== "undefined") {
    const localData = localStorage.getItem("todos");
    return localData ? JSON.parse(localData) : [];
  }
  return []; // Fallback for SSR or if localStorage not available
};


const counterSlice = createSlice({
  name: "todos",
  initialState: getInitialTodos(),
  reducers: {
    Addtodo: (state, actions:PayloadAction<string>) => {
      state.push(actions.payload);
      localStorage.setItem("todos", JSON.stringify(state));
    },
    Removetodo: (state, actions:PayloadAction<number>) => {
      state.splice(actions.payload, 1);
      localStorage.setItem("todos", JSON.stringify(state));
    },
    Edittodo: (state,actions:PayloadAction<{index:number,newValue:string}>) => {
      state.splice(actions.payload.index,1, actions.payload.newValue);
       localStorage.setItem("todos", JSON.stringify(state));
    },
  },
});

export const { Addtodo, Removetodo, Edittodo } = counterSlice.actions;
export default counterSlice.reducer;
