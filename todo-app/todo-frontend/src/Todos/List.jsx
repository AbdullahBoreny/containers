import React from 'react';
import { Todo } from './Todo';

const TodoList = ({ todos, deleteTodo, completeTodo }) => {
  const onClickDelete = (todo) => () => {
    deleteTodo(todo);
  };

  const onClickComplete = (todo) => () => {
    console.log(todo)
    completeTodo(todo);
  };

  return (
    <>
      {todos.map(todo => {
        const doneInfo = (
          <Todo onClickDelete={onClickDelete} todo={todo} />
        );

        const notDoneInfo = (
          <>
            <Todo onClickComplete={onClickComplete} todo={todo} onClickDelete={onClickDelete} />
          </>
        );

        return (
          <div key={todo.id} style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '70%', margin: 'auto' }}>
            <span>
              {todo.text}
            </span>
            {todo.done ? doneInfo : notDoneInfo}
          </div>
        );
      }).reduce((acc, cur) => [...acc, <hr />, cur], [])}
    </>
  );
};

export default TodoList;
