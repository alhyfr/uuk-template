import React from 'react'
import router from './router/router'
import { RouterProvider } from 'react-router-dom'
import Home from './pages/Home'

function App() {
  return (
    <RouterProvider router={router}>
      <Home />
    </RouterProvider>
  )
}

export default App