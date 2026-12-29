import { useEffect, useState } from "react";

const ToDoList = () => {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => setTodos(data))
    }, [])

    const handleDelete = (id) => {
        setTodos(prev => [...prev.filter(t => t.id != id)]);
    }

    return (
        <>
            <h1>Todo List</h1>
            <ul>
                {todos.map(t => (
                    <li key={t.id}>{t.name} 
                    <button onClick={() => handleDelete(t.id)}>Delete</button>
                </li>
            ))}
            </ul>
        </>
    )
}

export default ToDoList;