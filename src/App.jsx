import { Navbar } from "./components/Navbar";
import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
// const {v4: uuidv4} = require('uuid');





function App() {

  const [todo, setTodo] = useState("")
  // YEH INPUT TEXT KE LIYE
  const [todos, setTodos] = useState([])
  // THIS HOLD ALL TODOS IN ARRAY 
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
        let todos = JSON.parse(localStorage.getItem("todos"))
    setTodos(todos)

    }
  
  }, [])


  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))

  }
  const toggleFinished = (e) => {
    setshowFinished(!showFinished)

  }
    
  
  


  const handleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });

    setTodos(newTodos)
    saveToLS()

  }

  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()

  }

  const handleDelete = (e, id) => {


    let newTodos = todos.filter(item => {
      return item.id !== id
    });

    setTodos(newTodos)
    saveToLS()
  }

  const handleChange = (e) => {
    setTodo(e.target.value)

  }

  const handleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id == id;
    })
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS
  }


  return (
    <>
      <Navbar />
      <div className="container mx-auto my-3 rounded-xl p-5 bg-violet-400 min-h-[88vh] w-3/2">
      <h1 className="font-bold text-center text-3xl">iTASK - Manage your todos at one place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Add a Todo</h2>
          <input onChange={handleChange} value={todo} type="text" className="w-full rounded-lg px-5 py-1" />
          <button onClick={handleAdd} className="bg-violet-200 hover:bg-violet-100 p-2 py-1 text-sm font-bold rounded-lg ">
            Save
          </button>
        </div>
        <input onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished TODOs
        <h2 className="text-2xl font-bold my-3 ">Your TODOs</h2>


        <div className="todos">
          {todos.length === 0 && <div className="my-5  ">No TODOs to display</div>}

          {todos.map(item => {
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex w-1/2 justify-between my-3">
              <div className="flex gap-5">
                <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.isCompleted} />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>

              <div className="buttons flex h-full">
                <button onClick={(e) => handleEdit(e, item.id)} className="bg-violet-200 hover:bg-violet-300 p-2 py-1 text-sm font-bold rounded-lg mx-1">Edit</button>
                <button onClick={(e) => { handleDelete(e, item.id) }} className="bg-violet-200 hover:bg-violet-300 p-2 py-1 text-sm font-bold rounded-lg mx-1">Delete</button>
              </div>
            </div>
          })}
        </div>
      </div></>

  );
}

export default App;