import { useRef, useState } from 'react'
import './App.css'
import "./store.jsx"
import { useDispatch, useSelector } from 'react-redux'
import store from './store.jsx'
import './Child.jsx'

function App() {
  let [inputText, setinputText] = useState("")
  let inputRef=useRef();
  let todoOfState = useSelector((data) => data.todos)
  let dispatch=useDispatch()
  console.log(todoOfState)

  function addBtn(e){
 inputRef.current.focus(); 
    if (inputText){
        dispatch({ type: "addTodo", payload: inputText })
      setinputText("")
    }
  }
  function deleteBtn(index) {
    dispatch({ type: "removeTodo", payload: index })
  }

  function editfunc(idx){
    inputRef.current.focus()
    
    if(inputText){
      dispatch({type:"edit",payload:idx,editVal:inputText})
      setinputText("")
  }
  }

  return (
    <div className="container">
      <h3 className='todoheading'>Todo List</h3>
      <div className='inputbtn'>

     <input
  className="todoinput"
  ref={inputRef}
  type="text"
  placeholder="Todo..."
  value={inputText}
  onChange={(e) => setinputText(e.target.value)}
/>

      <button className='addbtn' onClick={() => addBtn()}>Add</button>
      </div>

 <ul className="listBox">
        {todoOfState.map((item, idx) => (
          <li key={idx} className="listItem">
            <span>{idx + 1}. {item}</span>
            <button onClick={() => deleteBtn(idx)}>
              Delete
            </button>
            <button onClick={()=>editfunc(idx)}>Edit</button>
          </li>
        ))}
      </ul>


    </div>
  )
}

export default App
