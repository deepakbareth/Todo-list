import {createStore} from "redux"

let initialState = {
  todos: []   // todos list rakhenge
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "addTodo":
      return {
        ...state,
        todos: [...state.todos, action.payload]  // naye todo ko push karo
      };

    case "removeTodo":
      return {
        ...state,
        todos: state.todos.filter((todo, index) => index !== action.payload) 
        // index ke basis pe remove
      };
      case "edit":
        return {...state,todos:state.todos.map((todo,idx)=>{
          if(idx === action.payload){
            return todo=action.editVal
          }
          return todo
        })}

    default:
      return state; // agar action match na ho
  }
}

 let store =createStore(reducer)
 export default store;
 //  store.dispatch({type:"addTodo",payload:"go to market"})
 //  store.dispatch({type:"addTodo",payload:"go to market"})
 //  store.dispatch({type:"addTodo",payload:"wash cloths"})
 //  store.dispatch({type:"removeTodo",payload:0})
//  console.log(store)
// console.log(store.getState())
// function increa(){
//     return {type:"increament"}
// }

// store.dispatch(increa())

// console.log(store.getState())
// store.dispatch({type:"increament"})
// console.log(store.getState())