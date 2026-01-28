import './App.css'
import Home from './components/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Todo from './components/Todo.jsx'
import { Routes,Route } from 'react-router-dom'

function App() {

  return (
    <>
      <div>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/todo' element={<Todo/>}/>
        </Routes>
      </div>
    </>
  )
}

export default App
