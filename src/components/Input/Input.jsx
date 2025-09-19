import React, { useState } from 'react';
import './Input.css';

const Input = ({ onSubmit }) => {
  const [inputTask, setInputTask] = useState('');

  const handleSubmit = () => {
    if (!inputTask) return;

    onSubmit(inputTask);

    setInputTask('');
  };

  return (
    <div className='container'>
      <input
        className='input'
        type='text'
        value={inputTask}
        onChange={(e) => setInputTask(e.target.value)}
      />
      <button onClick={handleSubmit} className='button'>
        Add
      </button>
    </div>
  );
};

export default Input;
