
"use client"
import { useAddbranch } from "@/hooks/project";
import { useState } from "react"
import Swal from "sweetalert2";
function AddBranch(){
   const { mutate } = useAddbranch();
    const [name,setname]=useState('');
    const [img,setimg]=useState('');
    const [start,setstart]=useState('');
    const [end,setend]=useState('');
    const [location,setlocation]=useState('');
    const [phonenumber,setphone]=useState('');
    const formData = new FormData();
    formData.append("name",name)
    formData.append("image",img)
    formData.append("starttime",start)
    formData.append("endtime",end)
    formData.append("location",location)
    formData.append("phonenumber",phonenumber)
    

         const handleSubmit = (e) => {
        e.preventDefault();
        mutate(formData, {
          onSuccess: (data) => {
             Swal.fire({
                    icon: "success",
                title: "Branch Added Successfully!",
    text: "The service has been added successfully.",
                    confirmButtonColor: "#0F6E56",
                  })
                  setname('');
                  setimg('');
                  setend('');
                  setstart('');
                  setlocation('');
                  setphone('');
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
    <h2 className="text-2xl font-bold text-gray-800 ">Add New Baranch</h2>

    <form className="space-y-5" onSubmit={handleSubmit}>

  {/* Photo */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Photo
    </label>
    <input
    onChange={(e)=>setimg(e.target.files[0])}
      type="file"
      name="photo"
      accept="image/*"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-green-600 file:text-white file:font-semibold hover:file:bg-green-700 file:cursor-pointer"
    />
  </div>

  {/* Branch Name */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Branch Name
    </label>
    <input
    onChange={(e)=>setname(e.target.value)}
      type="text"
      name="name"
      value={name}
      placeholder="e.g. Maadi Branch"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
    />
  </div>

  {/* Location */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Location
    </label>
    <input
    onChange={(e)=>setlocation(e.target.value)}
      type="text"
      value={location}
      name="location"
      placeholder="e.g. 15 Road 9, Maadi, Cairo"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
    />
  </div>

  {/* Start Time & End Time */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        Start Time
      </label>
      <input
      onChange={(e)=>setstart(e.target.value)}
        type="time"
        value={start}
        name="startTime"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        End Time
      </label>
      <input
            onChange={(e)=>setend(e.target.value)}
value={end}
        type="time"
        name="endTime"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
      />
    </div>
  </div>

  {/* Phone Number */}
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      Phone Number
    </label>
    <input
    onChange={(e)=>setphone(e.target.value)}
      type="text"
      value={phonenumber}
      name="phone"
      placeholder="e.g. +20 100 000 0000"
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
    />
  </div>

  {/* Submit */}
  <button
    type="submit"
    className="w-full rounded bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors"
  >
    Add Branch
  </button>

</form>
  </div>
</div>
        </>
    )
}
export default AddBranch