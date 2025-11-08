import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  toDoList: [],
};

const toDoSlice = createSlice({
  name: "todos",
  initialState: initialState,
  reducers: {
    addItem: (state, action) => {
      const currentToDo = {
        id: state.toDoList.length === 0 ? 1 : state.toDoList.length + 1,
        title: action.payload,
      };
      state.toDoList.push(currentToDo);
    },
    removeItem: (state, action) => {
      console.log(action);
      state.toDoList = state.toDoList.filter(
        (item) => item.id !== action.payload
      );
      return state;
    },
    clearAllItems: (state) => {
      state.toDoList = [];
    },
    updateItem: (state, action) => {
      const { id, updatedTitle } = action.payload;
      console.log(action.payload);
      const item = state.toDoList.find((todo) => todo.id === id);
      if (item) {
        item.title = updatedTitle;
      }
    },
  },
});

export const { addItem, removeItem, clearAllItems, updateItem } =
  toDoSlice.actions;

export default toDoSlice.reducer;
