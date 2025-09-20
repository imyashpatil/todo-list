
import './App.css';
import Header from './MyComponents/Header';
import { Footer } from './MyComponents/Footer'
// import {TodoItem} from './MyComponents/TodoItem'
import { AddTodo } from './MyComponents/AddTodo';
import { Todos } from './MyComponents/Todos'
import { useState } from 'react';
function App() {

  const onDelete = (todo) => {
    console.log("Deleting", todo);
    // deleting this way in react does not work
    // let index=todos.indexOf(todo);
    // todos.splice(index,1);
    setTodos(todos.filter((e) => {
      return e !== todo;
    }))
  };

  const addTodo=(title,desc)=>{
    console.log("Adding todo:", title, desc);
    let sno=todos[todos.length-1].sno+1;
    const myTodo={
      sno:sno,
      title:title,
      desc:desc
    }
    setTodos([...todos,myTodo]);
    console.log(myTodo);
  }

  const [todos, setTodos] = useState([
    {
      sno: 1,
      title1: "Course1",
      desc: "Django Course Completion"
    },
    {
      sno: 2,
      title1: "Course2",
      desc: "React Course Completion"
    },
    {
      sno: 3,
      title1: "Course3",
      desc: "DataBase SQL Course Completion"
    },
  ]);

  return (
    <>
      <Header title="My Todos List" searchBar={false} />
      <AddTodo addTodo={addTodo} />
      <Todos todos={todos} onDelete={onDelete} />

      <Footer />
    </>
  );
}

export default App;
