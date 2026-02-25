import { useDispatch, useSelector } from 'react-redux'
import { fetchusers } from './redux/get/getSlice.js'
import './App.css'

function App() {
  const users = useSelector((state) => state.getSlice.data)
  const loading = useSelector((state) => state.getSlice.loading)
  const error = useSelector((state) => state.getSlice.error)
  const dispatch = useDispatch()

  return (
    <>
      <div>
        <h1>Redux Toolkit API Call</h1>
        <button onClick={() => dispatch(fetchusers())}>Fetch Users</button>

        {loading && <p>Loading...</p>}
        {error && <p>Error: {error}</p>}

        <ul className='ul-container'>
          {users.map((user) => (
            <li className='li-container' key={user.id}>
              {user.name} - {user.email} - {user.address.city}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
