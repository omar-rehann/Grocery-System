"use client"
import Table from 'react-bootstrap/Table';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useEditservices, useDeleteservices, useShowservices } from '../../../hooks/project.js';
import Swal from "sweetalert2";

function Servicesshowadmin(){
  // show services
  const { data } = useShowservices();
  const services = data?.data || [];
  // delete services
  const { mutate: remove } = useDeleteservices();
  // edit services
  const { mutate: edit } = useEditservices();
  const [selected, setSelected] = useState(null);
  const handleClose = () => setSelected(null);

  const handleSave = () => {
    const { id, name, description, icon } = selected;
    edit({ id, name, description, icon }, {
      onSuccess: () => {
        handleClose();
        Swal.fire({ icon: "success", title: "Updated", confirmButtonColor: "#0F6E56" });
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
      text: "This service will be permanently deleted.",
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
      <div className="showservices m-3 p-3">
        <Table striped bordered hover responsive className='align-middle'>
          <thead className='text-center'>
            <tr>
              <th>#</th>
              <th>Name Services</th>
              <th>Content Services</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {services.map((service, index) => (
              <tr key={service.id} className="border-b">
                <td className="p-3">{index + 1}</td>

                <td className="p-3">
                  <div className="flex items-center justify-center gap-2">
                    <span>{service.name}</span>
                  </div>
                </td>

                <td className="p-3 max-w-md truncate">
                  {service.description}
                </td>

                <td className="p-3">
                  <div className="flex justify-center gap-2">
                    <Button variant="primary" onClick={() => setSelected(service)}>
                      Edit Services
                    </Button>

                    <button
                      onClick={() => handleDelete(service.id)}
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
          <Modal.Title>Edit Services</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selected && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Edit Icon"
                value={selected.icon || ""}
                onChange={(e) => setSelected({ ...selected, icon: e.target.value })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
              <input
                type="text"
                placeholder="Edit Name Service"
                value={selected.name || ""}
                onChange={(e) => setSelected({ ...selected, name: e.target.value })}
                className="w-full rounded-lg border mt-2 border-gray-300 px-4 py-3 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
              <textarea
                placeholder="Edit Description Service"
                rows={4}
                value={selected.description || ""}
                onChange={(e) => setSelected({ ...selected, description: e.target.value })}
                className="w-full mt-2 rounded-lg border border-gray-300 px-4 py-3 resize-none focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              ></textarea>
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
export default Servicesshowadmin