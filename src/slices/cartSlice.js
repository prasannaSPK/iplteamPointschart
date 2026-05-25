import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],      // {teamId, teamName, qty, pricePerTicket}
  discount: 0.1,  // 10% discount
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addTicket(state, action) {
      const { teamId, teamName, pricePerTicket } = action.payload
      const existing = state.items.find((i) => i.teamId === teamId)
      if (existing) {
        existing.qty += 1
      } else {
        state.items.push({ teamId, teamName, pricePerTicket, qty: 1 })
      }
    },
    removeTicket(state, action) {
      state.items = state.items.filter((i) => i.teamId !== action.payload)
    },
  },
})

export const { addTicket, removeTicket } = cartSlice.actions
export default cartSlice.reducer
