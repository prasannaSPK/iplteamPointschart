import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  season: 2026,
  tableMode: 'netRunRate', // or 'wins'
  autoRefresh: false,
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    updateSetting(state, action) {
      const { key, value } = action.payload
      state[key] = value
    },
  },
})

export const { updateSetting } = settingsSlice.actions
export default settingsSlice.reducer
