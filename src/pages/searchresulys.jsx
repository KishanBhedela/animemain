import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Heders from '../common/heders'
import Footers from '../common/footers'


function Searchresulys() {

    const params = new URLSearchParams(useLocation().search);
let q = params.get("q");
    let [animes, setanimes] = useState([]);
    console.log("q..."+q);
    console.log("query..."+query)

   
    

    async function fetchanimes() {
        fetch(`https://api.jikan.moe/v4/anime?q=${query}`).then((response) => response.json()).then((data) => {
            console.log(data)
            setanimes(data["data"])
        })
    }
    useEffect(() => {
        
        fetchanimes();
    }, [])


return (

    <div>

        {/* Back To Top Start */}

        <div id="main-wrapper" className="main-wrapper overflow-hidden">
            {/* Header Area Start */}

            <Heders />
            {/* Header Area end */}
            <div className="page-content">
                {/* Anime Listing Area Start */}
                <section className="trending p-40">
                    <div className="container-fluid">
                        <div className="row">

                            <div className="col-xxl-12">
                                <p className="sm-title mb-40">154 items</p>
                                <div className="row">
                                    {
                                        animes.map((anime, index) => {
                                            return (
                                                <div className="col-md-4 col-sm-6 mb-40">
                                                    <div className="card st-2 m-0">
                                                        <div className="img-block mb-20">
                                                            <img src={anime.images.webp.large_image_url} alt={anime.title} />
                                                            <a href="movie-detail.html" className="cus-btn light">
                                                                Stream Now {index + 1}
                                                                <i className="far fa-play" />
                                                            </a>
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
                                        })
                                    }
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


)}


export default Searchresulys