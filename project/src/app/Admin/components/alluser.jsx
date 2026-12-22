"use client"
import Table from 'react-bootstrap/Table';
import { useUser } from '@/hooks/useAuth';
function Alluser(){
    const { data } = useUser();
  console.log("all user",data)
    return(
        <>
        <div className="alluser">
  <div className="showalluser m-3 p-3">
    <Table striped bordered hover responsive className="align-middle">
      <thead className="text-center">
        <tr>
          <th>#</th>
          <th>UserName</th>
          <th>Email</th>
        </tr>
      </thead>

      <tbody className="text-center">
        {data?.map((e, i) => (
          <tr key={e.id || i}>
            <td>{i + 1}</td>
            <td>{e.name}</td>
            <td>{e.email}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  </div>
</div>
        </>
    )
}
export default Alluser