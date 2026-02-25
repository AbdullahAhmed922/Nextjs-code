import { useSelector ,useDispatch } from 'react-redux'
import { decrement, increment ,multiply } from './redux/counter/counterSlice'
import Navbar from './components/Navbar.jsx'
import './App.css'

function App() {
  const count = useSelector(state => state.counter.value)
  const dispatch = useDispatch()
  return (
    <>
    <div>
      <Navbar />
      <button onClick={() => dispatch(decrement())}>-</button>
      {count}
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(multiply())}>x2</button>
    </div>
    </>
  )
}

export default App
