import './App.css'
import { useReducer } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { userReducer, init } from './reducers/userReducer'
import data from './data'
import TodoPage from './pages/TodoPage'

function Home() {
  const [state, dispatch] = useReducer(userReducer, data, init)
  const navigate = useNavigate()

  return (
    <div>
      <input
        type="text" placeholder='이름을 입력하세요'
        value={state.name}
        onChange={(e) => dispatch({ type: 'SET_NAME', payload: e.target.value })}
      />

      <input
        type="number" placeholder='생년월일을 입력하세요'
        value={state.year}
        onChange={(e) => dispatch({ type: 'SET_YEAR', payload: e.target.value })}
      />

      {state.warning && <p style={{ color: 'red' }}>{state.warning}</p>}

      <p>이름 : {state.name}</p>
      <p>연도 : {state.year}</p>

      <button onClick={() => dispatch({ type: 'RESET', payload: data })}>
        초기화
      </button>
      <button onClick={() => navigate('/todo', { state: { name: state.name } })}>
        Todo 리스트
      </button>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todo" element={<TodoPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
