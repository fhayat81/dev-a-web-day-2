import { useState } from 'react'
import Navbar from './components/Navbar'
import AddTask from './components/AddTask' 
import TaskLists from './components/TaskLists'
import About from './components/About'
import { Routes, Route } from 'react-router-dom'

// const tasks = [

//   {
//     id: 1,
//     todo: "Going to Mall",
//     done: false
//   },
//   {
//     id: 2,
//     todo: "Watching movies",
//     done: true
//   },
//   {
//     id: 3,
//     todo: "Studying",
//     done: false
//   }

// ]

function App() {

  const [tasks, setTasks] = useState([]);

  return (
    <div className='bg-gray-100 min-h-dvh'>
      <Navbar/>

      <Routes>

        <Route path="/" element={
          <div>
        <AddTask tasks={tasks} setTasks={setTasks}/>
        <TaskLists  tasks={tasks} setTasks={setTasks}/>
      </div>}/>

        <Route path="/about" element={<About/>}/>

      </Routes>
      
      

      
    </div>
  )
}

export default App
