"use client"
import {   useShowcategorey } from '../../../hooks/project.js';
import { useAddproduct } from "@/hooks/project";
import { useState } from "react"
import Swal from "sweetalert2";
function Addproduct() {
     const { data } = useShowcategorey();
      const Categorey  = data?.data || [];
      const { mutate } = useAddproduct();
          const [name,setname]=useState('');
          const [img,setimg]=useState('');
        const [categoryId, setCategoryId] = useState("");
          const [price,setprice]=useState('');
          const [sale,setsale]=useState('');
          const formData = new FormData();
          formData.append("name",name)
          formData.append("image",img)
          formData.append("price",price)
          formData.append("sale",sale)
          formData.append("categoryId",categoryId)      
          console.log(categoryId)
               const handleSubmit = (e) => {
              e.preventDefault();
              mutate(formData, {
                onSuccess: (data) => {
                   Swal.fire({
                          icon: "success",
                      title: "Product Added Successfully!",
          text: "The service has been added successfully.",
                          confirmButtonColor: "#0F6E56",
                        })
                        setname('');
                        setimg('');
                        setprice('');
                        setCategoryId('');
                        setsale('')
                       
                },
                onError: (error) => {
                  Swal.fire({
                    icon: "error",
                    title: "Add Categorey failed Failed!",
                    text: error.response?.data?.message || error.message,
                    confirmButtonColor: "#0F6E56",
                  });
                },
              });
            };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 md:p-8">
      <div className="w-full  bg-white rounded-2xl shadow-lg p-6 md:p-8">

        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Add New Product
        </h2>

        <p className="text-gray-500 text-sm mb-6">
          Fill in the details below to add a new product.
        </p>

        <form className="space-y-5" onSubmit={handleSubmit}>

          {/* Product Image */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Product Image
            </label>

            <input
              type="file"
              onChange={(e)=>setimg(e.target.files[0])}
              accept="image/*"
              className="w-full border border-gray-300 rounded-lg p-3 text-sm cursor-pointer
              file:mr-4 file:px-4 file:py-2 file:rounded-lg file:border-0
              file:bg-green-600 file:text-white file:font-medium
              hover:file:bg-green-700"
            />
          </div>

          {/* Product Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Product Name
            </label>

            <input
              type="text"
              onChange={(e)=>setname(e.target.value)}
              value={name}
              placeholder="e.g. Burger"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none
              focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Price
            </label>

            <input
            onChange={(e)=>setprice(e.target.value)}
              type="number"
              value={price}
              min="0"
              step="0.01"
              placeholder="e.g. 50"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none
              focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
            />
          </div>
           {/* sale */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Sale
            </label>
            <input
            onChange={(e)=>setsale(e.target.value)}
              type="number"
              value={sale}
              min="0"
              step="0.01"
              placeholder="e.g. 50"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none
              focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
            />
          </div>

          {/* label */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Categorey
            </label>

      <select
  value={categoryId}
  onChange={(e) => setCategoryId(e.target.value)}
  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none
  focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
>
  <option value="">Select Categorey</option>

  {Categorey.map((cat) => (
    <option key={cat.id} value={cat.id}>
      {cat.name}
    </option>
  ))}
</select>

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 rounded hover:bg-green-700 active:scale-[0.99]
            text-white font-semibold py-3 rounded-lg transition-all duration-200 shadow-md"
          >
            Add Product
          </button>

        </form>
      </div>
    </div>
  );
}
export default Addproduct;