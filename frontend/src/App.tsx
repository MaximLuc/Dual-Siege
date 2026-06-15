import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './shared/layout/AppLayout'
import { HomePage } from './pages/HomePage'
import { HowToPlayPage } from './pages/HowToPlayPage'
import { CatalogPage } from './pages/CatalogPage'
import { CollectionPage } from './pages/CollectionPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element ={<AppLayout/>}>
          <Route path = '/' element={<HomePage/>}/>
          <Route path = '/how-to-play' element={<HowToPlayPage/>}/>
          <Route path = '/catalog' element={<CatalogPage/>}/>
          <Route path = '/collection' element={<CollectionPage/>}/>
          <Route path = '/login' element={<LoginPage/>}/>
          <Route path = '/register' element={<RegisterPage/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
