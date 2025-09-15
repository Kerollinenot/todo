import React, { useEffect, useState } from 'react'
import styles from './ModalWindow.module.css'
import { FaRegTrashAlt } from "react-icons/fa";

export default function ModalWindow({ todo, closeModal }) {
    const [text, setText] = useState(todo.text)
    const [id, setId] = useState(todo.id)
    const [date, setDate] = useState(todo.date)

    const formatDate = (timestamp) => {
        return new Date(timestamp).toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };


    const handleModalClick = (e) => {
        e.stopPropagation();
    };

    const handleClose = (action) => closeModal(action, id, text);

    const handleKeydown = (e) => {
        if (e.key === "Escape") handleClose('cancel');
        if (e.key === 'Enter' && e.ctrlKey) handleClose('save');
    }

    useEffect(() => {
        document.addEventListener('keydown', handleKeydown)
    })

    useEffect(() => {
        setText(todo.text)
        setId(todo.id)
        setDate(todo.date)

    }, [todo])

    return (
        <div id={'modal-overlay'}
            className={`
            ${styles['modal-overlay']} 
            ${styles['modal-open-animation']} 
            invisible
            `}
            onClick={(e) => {
                e.preventDefault()
                handleClose("cancel")
            }}>

            <div onClick={handleModalClick} className={`${styles['modal-window']}`}>
                <button className={styles.deleteBtn} onClick={() => handleClose('delete')}><FaRegTrashAlt /></button>
                <div className={styles.info}>
                    <span> ID: {id}</span>
                    <span> Дата создания: {formatDate(date)}</span>
                </div>

                <input
                    value={text}
                    type='text'
                    className={styles.textarea}
                    onChange={(e) => setText(e.target.value)}
                />
                <button className={styles.saveBtn} onClick={() => handleClose('save')}>Сохранить</button>
                <button className={styles.cancelBtn} onClick={() => handleClose('cancel')}>Отмена</button>
            </div>
        </div>
    )
}
