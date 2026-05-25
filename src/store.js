// src/store.js
import { configureStore } from '@reduxjs/toolkit'
import uiReducer from './slices/uiSlice'
import settingsReducer from './slices/settingsSlice'
import cartReducer from './slices/cartSlice'
import appReducer from './slices/appSlice'
import { iplApi } from './slices/iplApi'  // RTK Query API

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    settings: settingsReducer,
    cart: cartReducer,
    app: appReducer,
    [iplApi.reducerPath]: iplApi.reducer, // RTK Query
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(iplApi.middleware),
})
