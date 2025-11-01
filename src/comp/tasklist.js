import React from 'react';
import TaskItem from './TaskItem';

const tasklist = ({ tasks, onDelete, onToggleComplete, onEdit, isTaskOverdue }) => {
    if (tasks.length === 0) {
        return <p>Задачи не найдены</p>;
    }

    return (
        <div className="task-list">
            {tasks.map(task => (
                <taskitem
                    key={task.id}
                    task={task}
                    onDelete={onDelete}
                    onToggleComplete={onToggleComplete}
                    onEdit={onEdit}
                    isTaskOverdue={isTaskOverdue}
                />
            ))}
        </div>
    );
};

export default tasklist;