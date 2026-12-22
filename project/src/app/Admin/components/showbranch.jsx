"use client"
import Table from 'react-bootstrap/Table';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useEditbranch, useDeletebranch, useShowbranch } from '../../../hooks/project.js';
import Swal from "sweetalert2";
function AllBranch() {
  // show branch
      const { data } = useShowbranch();
      const branches  = data?.data || [];
      // delete Branch
      const { mutate: remove } = useDeletebranch();
      // edit Branch
      const { mutate: edit } = useEditbranch();
      const [selected, setSelected] = useState(null);
      const handleClose = () => setSelected(null);
       const handleSave = () => {
          const { id, name, img,starttime,endtime,location,phonenumber } = selected;
          edit({ id, name, img,starttime,endtime,location,phonenumber  }, {
            onSuccess: () => {
              handleClose();
              Swal.fire({ img: "success", title: "Updated", confirmButtonColor: "#0F6E56" });
            },
            onError: (error) =>
              Swal.fire({
                icon: "error",
                title: "Update failed",
                text: error.response?.data?.message || error.message,
              }),
          });
        };
         const handleDelete = (id) => {
            Swal.fire({
              title: "Are you sure?",
              text: "This Branch will be permanently deleted.",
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
                    text: "The branch has been deleted.",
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
    <div className="showbranch m-3 p-3">
      <Table striped bordered hover responsive className="align-middle">
        <thead className="text-center">
          <tr>
            <th>#</th>
            <th>Photo</th>
            <th>Branch Name</th>
            <th>Location</th>
            <th>Start Time</th>
            <th>End Time</th>
            <th>Phone Number</th>
            <th>Action</th>
          </tr>
        </thead>
         <tbody className="text-center ">
            {branches.map((branch, index) => (
              <tr key={branch.id} className="border-b">
                <td className="p-3">{index + 1}</td>

                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                     <div className="image text-center mx-auto">
                                   <img src={branch.img} className='w-30 h-30 rounded mx-auto text-center' alt={branch.name} />

                  </div>
                  </div>
                </td>

                <td className="p-3 max-w-md truncate text-center mx-auto">
                  <div>
                    <h4>
                      {branch.name}
                    </h4>
                  </div>
                 
                </td>
                <td className="p-3 max-w-md truncate text-center mx-auto">
                  <div>
                    <h4>
                      {branch.location}
                    </h4>
                  </div>
                 
                </td>
                <td className="p-3 max-w-md truncate text-center mx-auto">
                  <div>
                    <h4>
                      {branch.starttime}
                    </h4>
                  </div>
                 
                </td>
                <td className="p-3 max-w-md truncate text-center mx-auto">
                  <div>
                    <h4>
                      {branch.endtime
                      }
                    </h4>
                  </div>
                 
                </td>
                <td className="p-3 max-w-md truncate text-center mx-auto">
                  <div>
                    <h4>
                      {branch.phonenumber}
                    </h4>
                  </div>
                 
                </td>

                <td className="p-3">
                  <div className="flex justify-center gap-2">
                    <Button variant="primary" onClick={() => setSelected(branch)}>
                      Edit branch
                    </Button>

                    <button
                      onClick={() => handleDelete(branch.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
      </Table>
       <Modal show={!!selected} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Any Branch</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selected && (
            <div className="space-y-4">
              <input
                type="file"
                placeholder="Edit Icon"
                onChange={(e) => setSelected({ ...selected, img: e.target.files[0] })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
              <input
                type="text"
                placeholder="Edit Name Branch"
                value={selected.name || ""}
                onChange={(e) => setSelected({ ...selected, name: e.target.value })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
               <input
                type="time"
                placeholder="Edit Start time"
                value={selected.starttime || ""}
                onChange={(e) => setSelected({ ...selected, starttime: e.target.value })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
               <input
                type="time"
                placeholder="Edit End time "
                value={selected.endtime || ""}
                onChange={(e) => setSelected({ ...selected, endtime: e.target.value })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
               <input
                type="text"
                placeholder="Edit Location "
                value={selected.location || ""}
                onChange={(e) => setSelected({ ...selected, location: e.target.value })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
               <input
                type="text"
                placeholder="Edit Phone Number "
                value={selected.phonenumber || ""}
                onChange={(e) => setSelected({ ...selected, phonenumber: e.target.value })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
            
            
        
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AllBranch;