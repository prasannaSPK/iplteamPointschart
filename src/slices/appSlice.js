import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// pretend API call (you can replace with real fetch)
const sleep = (ms) => new Promise((res) => setTimeout(res, ms))

export const fetchSummary = createAsyncThunk(
  'app/fetchSummary',
  async () => {
    await sleep(400)
    // Could fetch from an API; here we return mock summary
    return {
      lastUpdated: new Date().toISOString(),
      note: 'Summary refreshed from server',
    }
  }
)

const appSlice = createSlice({
  name: 'app',
  initialState: {
    lastUpdated: null,
    note: '',
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSummary.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.lastUpdated = action.payload.lastUpdated
        state.note = action.payload.note
      })
      .addCase(fetchSummary.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export default appSlice.reducer
