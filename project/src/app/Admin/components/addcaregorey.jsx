
"use client"
import { useAddcategorey } from "@/hooks/project";
import { useState } from "react"
import Swal from "sweetalert2";
function Addcategorey(){
  const { mutate } = useAddcategorey();
  const [name,setname]=useState('');
  const [img,setimg]=useState('');
  const formData = new FormData();
    formData.append("name",name)
  formData.append("image",img)
       const handleSubmit = (e) => {
      e.preventDefault();
      mutate(formData, {
        onSuccess: (data) => {
           Swal.fire({
                  icon: "success",
              title: "Categorey Added Successfully!",
  text: "The service has been added successfully.",
                  confirmButtonColor: "#0F6E56",
                })
                setname('');
                setimg('');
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

    return(
        <>
           <div className=" bg-gray-100 flex items-center justify-center p-6">
  <div className="w-full  bg-white rounded-2xl shadow-md p-8">
    <h2 className="text-2xl font-bold text-gray-800 ">Add New Categorey</h2>

    <form className="space-y-5" onSubmit={handleSubmit}>

     {/* Categorey Image */}
<div>
  <label className="block text-sm font-semibold text-gray-700 mb-1">
    Categorey Img
  </label>
  <input
  onChange={(e) => setimg(e.target.files[0])}
    type="file"
    name="image"
    accept="image/*"
    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent file:mr-3 file:px-3 file:py-1 file:rounded-md file:border-0 file:bg-green-600 file:text-white file:text-sm hover:file:bg-green-700"
  />
</div>

      {/* Categorey Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Service Name
        </label>
        <input
        onChange={(e)=>setname(e.target.value)}
          type="text"
          name="name"
          value={name}
          placeholder="e.g. Fast Delivery"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

     
      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors"
      >
        Add Categorey
      </button>

    </form>
  </div>
</div>
        </>
    )
}
export default Addcategorey