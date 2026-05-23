

import React, { useEffect, useState } from 'react'
import Heders from '../common/heders'
import Footers from '../common/footers'
import { useLocation } from 'react-router-dom'


function Animedetail() {
    let id =useLocation().pathname.split("/")[2];
    

    let[animedetails,setanimedetails] = useState({})
    let[animegenres,setanimegenres]= useState([])

    async function fetchanimes() {
        fetch(`https://api.jikan.moe/v4/anime/${id}`).then((response) => response.json()).then((data) =>{
            console.log(data)
            setanimedetails(data["data"])
            setanimegenres(data["data"]["genres"])
        })
        
    }
useEffect(()=>{
    fetchanimes();
},[])

  return (
   <div>
 
  
  
  {/* Back To Top Start */}
  
  {/* Main Wrapper Start */}
  <div id="main-wrapper" className="main-wrapper overflow-hidden">
    {/* Header Area Start */}
    <Heders/>
    
    
    {/* Header Area end */}
    {/* Hero Banner start */}
    <div className="inner-banner p-40">
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="videoplayer">
              <div id="video" data-img={animedetails?.images?.webp?.large_image_url}width="50%" style={{display:"block" , margin:"0 auto"}}>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Main Content Start */}
    <div className="page-content">
      {/* Movie Detail Area Start */}
      <section className="movie-detail p-40">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xxl-8 col-xl-8 col-lg-9 mb-lg-0 mb-24">
              <div className="name-rating mb-24">
                <h2 className="h-30 bold color-white ">{animedetails.title_english || animedetails.title}</h2>
                <div className="rating">
                  <span className="h-24 color-white">
                    {animedetails.rating}
                    <svg xmlns="http://www.w3.org/2000/svg" width={32} height={32} viewBox="0 0 32 32" fill="none">
                      <path d="M16.0001 23.027L21.5334 26.3737C22.5468 26.987 23.7868 26.0803 23.5201 24.9337L22.0534 18.6403L26.9468 14.4003C27.8401 13.627 27.3601 12.1603 26.1868 12.067L19.7468 11.5203L17.2268 5.57367C16.7734 4.49367 15.2268 4.49367 14.7734 5.57367L12.2534 11.507L5.81343 12.0537C4.6401 12.147 4.1601 13.6137 5.05343 14.387L9.94676 18.627L8.4801 24.9203C8.21343 26.067 9.45343 26.9737 10.4668 26.3603L16.0001 23.027Z" fill="#EEAA0F" />
                    </svg>
                  </span>
                  <span className="h-24 color-white">({animedetails.score})</span>
                </div>
              </div>
              <ul className="tag unstyled mb-24">
                <li>{animedetails.popularity}</li>
                <li></li>
                <li></li>
                <li>Anime</li>
                <li>1hr 45m</li>
              </ul>
              <h5 className="h-24 color-white mb-16 bold">About the Story</h5>
              <p className="sec color-white mb-24">{animedetails.synopsis}
              </p>
              <p className="sec color-white mb-16"><span className="color-medium-gray">Staring:</span> {animedetails.source} </p>
             
              <p className="sec color-white mb-30"><span className="color-medium-gray">Subtitles:</span> Japanese, English</p>
              <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary">
                <i className="far fa-play" />
                Play
              </a>
            </div>
            <div className="col-xxl-3 col-xl-4 col-lg-3">
              <div className="about">
                <h3 className="h-30 bold color-white mb-24">About</h3>
                <p className="sec color-white mb-8"><span className="color-medium-gray">Type:</span>{animedetails.themes[0].name}</p>
               

                <p className="sec color-white mb-8"><span className="color-medium-gray">Status:</span> {animedetails.status?.[0]?.name || "Action"}</p>
                <p className="sec color-white mb-8"><span className="color-medium-gray">Country:</span> japan</p>
                <p className="sec color-white mb-8"><span className="color-medium-gray">Premiered:</span> Winter 2022</p>
                <p className="sec color-white mb-24"><span className="color-medium-gray">Duration:</span> {animedetails.duration}</p>
                <div className="categorie">
                  <p className="sec color-medium-gray">Genre:</p>
                  <ul className="categorie-list unstyled">
                    {
                        animegenres.map((value)=>{
                            return(
                                <>
                                <li><a   href="#">{value.name}</a></li>
                                </>
                            )
                        })
                    }
                    
                   
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="line" />
        </div>
      </section>
      
    </div>
    {/* Main Content End */}
    {/* Footer Area Start  */}
   <Footers />
    {/* Footer Area End  */}
    {/* modal-popup area start  */}
    
    {/* modal-popup area end  */}
  </div>
</div>

  )
}

export default Animedetail