import { useContext } from "react";
import { todoContext } from "./ContextProvider";

const AllTodos = () => {
  let { todos , editTodo,removeTodo} = useContext(todoContext);

  console.log(todos); //[{},{},{}.....]

  return <div>
    {todos.length === 0 ? <p>No Todos Available</p> : <div> 
      {
        todos.map((ele)=> (
          <section key={ele.id}>
           <h3>{ele.text}</h3>
           <button onClick={()=> editTodo(ele.id)}>Edit</button>
           <button onClick={()=> removeTodo(ele.id)}>Delete</button>
          </section>
         ) )
      }
      
       </div>}
  </div>;
};

export default AllTodos;