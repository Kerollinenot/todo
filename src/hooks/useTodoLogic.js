import { useEffect, useState } from "react";

export const useTodoLogic = () => {
    const [todos, setTodos] = useState(() => {
        const savedTodos = localStorage.getItem('todos');
        return savedTodos ? JSON.parse(savedTodos) : []
    });

    const [sortType, setSortType] = useState('newFirst')
    const [filterType, setFilterType] = useState('newFirst')
    const [selectedTodos, setSelectedTodos] = useState([])
    const [modalTodo, setModalTodo] = useState(todos[0] ? todos[0] : { id: 0, text: '', completed: false, date: Date.now(), isDeleting: false })

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos))
    }, [todos])

    const addTodo = (text) => {
        setTodos([...todos, { id: ~~(Math.random() * 100000000), text: text, completed: false, date: Date.now(), isDeleting: false }])
    }

    const deleteTodo = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id
                ? { ...todo, isDeleting: true }
                : todo
        ));

        setTimeout(() => {
            setTodos(todos.filter(todo => todo.id !== id));
        }, 500);
    }

    const clearTodos = () => {
        if (window.confirm("Вы уверены, что хотите очистить весь список задач?")) {
            setTodos(todos.map((todo, index) => ({
                ...todo,
                isDeleting: true,
                delay: index * 100
            })));

            const totalDelay = todos.length * 100 + 500;
            setTimeout(() => {
                setTodos([]);
            }, totalDelay);
        }
    };

    const deleteSelected = () => {
        if (selectedTodos.length === 0) return;

        const selectedWithDelay = todos
            .filter(todo => selectedTodos.includes(todo.id))
            .map((todo, index) => ({ ...todo, isDeleting: true, delay: index * 100 }));

        setTodos(todos.map(todo =>
            selectedTodos.includes(todo.id)
                ? selectedWithDelay.find(t => t.id === todo.id) || todo
                : todo
        ));

        const totalDelay = selectedWithDelay.length * 100 + 500;
        setTimeout(() => {
            setTodos(todos.filter(todo => !selectedTodos.includes(todo.id)));
            setSelectedTodos([]);
        }, totalDelay);
    }

    const toggleCheckbox = (id) => {
        if (selectedTodos.includes(id)) {
            setSelectedTodos(selectedTodos.filter(todoId => todoId !== id))
        } else {
            setSelectedTodos([...selectedTodos, id])
        }
    }

    const toggleCompleted = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    }

    const getSortedTodos = (todos, sortType) => {
        const sorted = [...todos];

        switch (sortType) {
            case "newFirst":
                return sorted.sort((a, b) => b.date - a.date)

            case "oldFirst":
                return sorted.sort((a, b) => a.date - b.date)

            case "alphabet":
                return sorted.sort((a, b) => a.text.localeCompare(b.text))

            case "completedFirst":
                return sorted.sort((a, b) => b.completed - a.completed)

            default:
                return sorted
        }
    }

    const getFiltredTodos = (todos, filterType) => {
        const filtred = [...todos];

        switch (filterType) {
            case "completedFilter":
                return filtred.filter((todo) => todo.completed)

            case "uncompletedFilter":
                return filtred.filter((todo) => !todo.completed)

            default:
                return filtred
        }
    }

    const openModal = (id) => {
        let todo = todos.find(todo => todo.id === id)
        let modal = document.getElementById("modal-overlay");
        modal.classList.remove('invisible')
        setModalTodo(todo);
    }

    const closeModal = (action, id, newText) => {
        let modal = document.getElementById("modal-overlay");
        switch (action) {
            case "delete":
                setTodos(todos.map(todo =>
                    todo.id === id
                        ? { ...todo, isDeleting: true }
                        : todo
                ));

                setTimeout(() => {
                    setTodos(todos.filter(todo => todo.id !== id));
                }, 500);
                break;

            case "save":
                setTodos(todos.map(todo => {
                    if (todo.id === id) {
                        todo.text = newText
                        return todo
                    }
                    else return todo
                }))
                break;

            default:

                break;
        }

        modal.classList.add('invisible')
    }

    return {
        todos: getFiltredTodos(getSortedTodos(todos, sortType), filterType),
        modalTodo,
        setSortType,
        setFilterType,
        addTodo,
        deleteTodo,
        clearTodos,
        deleteSelected,
        toggleCheckbox,
        toggleCompleted,
        openModal,
        closeModal
    }
}

