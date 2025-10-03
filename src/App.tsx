import './App.css'
import Navbar from './components/Navbar'
import Inicio from './sections/Inicio'

function App() {

  return (
    <div className='flex flex-col items-center max-w-7xl mx-auto px-4'>
      <Navbar />
      <Inicio />
    </div>
  )
}

export default App
