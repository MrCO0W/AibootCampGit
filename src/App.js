import { useState } from 'react';
import './App.css';

function App() {
  const [todos, setTodos] = useState([{
    id: Date.now(),
    text: "abcd",
    complete: false
  }, {
    id: Date.now() + 1,
    text: "1234",
    complete: true
  }, {
    id: Date.now() + 2,
    text: "efgh",
    complete: false
  }]);
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (evt) => setInputValue(evt.target.value);
  const handleSubmit = (evt) => {
    evt.preventDefault();
    
    if(inputValue.trim() == "") return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      complete: false
    };
    // some info

    setTodos([...todos, newTodo]);
    setInputValue("");

  }

  const deleteItem = id => {
    const filtered = todos.filter(todo => todo.id != id);
    setTodos(filtered);
  }

  const toggleTodo = id => {
    const upadted = todos.map(todo => todo.id === id ? {...todo, complete: !todo.complete} : todo);
    setTodos(upadted);
  }

  return (
    <div className="App">
      <h1>Todo App</h1>
      <div className='inputArea'> 
      <input value={inputValue} onChange={handleInputChange} />
      <button onClick={handleSubmit}>Confirm</button>
      </div>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input type="checkbox" checked ={todo.complete} 
            onChange={() => toggleTodo(todo.id)}/>
            <span style={{textDecoration: todo.complete? "line-through" : 'none'}}>
            {todo.text}
            </span>
          <button onClick={()=>deleteItem(todo.id)}>Delete</button></li>
        ))}
      </ul>
    </div>
  );
}

export default App;
