import { useReducer, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const initialState = [
  { id: 1, text: '리엑트 강의듣기', done: false },
  { id: 2, text: '클로드 공부하기', done: false },
]

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), text: action.text, done: false }]
    case 'TOGGLE':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      )
    case 'DELETE':
      return state.filter(todo => todo.id !== action.id)
    default:
      return state
  }
}

function TodoPage() {
  const [todos, dispatch] = useReducer(reducer, initialState)
  const [input, setInput] = useState('')
  const navigate = useNavigate()
  const { state } = useLocation()
  const name = state.name

  const handleAdd = () => {
    if (!input.trim()) return
    dispatch({ type: 'ADD', text: input })
    setInput('')
  }

  return (
    <div>
      <button onClick={() => navigate('/')}>뒤로가기</button>
      <h2>{name ? `${name}의 Todo List` : 'Todo List'}</h2>

      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') {
            handleAdd()
          }
        }}
        placeholder="할 일 입력"
      />
      <button onClick={handleAdd}>추가</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => dispatch({ type: 'TOGGLE', id: todo.id })}
            />
            <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: 'DELETE', id: todo.id })}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TodoPage
