import './App.css';
import Header from './components/Header/Header';
import ModalWindow from './components/ModalWindow/ModalWindow';
import TodoList from './components/TodoList/TodoList';
import { useTodoLogic } from './hooks/useTodoLogic'


function App() {

  const { 
    todos,
    modalTodo,
    addTodo,
    deleteTodo,
    clearTodos,
    deleteSelected,
    toggleCheckbox,
    toggleCompleted,
    setSortType,
    setFilterType,
    openModal,
    closeModal
  } = useTodoLogic();

  return (
    <div className='app'>
      <Header onAdd={addTodo} onClear={clearTodos} onDeleteSelected={deleteSelected} onChangeSortType={setSortType} onChangeFilterType={setFilterType} />
      <TodoList list={todos} onDelete={deleteTodo} onToggleCheckBox={toggleCheckbox} toggleCompleted={toggleCompleted} openModal={openModal} closeModal={closeModal} />
      <ModalWindow todo={modalTodo} closeModal={closeModal}/>
    </div>
  );
}

export default App;
