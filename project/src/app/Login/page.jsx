"use client"
import { useLogin } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
import { useState } from "react"
function Loginpage(){
      const router = useRouter()
    const { mutate } = useLogin();
    const [email,setemail]=useState('');
    const [password,setpassword]=useState('');
    const datalogin={
      email,
      password
    }
     const handleSubmit = (e) => {
  e.preventDefault();
  mutate(datalogin, {
    onSuccess: (data) => {
      console.log("data login",data)
      localStorage.setItem("name", data.user.name);
      localStorage.setItem("email", data.user.email);
      localStorage.setItem("token", data.token);
      localStorage.setItem("iduser", data.user.id);
     if (data.user.email === "omarrehan724@gmail.com") {
  Swal.fire({
    icon: "success",
    title: "Login Successful!",
    text: "Welcome back, Admin",
    confirmButtonColor: "#0F6E56",
  });
  router.push("/Admin/adminhomepage");
} else {
  Swal.fire({
    icon: "success",
    title: "Login Successful!",
    text: "Welcome back",
    confirmButtonColor: "#0F6E56",
  });
  router.push("/USer/Homepage");
}
    },
    onError: (error) => {
      Swal.fire({
        icon: "error",
        title: "Login Failed!",
        text: error.response?.data?.message || error.message,
        confirmButtonColor: "#0F6E56",
      });
    },
  });
};
    return(
        <>
        <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
  <div className="w-full max-w-4xl flex rounded-2xl overflow-hidden shadow-lg border border-gray-100">

    {/* ───── Left Panel ───── */}
    <div className="hidden md:flex flex-col justify-end relative flex-1 bg-[#0F6E56] p-10 overflow-hidden">
      <div className="absolute w-56 h-56 rounded-full bg-white/5 -top-16 -right-16 pointer-events-none" />
      <div className="absolute w-32 h-32 rounded-full bg-white/5 top-1/2 -left-10 pointer-events-none" />

      <div
        className="absolute inset-0 bg-center bg-cover opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&q=80')",
        }}
      />

      <div className="relative z-10">
        {/* Brand badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-8">
          <i className="fa-solid fa-basket-shopping text-[#5DCAA5] text-sm"></i>
          <span className="text-white text-sm font-medium tracking-wide">
            Fresh Groceries
          </span>
        </div>

        <h1 className="text-white text-3xl font-semibold leading-snug mb-3">
          Shop fresh groceries<br />delivered to your door
        </h1>

        <p className="text-white/70 text-sm leading-relaxed max-w-xs">
          Browse thousands of fresh products, fruits, vegetables, and daily essentials. 
          Fast delivery and great prices every day.
        </p>

        <div className="flex gap-8 mt-8">
          <div>
            <p className="text-white text-xl font-semibold">2000+</p>
            <p className="text-white/60 text-xs mt-0.5">Products</p>
          </div>
          <div>
            <p className="text-white text-xl font-semibold">30min</p>
            <p className="text-white/60 text-xs mt-0.5">Delivery</p>
          </div>
          <div>
            <p className="text-white text-xl font-semibold">98%</p>
            <p className="text-white/60 text-xs mt-0.5">Happy Customers</p>
          </div>
        </div>
      </div>
    </div>

    {/* ───── Right Panel ───── */}
    <div className="flex-1 bg-white flex flex-col justify-center px-8 py-10 md:px-12">

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900">Welcome back 👋</h2>
        <p className="text-sm text-gray-500 mt-1">
          Sign in to continue shopping
        </p>
      </div>

      {/* login */}
      <div className="login space-y-4">
        <form action="" onSubmit={handleSubmit}>
         

       
         <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
          onChange={(e)=>
            setemail(e.target.value)}
          value={email}
            type="email"
            placeholder="Enter your email"
            name="email"
            id="email"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F6E56] focus:border-transparent transition"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
          onChange={(e)=>setpassword(e.target.value)}
          value={password}
            type="password"
            placeholder="*************"
            name="password"
            id="password"
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F6E56] focus:border-transparent transition"
          />
        </div>
         <div className="flex items-center justify-between text-sm">
    <p className="text-gray-400">Create New Account ? <Link href="/Register"><span className="cursor-pointer">Register</span></Link></p>
  </div>
        <button
    type="submit"
    className=" mt-4 w-full rounded mb-2  bg-[#0F6E56] hover:bg-[#0d5c48] text-white font-medium py-2.5 rounded-lg transition duration-200"
  >
    Login
  </button>
        </form>
       

        
      </div>

      {/* Feature pills */}
      <div className="flex flex-wrap gap-2 mb-8 mt-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-[#0F6E56] rounded-full px-3 py-1.5">
          <i className="fa-solid fa-leaf text-xs"></i>
          Fresh Products
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-[#0F6E56] rounded-full px-3 py-1.5">
          <i className="fa-solid fa-truck-fast text-xs"></i>
          Fast Delivery
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-emerald-50 text-[#0F6E56] rounded-full px-3 py-1.5">
          <i className="fa-solid fa-tags text-xs"></i>
          Best Prices
        </span>
      </div>

    </div>
  </div>
</main>
        </>
    )
}
export default Loginpage
