import WebApp from '@twa-dev/sdk'
import './App.css'

function App() {
  const user = WebApp.initDataUnsafe.user

  return (
    <div className="container">
      <h1>Plastikoin Mini App</h1>

      <div className="card">
        <h2>Telegram User Info</h2>
        {user ? (
          <table>
            <tbody>
              <tr>
                <td className="label">ID</td>
                <td>{user.id}</td>
              </tr>
              <tr>
                <td className="label">First Name</td>
                <td>{user.first_name}</td>
              </tr>
              <tr>
                <td className="label">Username</td>
                <td>{user.username ?? '—'}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p className="hint">
            No user data available. Open this app inside Telegram.
          </p>
        )}
      </div>

      <button className="expand-btn" onClick={() => WebApp.expand()}>
        Expand App
      </button>
    </div>
  )
}

export default App
