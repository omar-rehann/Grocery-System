"use client"
import { useAddsubscripe } from "@/hooks/project";
import { useState } from "react";
import Swal from "sweetalert2";
function Sunbscripe(){
  
    const { mutate } = useAddsubscripe();
    const[email,setemail]=useState('');
       const handleSubmit = (e) => {
            e.preventDefault();
              const userid = (localStorage.getItem("iduser"));
console.log("user id:", userid);
 if (!userid) {
        Swal.fire("Error", "Please login first", "error");
        return;
    }

             const data={
        email,
        userid
    }
            mutate(data, {
              onSuccess: (data) => {
                 Swal.fire({
                        icon: "success",
                    title: " Successfully Subscripe!",
        text: "The service has been added successfully.",
                        confirmButtonColor: "#0F6E56",
                      })
                      setemail('');
              },
              onError: (error) => {
                Swal.fire({
                  icon: "error",
                  title: "Subscripe failed !",
                  text: error.response?.data?.message || error.message,
                  confirmButtonColor: "#0F6E56",
                });
              },
            });
          };

    return(
        <>

<section className="py-20 px-6">
    <div className="max-w-6xl mx-auto bg-[#15803D] rounded-3xl overflow-hidden relative">

        <div className="absolute -right-16 -top-20 w-72 h-72 bg-white/10 rounded-full"></div>
        <div className="absolute -left-16 -bottom-20 w-72 h-72 bg-white/10 rounded-full"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center p-8 md:p-14">

            {/* Content */}
            <div className="text-white">
                <span className="inline-flex items-center gap-2 bg-white/15 px-4 py-2 rounded-full text-sm mb-5">
                    <i className="fa-solid fa-envelope"></i>
                    Newsletter
                </span>

                <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                    Get Fresh Deals & Updates!
                </h2>

                <p className="text-green-100 leading-7 max-w-lg">
                    Subscribe to our newsletter and be the first to know about
                    fresh arrivals, exclusive offers, special discounts, and
                    the latest grocery deals.
                </p>
            </div>

            {/* Subscribe Form */}
            <div>
                <form className="bg-white p-2 rounded-2xl flex flex-col sm:flex-row gap-2" onSubmit={handleSubmit}>
                    <div className="flex items-center flex-1 px-3">
                        <i className="fa-solid fa-envelope text-gray-400"></i>
                        <input
                        onChange={(e)=>setemail(e.target.value)}
                        value={email}
                            type="email"
                            placeholder="Enter your email address"
                            className="w-full outline-none border-none px-3 py-3 text-gray-700 bg-transparent"
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-[#16A34A] rounded hover:bg-[#15803D] text-white px-7 py-3 rounded-xl font-semibold transition duration-300"
                    >
                        Subscribe
                        <i className="fa-solid fa-arrow-right ml-2"></i>
                    </button>
                </form>

                <p className="text-green-100 text-xs mt-4 flex items-center gap-2">
                    <i className="fa-solid fa-lock"></i>
                    We respect your privacy. Unsubscribe at any time.
                </p>
            </div>

        </div>
    </div>
</section>

        </>
    )
}
export default Sunbscripe