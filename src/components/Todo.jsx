import React from 'react';

function Todo({ text }) {
  return (
    <div className="todo-item">
      <p>{text}</p>
    </div>
  );
}

export default Todo;