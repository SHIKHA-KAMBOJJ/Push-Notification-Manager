import {configureStore} from '@reduxjs/toolkit';
import templateReducer from './slices/templateSlice';

export const store = configureStore({
  reducer: {
    templates: templateReducer,
  },
});

// Types (very important for TypeScript)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
