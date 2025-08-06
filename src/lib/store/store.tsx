
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      todo: counterReducer,
    },
  });
};

// Types
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
// Optional default store if you're not using SSR
export const store = makeStore();
