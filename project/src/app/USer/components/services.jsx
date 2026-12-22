"use client"
import Link from 'next/link.js';
import { useShowservices } from '../../../hooks/project.js';

function Services(){
    // show services
  const { data } = useShowservices();
  const services = data?.data || [];

    return(
        <>
        <div className="services p-4">
                               <div className="continer p-4 rounded  bg-white rounded-xl p-4  border border-gray-900 shadow hover:shadow-lg transition bg-white-400  w-100 px-4 mb-8 ">
<h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
  Our Services
</h3>
<p className="text-gray-500 text-sm md:text-base">
  Everything you need for easy grocery shopping, from fast delivery to
  friendly support.
</p>
</div>
            <div className="content">
          <div className="grid grid md:grid-cols-2 gap-5">
  {services.slice(0,5).map((e) => (
    <div
      key={e.id}
      className="box bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-6 text-center"
    >
        <div className="w-14 h-14 mx-auto rounded-full bg-[#16A34A]/10 flex items-center justify-center">
        <i className={`${e.icon} text-[#16A34A] text-xl leading-none`}></i>
      </div>

      <h3 className="text-base font-bold text-gray-800 mt-4 mb-2">
        {e.name}
      </h3>

      <p className="text-gray-500 text-sm leading-7">
        {e.description}
      </p>
    </div>
  ))}
</div>
          <div className="more   p-5 m-2 text-center">
            <Link href="/USer/servicespage" >
                        <button className="bg-green-600 p-3  text-white rounded hover:bg-green-500 transition-transform duration-300 cursor-pointer">More Services</button>

            </Link>
          </div>
            </div>
        </div>
        </>
    )
}
export default Services