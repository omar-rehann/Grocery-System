"use client"
import {  useShowcategorey } from '../../../hooks/project.js';
import Link from 'next/link.js';
function BrowseCategorey(){
   // show categorey
    const { data } = useShowcategorey();
    const categoreys = data?.data || [];
    return(
        <>
        <div className="browse  p-3">
           <div className="continer p-4 rounded  bg-white rounded-xl p-4  border border-gray-900 shadow hover:shadow-lg transition bg-white-400  w-100 px-4 mb-8 ">
  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
    Browse Categories
  </h3>
  <p className="text-gray-500 text-sm md:text-base">
    Discover fresh products from every category
  </p>
</div>
           <div className="content">
  <div className="cards grid md:grid-cols-4 gap-5">
    {categoreys.map((e) => (
      <Link   key={e.id}   href={`/USer/categoreyid/${encodeURIComponent(e.name)}`}  className='!no-underline text-black'>
        <div
     
        className="cardone bg-white rounded-xl p-4 text-center shadow hover:shadow-lg transition hover:scale-110  transition-transform duration-300 cursor-pointer"
      >
        <div className="image rounded-lg p-3 overflow-hidden">
          <img
            src={e.img}
            alt={e.name}
            className="w-full h-32 object-cover rounded-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
          />
        </div>

        <div className="text mt-3">
          <h3 className="font-semibold text-gray-800">{e.name}</h3>
        </div>
      </div>
      </Link>
      
    ))}
  </div>
</div>
  

        </div>
        </>
    )
}
export default BrowseCategorey