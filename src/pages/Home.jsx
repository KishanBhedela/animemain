import React from 'react'
import Footers from '../common/footers'
import Heders from '../common/heders'
import { useState } from 'react'
import { useEffect } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";
import { Link } from 'react-router-dom'


function Home() {

  let [catgory,setcatgory]=useState([]);
let [maga,setmaga]=useState([]);
let[topanime,settopanime]=useState([]);
let[topmaga,settopmaga]=useState([]);


   useEffect(()=>{
  fetch("https://api.jikan.moe/v4/genres/anime")
    .then((response)=>response.json())
    .then((data)=>{
      console.log(data);
      setcatgory(data.data.slice(0,8));
    });
},[]);

useEffect(()=>{
  fetch("https://api.jikan.moe/v4/genres/manga")
    .then((response)=>response.json())
    .then((data)=>{
      console.log(data);
      setmaga(data.data.slice(8,16));
    });
},[]);

 useEffect(()=>{
  fetch("https://api.jikan.moe/v4/top/anime")
    .then((response)=>response.json())
    .then((data)=>{
      console.log(data);
      settopanime(data.data);
    });
},[]);
 useEffect(()=>{
  fetch("https://api.jikan.moe/v4/top/manga")
    .then((response)=>response.json())
    .then((data)=>{
      console.log(data);
      settopmaga(data.data);
    });
},[]);


  return (
  <div>
  <div id="preloader" className="loader">
    <div className="loader__container">
      <div className="loader__film">
        <img className="loader__film-img" src="assets/media/preloader/film.png" alt="image" />
        <img className="loader__film-img" src="assets/media/preloader/film.png" alt="image" />
      </div>
      <img className="loader__camera" src="assets/media/preloader/camera.png" alt="image" />
    </div>
  </div>
  {/* Back To Top Start */}
  <a href="#main-wrapper" id="backto-top" className="back-to-top"><i className="fas fa-angle-up" /></a>
  {/* Main Wrapper Start */}
  <div id="main-wrapper" className="main-wrapper overflow-hidden">
    {/* Header Area Start */}
   <Heders/>
    {/* Header Area end */}
    {/* Hero Banner start */}
    <div className="hero-banner-1 p-40">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xxl-8 mb-30 mb-xxl-0">
            <div className="anime-card ">
              <div className="content">
                <img src="assets/media/logo/logo-1.png" className="logo" alt />
                <h2 className="h-40 bold color-white mb-16">Demon Slayer: <br /> Kimetsu no Yaiba</h2>
                <ul className="tag unstyled mb-16">
                  <li>18+</li>
                  <li>HD</li>
                  <li>2029</li>
                  <li>Anime</li>
                  <li>1hr 45m</li>
                </ul>
                <p className="color-white mb-32"><b className="color-medium-gray">Starting:</b> Natsuki Hanae, Akari Kito, Hiro Shimono</p>
                <div className="btn-block">
                  <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary">
                    <i className="far fa-play" />
                    Play
                  </a>
                  <a href="anime-detail.html" className="cus-btn sec">
                    <i className="fal fa-info-circle" />
                    More info
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-4">
            <div className="row">
              <div className="col-xxl-12 col-xl-6 col-12">
                <div className="anime-sm-card mb-30">
                  <img src="assets/media/anime-card/img-1.png" className="br-12" alt />
                  <div className="content">
                    <h4 className="h-30 color-white mb-8">My Hero Academia</h4>
                    <ul className="tag unstyled mb-16">
                      <li>2019</li>
                      <li className="sec">18+</li>
                      <li>4 Seasons</li>
                      <li>Anime</li>
                    </ul>
                    <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                      <i className="far fa-play" />
                      Play
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-xxl-12 col-xl-6 col-12">
                <div className="anime-sm-card">
                  <img src="assets/media/anime-card/img-2.png" className="br-12" alt />
                  <div className="content">
                    <h4 className="h-30 color-white mb-8">Hell’s Paradise</h4>
                    <ul className="tag unstyled mb-16">
                      <li>2019</li>
                      <li className="sec">18+</li>
                      <li>4 Seasons</li>
                      <li>Anime</li>
                    </ul>
                    <p className=" sm color-medium-gray">Sentenced to death, ninja Gabimaru the Hollow finds himself apathetic. </p>
                    <a href="#" data-bs-toggle="modal" data-bs-target="#videoModal" className="cus-btn primary space">
                      <i className="far fa-play" />
                      Play
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Main Content Start */}
    <div className="page-content">
      {/* Categories Area Start */}
      <section className="categories p-40">
        <div className="container-fluid">
            <div className="heading mb-32">
            <h2 className="h-40 bold">anime Shows</h2>
            <a href="anime-listing.html" className="light-btn primary">View All <i className="far fa-chevron-right" /></a>
          </div>
          <div className="row">
            {catgory.map((value,index)=>{
                return(
                    <>
                    <div className="col-xxl-3 col-sm-6 mb-30">
              <a href="anime-listing.html" className="categorie-item">
                <img src={`assets/media/categories/Img-${index+1}.png`} alt />
                <div className="content">
                  <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                  <span className="h-20 color-medium-gray">{value.count}+ anime</span>
                </div>
              </a>
            </div>
                    </>
                )
            })}
         
          </div>
        </div>
      </section>

      <section className="categories p-40">
        <div className="container-fluid">
            <div className="heading mb-32">
            <h2 className="h-40 bold">maga Shows</h2>
            <a href="anime-listing.html" className="light-btn primary">View All <i className="far fa-chevron-right" /></a>
          </div>
          <div className="row">
            {maga.map((value,index)=>{
                return(
                    <>
                    <div className="col-xxl-3 col-sm-6 mb-30">
              <a href="anime-listing.html" className="categorie-item">
                <img src={`assets/media/categories/Img-${index+1}.png`}alt />
                <div className="content">
                  <h2 className="h-36 mb-1 color-white">{value.name}</h2>
                  <span className="h-20 color-medium-gray">{value.count}+ anime</span>
                </div>
              </a>
            </div>
                    </>
                )
            })}
         
          </div>
        </div>
      </section>
      {/* Categories Area End */}
      {/* trending Area Start */}
      
      {/* treading Area End */}
      {/* Continue Area Start */}
     
      {/* Continue Area End */}
      {/* Recently Area Start */}
     <section className="trending p-40" id="topanime">
          <div className="container-fluid">
            <h2 className="h-40 mb-40 bold">Top Released Anime</h2>

            <Swiper
              modules={[Navigation , Pagination]}
              spaceBetween={20}
              slidesPerView={4}
              navigation
              pagination={{ clickable: true }}
              breakpoints={{
                320: { slidesPerView: 1 },
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >
              {topanime.length > 0 && topanime.map((anime)=>(
                <SwiperSlide key={anime.mal_id}>
                  <div className="card st-2">
                    <div className="img-block">
                      <img
                        src={anime.images.webp.large_image_url}
                        alt={anime.title}
                      />
                      <Link to={`animesdetail/${anime.mal_id}`} className="cus-btn light">
                        Stream Now
                      </Link>
                    </div>

                    <div className="content">
                      <h4 className="title">{anime.title_english || anime.title}</h4>

                      <ul className="tag unstyled">
                        <li>{anime.genres?.[0]?.name || "Action"}</li>
                        <li>{anime.year || "2026"}</li> 
                        <li>EP-{anime.episodes}</li>
                        <li>{anime.score}</li>
                      </ul>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

         <section className="trending p-40" id="topanime">
          <div className="container-fluid">
            <h2 className="h-40 mb-40 bold">Top Released manga</h2>

            <Swiper
              modules={[Navigation , Pagination]}
              spaceBetween={20}
              slidesPerView={4}
              navigation
              pagination={{ clickable: true }}
              breakpoints={{
                320: { slidesPerView: 1 },
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >
              {topmaga.length > 0 && topmaga.map((maga)=>(
                <SwiperSlide key={maga.mal_id}>
                  <div className="card st-2">
                    <div className="img-block">
                      <img
                        src={maga.images.webp.large_image_url}
                        alt={maga.title}
                      />
                      <Link to={`animesdetail/${maga.mal_id}`} className="cus-btn light">
                        Stream Now
                      </Link>
                    </div>

                    <div className="content">
                      <h4 className="title">{maga.title_english}</h4>

                      <ul className="tag unstyled">
                        <li>{maga.genres[0].name}</li>
                        <li>{maga.year || "2026"}</li> 
                        <li>items-{maga.items?.total || "N/A"}</li>
                        <li>{maga.score}</li>
                      </ul>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
   
   
    </div>
   
    <Footers />
    {/* Footer Area End  */}
    {/* modal-popup area start  */}
    {/* modal-popup area end  */}
  </div>
</div>

  )
}

export default Home