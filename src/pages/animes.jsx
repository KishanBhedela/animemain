import React, { useEffect, useState } from 'react';
import Footers from '../common/footers';
import Heders from '../common/heders';
import { Link } from 'react-router-dom';


function Animes() {

    let[topanime,settopanime]=useState([]);
     let[anime,setanime]=useState([]);

    async function topanimes() {

        fetch("https://api.jikan.moe/v4/top/anime") .then((response) => response.json()).then((data) =>{
            console.log(data)
            settopanime(data["data"])

        })
        
    }
    async function animes() {

        fetch("https://api.jikan.moe/v4/anime") .then((response) => response.json()).then((data) =>{
            console.log(data)
            setanime(data["data"])

        })
        
    }

    useEffect(()=>{
        topanimes();
        animes();
    },[])

  return (
   <div>
 
  {/* Back To Top Start */}
  <a href="#main-wrapper" id="backto-top" className="back-to-top"><i className="fas fa-angle-up" /></a>
  {/* Main Wrapper Start */}
  <div id="main-wrapper" className="main-wrapper overflow-hidden">
    {/* Header Area Start */}
    
   <Heders/>
    {/* Header Area end */}
    <div className="page-content">
      {/* Anime Listing Area Start */}
      <section className="trending p-40">
        <div className="container-fluid">
          <div className="row">
            <div className="col-xxl-3">
              <div className="row">
               
                <div className="col-xxl-12 col-xl-8">
                  <div className="top-anime mb-12">
                    <h2 className="h-30 bold color-white mb-12">Top Rated Anime</h2>
                    <p className="sec sm mb-24">
                      Based on your filter
                    </p>
                    <div className="row">
                    {topanime.map((anime,index)=>{
                        return(
                              <div className="col-xxl-12 col-md-6">
                        <a href="movie-detail.html" className="anime-card mb-12">
                          <img src={anime.images.webp.large_image_url} alt={anime.title} width="100px"/>
                          <div className="text-block">
                            <div className="sm-title">
                              <h6 className="color-white">{anime.title_english || anime.title}</h6>
                              <p className="color-medium-gray sm sec">{index+1}</p>
                            </div>
                            <ul className="tag unstyled">
                              <li>{anime.genres?.[0]?.name || "Action"}</li>
                              <li>{anime.year || "2026"}</li>
                              <li>EP-{anime.episodes}</li>
                              <li className="icon"><i className="fas fa-star" /></li>
                              <li>{anime.score}</li>
                            </ul>
                          </div>
                        </a>
                      </div>
                        )

                    })
                    }
                     
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-9">
              <p className="sm-title mb-40">154 items</p>
              <div className="row">
                {anime.map((anime,index)=>{
                    return(
                        <div className="col-md-4 col-sm-6 mb-40">
                  <div className="card st-2 m-0">
                    <div className="img-block mb-20">
                      <img src={anime.images.webp.large_image_url} alt={anime.title} />
                      <Link to={`animesdetail/${anime.mal_id}`} className="cus-btn light">
                        Stream Now {index+1}
                        <i className="far fa-play" />
                      </Link>
                    </div>
                    <div className="content">
                      <h4 className="h-24 color-white bold">{anime.title_english || anime.title}</h4>
                      <ul className="tag unstyled">
                        <li>{anime.genres?.[0]?.name || "Action"}</li>
                        <li>{anime.year || "2026"}</li>
                        <li>EP-{anime.episodes}</li>
                        <li className="icon"><i className="fas fa-star" /></li>
                        <li>{anime.score}</li>
                      </ul>
                    </div>
                  </div>     
                </div>
                    )
                })}
              </div>
              
            </div>
          </div>
        </div>
      </section>
      {/* Anime Listing Area end */}
    </div>
    {/* Main Content End */}
    {/* Footer Area Start  */}
   <Footers />
  </div>
</div>

  )
}

export default Animes