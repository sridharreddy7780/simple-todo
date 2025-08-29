// Write your code here
import './index.css'

const TodoItem = props => {
  const {simpletodo, dbTodo} = props
  const {id, title} = simpletodo

  const deleteTodo = () => {
    dbTodo(id)
  }

  return (
    <li className="list-container">
      <p className="title">{title}</p>
      <button type="button" className="button" onClick={deleteTodo}>
        Delete
      </button>
    </li>
  )
}

export default TodoItem
