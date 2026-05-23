import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Animes from './pages/animes';
import Manga from './pages/manga';
import Searchresulys from './pages/searchresulys';
import Animedetail from './pages/Animedetail';

function App() {
  return (

    <>


      <BrowserRouter>
        <Routes>  
          <Route path='/' element={<Home />} />
          <Route path="/anime" element={<Animes />} />
          <Route path="/manga" element={<Manga />} />
          <Route path="/searchresults" element={<Searchresulys />} />
          <Route path="/searchresults" element={<Searchresulys />} />
          <Route path="/animesdetail/:id" element={< Animedetail/>} />
          

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
