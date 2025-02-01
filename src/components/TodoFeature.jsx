import { useTodoDispatcher, useTodos } from '../context/TodoContext';
import AddTodo from './AddTodo';
import TodoList from './TodoList';

function TodoFeature() {
  const dispatch = useTodoDispatcher();
  const state = useTodos();

  function handleChange(e) {
    dispatch({
      type: 'SET_THEME',
      theme: e.target.value,
    });
  }

  return (
    <div className="d-flex flex-row justify-content-center align-items-center p-20">
      <div className="card container p-20">
        <h1 className="d-flex mb-20 justify-content-center align-items-center">
          <span className="justify-content-center">Todo list</span>
        </h1>
        <div className="d-flex justify-content-center align-items-center">
            <select value={state.theme} onChange={handleChange}>       
                <option value="primary">Rouge</option>
                <option value="secondary">Bleu</option>
            </select>
          </div>
        <AddTodo />
        <TodoList />
      </div>
    </div>
  );
}

export default TodoFeature;