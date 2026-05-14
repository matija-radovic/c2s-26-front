import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Main from '@pages/main'
import { Layout } from '@shared/components'

const TestRoute = import.meta.env.DEV
  ? lazy(() => import('./pages/test'))
  : null

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route index element={<Main />} />
      {TestRoute && (
        <Route path='/test' element={<Suspense fallback={<div>Loading...</div>}><TestRoute /></Suspense>} />
      )}
    </Route>
  )
)

const App = () => <RouterProvider router={router} />

export default App
