import React from 'react'
import {Link} from 'react-router-dom'

function MovieCard({img,slug}) {
  return (
    <>
        <Link to={`/details/${slug}`}>
        <div className=''>
            <img src={img} className='w-40 h-50 object-cover grow rounded-xl' alt="" />
        </div>
        </Link>
    </>
  )
}

export default MovieCard