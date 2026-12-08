import { useState,useEffect} from "react"
import API from "../../components/FormSchema/api"

function Details() {
    const[userdata, setUserdata] = useState([])
  
        const getdata = async()=>{
        try{
            const token = localStorage.getItem("token")
            const response = await API.get("/api/users/getusers", {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
            if(response.data.success === true){
                setUserdata(response.data.data)
            } else{
                console.log(response.data.message)
            }
        }catch(error){
            console.error(error.response.data)

        }
    };

    useEffect(() => {
        getdata();
    },[])

    const handledelete = async (userID) => {
    try {
      const response = await API.delete(`/api/user/delete/${userID}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.data.success === true) {
        alert("User deleted");
        getdata();
      } else {
        console.log(response.data);
      }
    } catch (error) {
      console.log(error.response.data);
    }
  };
    
    return ( 
        <>
        {userdata.length>0 ? (
        <div>
            <h1>Dashboard</h1>
            <table>
                <thead>
                    <th>S.no</th>
                    <th>user id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>age </th>
                    <th>Delete</th>
                </thead>
                <tbody>
                    {userdata.map((user, index)=>(
                        <tr key={user._id}>
                            <td>{index +1} </td>
                            <td>{user._id} </td>
                            <td>{user.name} </td>
                            <td>{user.email} </td>
                            <td>{user.age} </td>
                            <td>
                                <button onClick={() => 
                                    handledelete(user._id)}>Delete</button>
                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
     ):(
        <div>No user data to display</div>
     )}
     </>
    );
}

export default Details;