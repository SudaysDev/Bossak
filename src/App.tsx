import './App.css'
import React, { useEffect, useState, lazy, Suspense, createContext } from 'react'
import { Route, Routes,  BrowserRouter } from 'react-router-dom'
import Layout from './Layout/Layout'
const Home = lazy(() => import('./Pages/Home'))
const Info = lazy(() => import('./Pages/Info'))
const Table  = lazy(() => import('./Pages/Table'))
export const UserContext = React.createContext<User | null>(null);
interface User{
  id : number,
  name : string
  age : number

}
function App() {
  const user : User = {
      id : 1,
      name : "Dzdak",
      age : 29,

    }
  
  return (
    
    <>
  <UserContext.Provider value={user}>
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
  </UserContext.Provider>
    </>
  )
}

export default App
