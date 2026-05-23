import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'



function Heders() {

  let [query,setquery] = useState("");

  let navigate = useNavigate();

  function handelserch() {
    navigate(`/searchresults?q=${query}`)
    
  }
  return (
   <div>
  <header className="large-screens">
    <div className="container-fluid">
      <nav className="navbar navbar-expand-lg p-0">
        <div className="collapse navbar-collapse" id="mynavbar">
          <Link to="/" className="navbar-brand m-0 p-0"><img alt src="assets/media/logo.png" /></Link>
          <ul className="navbar-nav m-0">
            <li className="menu-item"><Link to="/" >Home</Link></li>
            <li className="menu-item"><Link to="/anime" >Animes</Link></li>
            <li className="menu-item"><Link to="/manga" >Manga</Link></li>
         
          </ul>
          <div className="right-nav">
            <div className="search-block">
              <form onSubmit={handelserch} className="input-group search-bar">
                <button className="search" type="submit"><i className="far fa-search search-icon" /></button>
                <input type="text" placeholder="Search..." name='q' onChange={(e)=>{
                  setquery(e.target.value)
                }} required/>
              </form>
            </div>
            
          </div> 
        </div>
      </nav>
    </div>
  </header>
</div>

  )
}

export default Heders