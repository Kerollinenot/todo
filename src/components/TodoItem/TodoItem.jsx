import { FaCheck } from "react-icons/fa";
import { ImCross } from "react-icons/im";

import styles from './TodoItem.module.css'

export default function TodoItem({ todo, onToggleCheckBox, openModal, toggleCompleted }) {
  return (
    <div
      className={`${styles.todo} ${todo.isDeleting ? styles.deleting : ""}`}
      style={todo.isDeleting ? {
        animationDelay: `${todo.delay}ms`,
        transitionDelay: `${todo.delay}ms`
      } : {}}
      onClick={(e) => openModal(todo.id)}>
      <input className={styles.checkbox} type='checkbox' onClick={(e) => {
        e.stopPropagation();
        onToggleCheckBox(todo.id)
      }
      } />
      <span className={todo.completed ? styles.completed : ""}>{todo.text}</span>
      <button
        className={`
          ${styles['completed-btn']} 
          ${todo.completed ? styles.completed : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleCompleted(todo.id)
        }}> {todo.completed ? <FaCheck /> : <ImCross />}  </button>
    </div>
  )
}
