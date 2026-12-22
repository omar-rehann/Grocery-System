"use client"
import { useAddservices } from "@/hooks/project";
import { useState } from "react"
import Swal from "sweetalert2";

function Adminaddservices(){
  const { mutate } = useAddservices();
  const [name,setname]=useState('');
  const [description,setdescription]=useState('');
  const [icon,seticon]=useState('');
  const dataservices={
    name,
    description,icon
  }
      const handleSubmit = (e) => {
    e.preventDefault();
    mutate(dataservices, {
      onSuccess: (data) => {
         Swal.fire({
                icon: "success",
            title: "Service Added Successfully!",
text: "The service has been added successfully.",
                confirmButtonColor: "#0F6E56",
              })
              setname('');
              setdescription('');
              seticon('')
  
      },
      onError: (error) => {
        Swal.fire({
          icon: "error",
          title: "Add services failed Failed!",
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
    <h2 className="text-2xl font-bold text-gray-800 ">Add New Service</h2>

    <form className="space-y-5" onSubmit={handleSubmit}>

      {/* Icon Class */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Icon Class
        </label>
        <input
        onChange={(e)=>seticon(e.target.value)}
        value={icon}
          type="text"
          name="icon"
          placeholder="e.g. fas fa-truck"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

      {/* Service Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Service Name
        </label>
        <input
        onChange={(e)=>setname(e.target.value)}
        value={name}
          type="text"
          name="name"
          placeholder="e.g. Fast Delivery"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
        />
      </div>

      {/* Service Content */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Service Content
        </label>
        <textarea
        onChange={(e)=>setdescription(e.target.value)}
        value={description}
          name="content"
          rows="4"
          placeholder="Describe the service..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
        ></textarea>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors"
      >
        Add Service
      </button>

    </form>
  </div>
</div>
        </>
    )
}
export default Adminaddservices