import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import editorReducer from './slices/editorSlice'
import designsReducer from './slices/designsSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    editor: editorReducer,
    designs: designsReducer,
  },
})
