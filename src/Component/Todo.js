import React, { useState } from 'react';
import Delete from '../assets/delete.svg';
import Plus from '../assets/plus.svg';
import Tick from '../assets/tick-green.svg';
import Revert from '../assets/revert.svg';
import '../App.css';

export default function Todo() {

  const [input, setInput] = useState("");
  const [todo, setTodo] = useState([]);
  const [completed, setCompleted] = useState([]);

  const addItem = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    setTodo([...todo, { id: Date.now(), text: input }]);
    setInput("");
  };

  const deleteItem = (id) => {
    setTodo(todo.filter((item) => item.id !== id));
  };

  const markCompleted = (item) => {
    setCompleted([...completed, item]);
    setTodo(todo.filter((t) => t.id !== item.id));
  };

  const revertToTodo = (item) => {
    setTodo([...todo, item]);
    setCompleted(completed.filter((c) => c.id !== item.id));
  };

  const deleteCompleted = (id) => {
    setCompleted(completed.filter((c) => c.id !== id));
  };

  return (
    <section className='wrapper'>

    
    <div className='section'>
      <h1>Todo List</h1>

      <h2>Things to be done</h2>
      <form onSubmit={addItem} className="add-form">
        <div>
            <img src={Plus} alt="Plus" />
        <input type="text"  placeholder="Type new task..." value={input}  onChange={(e) => setInput(e.target.value)}  />
        </div>
        <button type="submit">Add New</button>

        
      </form>

      {todo.map((item, index) => (
        <div className='container' key={item.id}>
          <div className='left'>

            <label className="custom-radio">
             <input type="radio" onChange={() => markCompleted(item)} />
            <span className="radio-mark"></span>
</label>
            <p>
              {index + 1}. {item.text}
              </p>
          </div>

          <div className='right'>
            <img src={Delete} alt='Delete' onClick={() => deleteItem(item.id)} />
          </div>
        </div>
      ))}

      <h2>Completed</h2>

      {completed.map((item, index) => (
        <div className='complete' key={item.id}>
          <div className='left'>
            <span className='round'>
              <img src={Tick} alt='tick green' />
            </span>
            <p>
              {index + 1}.{item.text}
             </p>
          </div>

          <div className='right'>
            <img src={Revert} alt="revert" onClick={() => revertToTodo(item)} />
            <img src={Delete} alt="Delete" onClick={() => deleteCompleted(item.id)} />
          </div>
        </div>
      ))}
    </div>
</section>

  );
}