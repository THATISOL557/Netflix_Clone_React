import React from 'react'
import { useParams } from 'react-router-dom'
import movies from '../movies'
import ReactPlayer from "react-player";
import { useState } from 'react';
import MovieCard from '../components/MovieCard';
import { Link } from 'react-router-dom';


let UnmuteIcon = () => 
  ( <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" className="bi bi-volume-up" viewBox="0 0 16 16">
  <path d="M11.536 14.01A8.47 8.47 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.48 7.48 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303z"/>
  <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.48 5.48 0 0 1 11.025 8a5.48 5.48 0 0 1-1.61 3.89z"/>
  <path d="M10.025 8a4.5 4.5 0 0 1-1.318 3.182L8 10.475A3.5 3.5 0 0 0 9.025 8c0-.966-.392-1.841-1.025-2.475l.707-.707A4.5 4.5 0 0 1 10.025 8M7 4a.5.5 0 0 0-.812-.39L3.825 5.5H1.5A.5.5 0 0 0 1 6v4a.5.5 0 0 0 .5.5h2.325l2.363 1.89A.5.5 0 0 0 7 12zM4.312 6.39 6 5.04v5.92L4.312 9.61A.5.5 0 0 0 4 9.5H2v-3h2a.5.5 0 0 0 .312-.11"/>
</svg>)


let MuteIcon = () => 
  (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="white" className="bi bi-volume-mute" viewBox="0 0 16 16">
  <path d="M6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06M6 5.04 4.312 6.39A.5.5 0 0 1 4 6.5H2v3h2a.5.5 0 0 1 .312.11L6 10.96zm7.854.606a.5.5 0 0 1 0 .708L12.207 8l1.647 1.646a.5.5 0 0 1-.708.708L11.5 8.707l-1.646 1.647a.5.5 0 0 1-.708-.708L10.793 8 9.146 6.354a.5.5 0 1 1 .708-.708L11.5 7.293l1.646-1.647a.5.5 0 0 1 .708 0"/>
</svg>)



function Details() {
  let {slug} = useParams();
  let movie = movies.find((movie) => movie.slug == slug);
  let [volume, setVolume] = useState(true);

function volumeHandler(){
  setVolume((prev) => !prev);
}

let suggestions = movies.filter(data => data.imdb_rating >= movie.imdb_rating && data.genre == movie.genre);
console.log(suggestions);
  return (
    <>
      <div className='w-full relative h-[80vh] overflow-hidden'>
        <ReactPlayer className='scale-[1.50]' controls width='100vw' muted={volume} loop={true} playing={true} height='80vh' src={movie.youtube_trailer} />
        <div className='absolute left-24 top-56'>
             <div className='bg-orange-700 inline-block px-4 py-1 text-sm rounded-sm'>IMDB rating: {movie.imdb_rating}</div>
            <h1 className='text-white font-black text-5xl w-100 mt-2'>{movie.title}</h1>
            <p className='text-white text-sm w-100 mt-2'>{movie.description}</p>
            <button className='px-5 py-2 bg-white mt-3 rounded-md text-black'>Add to watchlist</button>
        </div>

           <Link to= '/' className='px-4 py-2 absolute top-5 right-10 border border-nuetral-200 rounded-md items-center justify-center'>Go back</Link>

        <button onClick={volumeHandler} className='absolute bottom-45 right-20 border border-white rounded-full h-10 w-10 flex items-center justify-center'>{volume ? <UnmuteIcon /> : <MuteIcon />}</button>
      </div>

    <div className='mt-24 w-[80vw] mx-auto'>
        <h1 className='text-3xl font-bold text-white'>More like these</h1>
        <div className="flex flex-wrap gap-4 mt-10 grow">
          {
            suggestions.map((movie) => <MovieCard img ={movie.img} slug={movie.slug}  />)
          }
        </div>
    </div>
    </>
  )
}

export default Details