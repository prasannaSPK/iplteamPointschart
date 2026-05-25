import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  activeView: 'points',       // 'points' | 'teamDetail'
  selectedTeamId: null,
  theme: 'light',
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveView(state, action) {
      state.activeView = action.payload
    },
    selectTeam(state, action) {
      state.selectedTeamId = action.payload
      state.activeView = 'teamDetail'
    },
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light'
    },
  },
})

export const { setActiveView, selectTeam, toggleTheme } = uiSlice.actions
export default uiSlice.reducer
