import { useState } from 'react'
import styles from './Header.module.css'
export default function Header({ onAdd, onClear, onDeleteSelected, onChangeSortType, onChangeFilterType }) {

    const [text, setText] = useState('')
    const handleSubmit = (e) => {
        e.preventDefault()
        if (text.trim()) {
            onAdd(text);
            setText('');
        }
    }

    return (
        <>
            <h1 className={styles.title}><span className={`${styles['title-flicker']}`}>Список дел</span></h1>
            <div className={styles.header}>
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={`${styles['input-controls']}`}>
                        <input
                            className={styles.input}
                            placeholder='Введите новую задачу'
                            type='text'
                            value={text}
                            onChange={(e) => setText(e.target.value)} />
                        <button className={styles.button} type='submit'>+</button>
                    </div>

                    <div className={`${styles['sort-filter']}`}>
                        <select className={styles.select} onChange={(e) => { onChangeSortType(e.target.value) }}>
                            <option value="newFirst">🆕 Сначала новые</option>
                            <option className={styles.selectSort} value="oldFirst">🏛️ Сначала старые</option>
                            <option className={styles.selectSort} value="alphabet">🔤 По алфавиту (А-Я)</option>
                            <option className={styles.selectSort} value="completedFirst">✅ Сначала выполненные</option>
                        </select>

                        <select className={styles.select} onChange={(e) => { onChangeFilterType(e.target.value) }}>
                            <option value="noneFilter">Без фильтра</option>
                            <option value="completedFilter">✅ Выполненные</option>
                            <option value="uncompletedFilter">❌ Невыполненные</option>
                        </select>
                    </div>

                    <div className={`${styles['delete-controls']}`}>
                        <button className={styles.clearButton} type='button' onClick={onClear}>Очистить</button>
                        <button className={styles.clearButton} type='button' onClick={onDeleteSelected}>Удалить выбранное</button>
                    </div>
                </form>
            </div>
        </>
    )
}
