"use client"
import Table from 'react-bootstrap/Table';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useDeletesubscripe, useShowsubscripe } from '../../../hooks/project.js';
import Swal from "sweetalert2";
function Allsubscripe(){
      // show services
      const { data } = useShowsubscripe();
      const allsub = data?.data || [];
      // delete services
      const { mutate: remove } = useDeletesubscripe();
      // edit services
      const [selected, setSelected] = useState(null);
      const handleClose = () => setSelected(null);
    
      
    
      const handleDelete = (id) => {
        Swal.fire({
          title: "Are you sure?",
          text: "This Subscripe will be permanently deleted.",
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
                text: "The service has been deleted.",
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
    return(
        <>
            <div className="allsubscripe">
  <div className="showalluser m-3 p-3">
    <Table striped bordered hover responsive className="align-middle">
      <thead className="text-center">
        <tr>
          <th>#</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody className="text-center">
        {allsub?.map((e, i) => (
          <tr key={e.id || i}>
            <td>{i + 1}</td>
            <td>{e.email}</td>
            <td>
                <button className='btn btn-danger' onClick={()=>handleDelete(e._id)}> <i className="fas fa-bell me-2"></i> Remove Subscription</button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  </div>
</div>
        </>
    )
}
export default Allsubscripe