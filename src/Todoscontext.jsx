import React, { createContext, useState } from 'react';

// Создаем контекст
export const TodosContext = createContext();

// Создаем провайдер
export const TodosProvider = ({ children }) => {
    // Добавляем состояния и функции внутри провайдера

    const [todos, setTodos] = useState([]); // Массив задач
    const [loading, setLoading] = useState(true); // Состояние загрузки
    const [isEditing, setIsEditing] = useState(null); // Идентификатор задачи, которая сейчас редактируется
    const [newTitle, setNewTitle] = useState(''); // Новое название для редактируемой задачи
    const [searchTerm, setSearchTerm] = useState('');  // Поисковый запрос для фильтрации задач
    const [sortByAlpha, setSortByAlpha] = useState(false); // Булевый флаг для сортировки по алфавиту

    const API_URL = 'http://localhost:3005/todos';

    // Функция загрузки задач с сервера
    const fetchTodos = () => {
    setLoading(true);
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
        if (Array.isArray(data)) {
            setTodos(data);
        } else {
            setTodos([]);
        }
        setLoading(false);
        })
        .catch(() => {
            setLoading(false);
        });
    };

    // Добавление новой задачи
    const handleAdd = () => {
    const newTodo = { title: 'Новая задача', completed: false };
    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTodo),
    })
        .then(res => res.json())
        .then(addedTodo => {
        setTodos(prev => [...prev, addedTodo]);
        });
    };

    // Удаление задачи по id
    const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(() => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    });
    };

    // Начало редактирования задачи
    const handleEditStart = (id, currentTitle) => {
    setIsEditing(id);
    setNewTitle(currentTitle);
    };

    // Отмена редактирования
    const handleEditCancel = () => {
    setIsEditing(null);
    setNewTitle('');
    };

    // Сохранение отредактированного названия
    const handleEditSave = (id) => {
    fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
    })
        .then(res => res.json())
        .then(updatedTodo => {
        setTodos(prev => prev.map(todo => (todo.id === id ? updatedTodo : todo)));
        setIsEditing(null);
        });
    };

    // Обработчики для изменения ввода
    const handleChangeTitle = (e) => setNewTitle(e.target.value);
    const handleSearchChange = (e) => setSearchTerm(e.target.value);

    // Передача всех состояний и функций через контекст
    return (
    <TodosContext.Provider
        value={{
        todos,
        setTodos,
        loading,
        fetchTodos,
        handleAdd,
        handleDelete,
        isEditing,
        handleEditStart,
        handleEditCancel,
        handleEditSave,
        newTitle,
        handleChangeTitle,
        searchTerm,
        handleSearchChange,
        sortByAlpha,
        setSortByAlpha,
        }}
    >
        {children}
    </TodosContext.Provider>
    );
};
