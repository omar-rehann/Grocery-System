"use client"
import Table from 'react-bootstrap/Table';
import {useDeleteorderitem, useShoworderitem ,useShowbranch} from '../../../hooks/project.js';
import Swal from "sweetalert2";
import Link from 'next/link.js';


function Order() {
  
 // show orderitem
  const { data } = useShoworderitem();
  const allorder = data?.data || [];
  // total price
  const total=allorder.map((e)=>{
    return e.price * e.quantity
  }).reduce((one,two)=>{
    return +one + + two
  },0);
  // delete order item
   const { mutate: remove } = useDeleteorderitem();
   const handleDelete = (id) => {
      Swal.fire({
        title: "Are you sure?",
        text: "This Order will be permanently deleted.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        confirmButtonText: "Yes, delete it",
        cancelButtonText: "Cancel",
      }).then((result) => {
        if (!result.isConfirmed) return;
        remove(id, {
          onSuccess: () =>
            Swal.fire({
              icon: "success",
              title: "Deleted Successfully",
              text: "The product has been deleted.",
              confirmButtonColor: "#0F6E56",
            }),
          onError: (error) =>
            Swal.fire({
              icon: "error",
              title: "Delete Failed",
              text: error.response?.data?.message || error.message,
            }),
        });
      });
    };
  return (
    <div className="order p-4">
                              <div className="continer p-4 rounded  bg-white rounded-xl p-4  border border-gray-900 shadow hover:shadow-lg transition bg-white-400  w-100 px-4 mb-8 ">
<h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
  Our Order
</h3>
<p className="text-gray-500 text-sm md:text-base">
  Everything you need for easy grocery shopping, from fast delivery to
  friendly customer support and flexible payment options.
</p>
</div>
         <Table striped bordered responsive size="sm" >
      <thead className='text-center'>
        <tr>
          <th>#</th>
          <th> Name-Order</th>
          <th>Img-Order</th>
            <th>Quantity</th>
          <th>Price-Order</th>
         <th>Total</th>
        <th>Action</th>
        </tr>
      </thead>
      <tbody className='text-center align-middle'>
      {allorder.map((e, i) => (
  <tr key={i}>
        <td>{i+1}</td>

    <td>{e.name}</td>
    <td>
      <div className="image">
        <img src={e.img} className='w-30 h-30 rounded text-center mx-auto' alt={e.name} />
      </div>
    </td>
    <td>{e.quantity}</td>
    <td>{e.price}</td>
    <td>{e.price * e.quantity}</td>
    <td>
      <button onClick={()=>handleDelete(e.id)} className='btn btn-danger'> <i className='fa-solid fa-trash me-2'></i>Delete Order</button>
    </td>
  </tr>
))}
       
       
        <tr>
            <td colSpan={3} className='p-5 bg-gray-500'>Total Price</td>
            <td colSpan={5}>${total}</td>
        </tr>
   <tr>
  <td colSpan={8} className="p-3">
    {allorder.length > 0 ? (
      <Link href="/USer/checkoutpage" className='!no-underline'>
         <button className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-medium p-3 rounded cursor-pointer transition">
        <i className="fa-solid fa-circle-chevron-right"></i>
        <span>CheckOut</span>
      </button>
      </Link>
     
    ) : (
      <button disabled className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-medium p-3 rounded cursor-pointer transition">
        <i className="fa-solid fa-circle-chevron-right"></i>
        <span>CheckOut</span>
      </button>
    )}
  </td>
</tr>
      </tbody>
    </Table>

    </div>
   
  );
}

export default Order;