import { useContext, useEffect } from 'react';
import { TodosContext } from './TodosContext'; // импортируем созданный контекст
import styles from './app.module.css';

function App() {
    // Получаем все нужные состояния и функции через useContext
    const {
    todos,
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
    } = useContext(TodosContext);

    // запускать fetch при первом рендере
    useEffect(() => {
    fetchTodos();
    }, []);

    // фильтрация задач по поиску
    const filteredTodos = Array.isArray(todos)
    ? todos.filter(todo =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
        )
    : [];

    // сортировка по алфавиту
    const sortedTodos = sortByAlpha
    ? [...filteredTodos].sort((a, b) => a.title.localeCompare(b.title))
    : filteredTodos;

    return (
        <div className={styles.todoContainer}>
            <h1>Список дел</h1>
            {/* Поле поиска */}
            <input
            type="text"
            placeholder="Поиск..."
            value={searchTerm}
            onChange={handleSearchChange}
            className={styles.searchInput}
            />
            {/* Кнопка для сортировки */}
            <button
            className={styles.btn}
            onClick={() => setSortByAlpha(prev => !prev)}
            >
            {sortByAlpha ? 'Отменить сортировку' : 'Сортировать по алфавиту'}
            </button>

            {loading ? (
            <p>Загрузка...</p>
            ) : sortedTodos.length > 0 ? (
            <ul className={styles.todoList} id="todoList">
                {sortedTodos.map(({ id, title, completed }) => (
                <li key={id} className={styles.todoListItem}>
                    {isEditing === id ? (
                    <>
                        {/* Редактируемое поле */}
                        <input
                        className={styles.inputTask}
                        type="text"
                        value={newTitle}
                        onChange={handleChangeTitle}
                        />
                        {/* Кнопка сохранить */}
                        <button className={styles.btnSave} onClick={() => handleEditSave(id)}>
                        Сохранить
                        </button>
                        {/* Кнопка отмены */}
                        <button className={styles.btnCancel} onClick={handleEditCancel}>
                        Отмена
                        </button>
                    </>
                    ) : (
                    <>
                        {/* Показ задачи и управление */}
                        {title} - {completed ? 'Выполнено' : 'Не выполнено'}
                        <button className={styles.btnEdit} onClick={() => handleEditStart(id, title)}>
                        Изменить
                        </button>
                        <button className={styles.btnDelete} onClick={() => handleDelete(id)}>
                        Удалить
                        </button>
                    </>
                    )}
                </li>
                ))}
            </ul>
            ) : (
            <p className={styles.emptyMessage}>Нет задач. Нажмите "Добавить", чтобы начать.</p>
            )}
            {/* Кнопка добавления */}
            <button className={styles.btn} onClick={handleAdd}>Добавить</button>
        </div>
    );
}

export default App;

// $ json-server --watch src/db.json --port 3005
