import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useGetPointsTableQuery, useGetTeamByIdQuery } from '../slices/iplApi'
import { selectTeam, setActiveView } from '../slices/uiSlice'
import { updateSetting } from '../slices/settingsSlice'
import { addTicket, removeTicket } from '../slices/cartSlice'
import { fetchSummary } from '../slices/appSlice'

export function IplDashboard() {
  const dispatch = useDispatch()

  const ui = useSelector((state) => state.ui)
  const settings = useSelector((state) => state.settings)
  const cart = useSelector((state) => state.cart)
  const app = useSelector((state) => state.app)

  const {
     table = [],
    isLoading: loadingTable,
    isError,
  } = useGetPointsTableQuery()

  const {  selectedTeam } = useGetTeamByIdQuery(ui.selectedTeamId, {
    skip: !ui.selectedTeamId,
  })

  const subtotal = cart.items.reduce(
    (sum, i) => sum + i.qty * i.pricePerTicket,
    0
  )
  const total = subtotal - subtotal * cart.discount

  return (
    <div style={{ padding: '1.5rem', fontFamily: 'system-ui' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <h2>IPL Points Dashboard (Redux Toolkit)</h2>
          <p style={{ fontSize: 13, color: '#666' }}>
            Shared state (UI, settings, cart) + RTK Query for points table.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <select
            value={settings.season}
            onChange={(e) => dispatch(updateSetting({ key: 'season', value: Number(e.target.value) }))}
          >
            <option value={2024}>2024</option>
            <option value={2025}>2025</option>
            <option value={2026}>2026</option>
          </select>
          <button onClick={() => dispatch(fetchSummary())}>
            {app.status === 'loading' ? 'Refreshing...' : 'Refresh summary'}
          </button>
        </div>
      </header>

      {app.lastUpdated && (
        <p style={{ fontSize: 12, color: '#666' }}>
          Last summary: {new Date(app.lastUpdated).toLocaleTimeString()} – {app.note}
        </p>
      )}

      <main style={{ display: 'grid', gridTemplateColumns: '2fr 1.3fr', gap: '1rem' }}>
        <section>
          <h3>Points Table</h3>
          {loadingTable && <p>Loading points table...</p>}
          {isError && <p style={{ color: 'red' }}>Error loading table.</p>}
          {!loadingTable && !isError && (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
              <thead>
                <tr>
                  <th style={thStyle}>#</th>
                  <th style={thStyle}>Team</th>
                  <th style={thStyle}>M</th>
                  <th style={thStyle}>W</th>
                  <th style={thStyle}>L</th>
                  <th style={thStyle}>NRR</th>
                  <th style={thStyle}>Pts</th>
                  <th style={thStyle}></th>
                </tr>
              </thead>
              <tbody>
                {table.map((team, index) => (
                  <tr key={team.id}>
                    <td style={tdStyle}>{index + 1}</td>
                    <td style={tdStyle}>{team.name}</td>
                    <td style={tdStyle}>{team.matches}</td>
                    <td style={tdStyle}>{team.wins}</td>
                    <td style={tdStyle}>{team.losses}</td>
                    <td style={tdStyle}>{team.nrr.toFixed(3)}</td>
                    <td style={tdStyle}>{team.points}</td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => dispatch(selectTeam(team.id))}
                        style={{ fontSize: 12 }}
                      >
                        View
                      </button>{' '}
                      <button
                        onClick={() =>
                          dispatch(
                            addTicket({
                              teamId: team.id,
                              teamName: team.name,
                              pricePerTicket: 1500,
                            })
                          )
                        }
                        style={{ fontSize: 12 }}
                      >
                        Add ticket
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section style={{ display: 'grid', gap: '1rem' }}>
          <div style={cardStyle}>
            <h4>Selected team details</h4>
            {!ui.selectedTeamId && <p style={{ fontSize: 13 }}>Click “View” on a team.</p>}
            {ui.selectedTeamId && !selectedTeam && <p>Loading team...</p>}
            {selectedTeam && (
              <ul style={{ fontSize: 14 }}>
                <li><strong>{selectedTeam.name}</strong> ({selectedTeam.id})</li>
                <li>Matches: {selectedTeam.matches}</li>
                <li>Wins: {selectedTeam.wins}</li>
                <li>Losses: {selectedTeam.losses}</li>
                <li>Net run rate: {selectedTeam.nrr.toFixed(3)}</li>
                <li>Points: {selectedTeam.points}</li>
              </ul>
            )}
          </div>

          <div style={cardStyle}>
            <h4>Cart (shared slice)</h4>
            {cart.items.length === 0 && (
              <p style={{ fontSize: 13 }}>Add tickets from the points table.</p>
            )}
            {cart.items.map((item) => (
              <div key={item.teamId} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 13 }}>
                  {item.teamName} × {item.qty}
                </span>
                <button
                  onClick={() => dispatch(removeTicket(item.teamId))}
                  style={{ fontSize: 10 }}
                >
                  remove
                </button>
              </div>
            ))}
            {cart.items.length > 0 && (
              <div style={{ marginTop: 8, fontSize: 13 }}>
                <div>Subtotal: ₹{subtotal.toLocaleString()}</div>
                <div>Discount: {cart.discount * 100}%</div>
                <div><strong>Total: ₹{total.toLocaleString()}</strong></div>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

const thStyle = {
  textAlign: 'left',
  borderBottom: '1px solid #ddd',
  padding: '4px 6px',
}

const tdStyle = {
  borderBottom: '1px solid #eee',
  padding: '4px 6px',
}

const cardStyle = {
  border: '1px solid #ddd',
  borderRadius: 8,
  padding: '8px 10px',
}
