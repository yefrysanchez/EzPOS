import { RouterProvider } from 'react-router-dom'
import './App.css'
import { router } from './router/AppRouter'

function App() {


  return (
    <main className='flex h-dvh min-h-0 w-full flex-col overflow-hidden bg-black font-inter text-lightGray lg:flex-row'>
      <RouterProvider router={router} />
    </main>
  )
}

export default App
