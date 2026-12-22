"use client"
import Table from 'react-bootstrap/Table';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useEditcategorey, useDeletecategorey, useShowcategorey } from '../../../hooks/project.js';
import Swal from "sweetalert2";
function Showcategorey(){
   // show categorey
    const { data } = useShowcategorey();
    const categoreys = data?.data || [];
    // delete categoreys
    const { mutate: remove } = useDeletecategorey();
    // edit categoreys
    const { mutate: edit } = useEditcategorey();
    const [selected, setSelected] = useState(null);
    const handleClose = () => setSelected(null);
     const handleSave = () => {
        const { id, name, img } = selected;
        edit({ id, name, img }, {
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
            text: "This Categorey will be permanently deleted.",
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
                  text: "The Categorey has been deleted.",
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
          <div className="showcategoreys m-3 p-3">
        <Table striped bordered hover responsive className='align-middle'>
          <thead className='text-center'>
            <tr>
              <th>#</th>
              <th>Name Categorey</th>
              <th>Img Categorey</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="text-center ">
            {categoreys.map((categorey, index) => (
              <tr key={categorey.id} className="border-b">
                <td className="p-3">{index + 1}</td>

                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                    <span>{categorey.name}</span>
                  </div>
                </td>

                <td className="p-3 max-w-md truncate text-center mx-auto">
                  <div className="image text-center mx-auto">
                                   <img src={categorey.img} className='w-30 h-30 rounded mx-auto text-center' alt={categorey.name} />

                  </div>
                </td>

                <td className="p-3">
                  <div className="flex justify-center gap-2">
                    <Button variant="primary" onClick={() => setSelected(categorey)}>
                      Edit Categorey
                    </Button>

                    <button
                      onClick={() => handleDelete(categorey.id)}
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
      </div>

      {/* Modal واحد بره الجدول */}
      <Modal show={!!selected} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Any Categoreys</Modal.Title>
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
                placeholder="Edit Name categorey"
                value={selected.name || ""}
                onChange={(e) => setSelected({ ...selected, name: e.target.value })}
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
        </>
    )
}
export default Showcategorey