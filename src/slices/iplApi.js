import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react'

const mockTeams = [
  { id: 'CSK', name: 'Chennai Super Kings', matches: 14, wins: 9, losses: 5, nrr: 0.781, points: 18 },
  { id: 'MI',  name: 'Mumbai Indians',      matches: 14, wins: 8, losses: 6, nrr: 0.421, points: 16 },
  { id: 'RCB', name: 'Royal Challengers Bengaluru', matches: 14, wins: 7, losses: 7, nrr: 0.015, points: 14 },
  { id: 'GT',  name: 'Gujarat Titans',      matches: 14, wins: 6, losses: 8, nrr: -0.102, points: 12 },
  // add more teams if you like
]

const sleep = (ms) => new Promise((res) => setTimeout(res, ms))

export const iplApi = createApi({
  reducerPath: 'iplApi',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getPointsTable: builder.query({
      async queryFn() {
        await sleep(300)
        const sorted = [...mockTeams].sort((a, b) => b.points - a.points || b.nrr - a.nrr)
        return {  sorted }
      },
    }),
    getTeamById: builder.query({
      async queryFn(teamId) {
        await sleep(200)
        const team = mockTeams.find((t) => t.id === teamId)
        //if (!team) return { error: { status: 404,  'Team not found' } }
        return {  team }
      },
    }),
  }),
})

export const { useGetPointsTableQuery, useGetTeamByIdQuery } = iplApi
