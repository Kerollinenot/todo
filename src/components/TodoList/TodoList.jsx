import styles from './TodoList.module.css'
import TodoItem from '../TodoItem/TodoItem'

export default function TodoList({ list, onDelete, onToggleCheckBox, toggleCompleted, openModal }) {

  const todoList = list.map(todo => {
    return <TodoItem key={todo.id} todo={todo} onDelete={onDelete} onToggleCheckBox={onToggleCheckBox} toggleCompleted={toggleCompleted} openModal={openModal} />
  })

  return (
    <div className={`${styles.todoList}`}>
      {list.length > 0 ? todoList : "ДОБАВЬТЕ ЗАДАЧУ"}
    </div>
  )
}
