import { createRoot } from 'react-dom/client'
import Button from './Button'
import Counter from './Counter'
import StudentList from './StudentList'
import ToDoList from './ToDoList'


createRoot(document.getElementById('root')).render(
  <>
    {/* <Button onClick={() => alert("Hello world!")}>Login</Button>

    <Counter></Counter> */}

      {/* <StudentList></StudentList> */}

      <ToDoList></ToDoList>
  </>
)
