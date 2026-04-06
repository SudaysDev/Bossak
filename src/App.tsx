import './App.css'
import React, { useEffect, useState, lazy, Suspense } from 'react'
import { Route, Routes,  BrowserRouter } from 'react-router-dom'
import Layout from './Layout/Layout'
const Home = lazy(() => import('./Pages/Home'))
const Info = lazy(() => import('./Pages/Info'))
const Table  = lazy(() => import('./Pages/Table'))
function App() {
  
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>

          <Route
            index
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <Home />
              </Suspense>
            }
          />

          <Route
            path="info"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <Info />
              </Suspense>
            }
          />

          <Route
            path="table"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <Table />
              </Suspense>
            }
          />

        </Route>
      </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
