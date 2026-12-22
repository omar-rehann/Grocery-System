"use client"
import Navbarr from "../../components/navbar"
import Footer from "../../components/footer"
import { useRouter } from "next/navigation";
import { useShowproduct, useShowcategorey } from '../../../../hooks/project.js';

function Categoreybyid({name}) {
  const router = useRouter();
  const { data } = useShowcategorey();
  const categoreys = data?.data || [];
  // all product
  const { data: productData } = useShowproduct();
  const products = productData?.data || [];
  // start filter data
  const filterproduct = products.filter((e) => {
    return e.category?.name == name;
  });
  return (
    <>
      <Navbarr />

      

      {/* start show data by categorey */}
      <div className="categoreybyid">
        <div className="continer flex justify-between items-center md:flex-nowrap flex-wrap p-4 rounded bg-white rounded-xl border border-gray-900 shadow hover:shadow-lg transition w-100 px-4 mb-8">
          <div className="info">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Category: {name}
            </h3>
            <p className="text-gray-500 text-sm md:text-base">
              Browse our full collection of {name} and find the perfect item for you.
            </p>
          </div>

          <div className="filter w-100">
            <select
              aria-label="Default select example"
              className="w-100 bg-gray-200 p-3 rounded"
              value={name}
              onChange={(ev) => {
                if (ev.target.value) {
                  router.push(`/USer/categoreyid/${encodeURIComponent(ev.target.value)}`);
                }
              }}
            >
              <option value="">All categories</option>

              {categoreys.map((e) => (
                <option key={e.id} value={e.name}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="products p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
         {filterproduct.length > 0 ? (
  filterproduct.map((e) => (
    <div
      key={e.id}
      className="card group relative flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition duration-300 overflow-hidden p-4"
    >
      <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">
        $ {e.sale}
      </span>

      <div className="image rounded-xl overflow-hidden flex items-center justify-center">
        <img
          src={e.img}
          alt={e.name}
          className="w-full h-40 object-contain group-hover:scale-110 transition duration-300"
        />
      </div>

      <div className="text mt-4">
        <span className="text-xs text-green-600 font-medium">{e.category?.name}</span>
        <h4 className="text-lg font-bold text-gray-800 mt-1">{e.name}</h4>
        <div className="flex items-baseline gap-2 mt-2">
          <h5 className="text-xl font-bold text-green-600">${e.price}</h5>
          <span className="text-sm text-gray-400 line-through">
            ${(e.price * 2) - 20}
          </span>
        </div>
      </div>

      <div className="count flex items-center justify-center gap-5 mt-4">
        <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">+</button>
        <h6 className="font-semibold text-gray-800 text-base">1</h6>
        <button className="w-8 h-8 rounded-lg bg-green-100 text-green-700 font-bold hover:bg-green-600 hover:text-white transition">-</button>
      </div>

      <div className="but mt-auto pt-4">
        <button className="w-full bg-[#16A34A] text-white py-2 rounded-xl font-semibold hover:bg-[#15803D] transition duration-300 rounded">
          <i className="fa-solid fa-cart-shopping me-2"></i>Add to Cart
        </button>
      </div>
    </div>
  ))
) : (
  <p className="col-span-full text-center text-gray-500 py-10">
    No products found in this category.
  </p>
)}
        </div>
      </div>

      <Footer />
    </>
  )
}
export default Categoreybyid