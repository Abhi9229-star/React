import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Loader from '../components/loader/Loader'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

const AllUserPage = () => {
  const [allUsers,setAllUsers] = useState([])
  const [loading,setLoading] = useState(true)

  async function getUsers(){
try {
  let resp = await axios.get("http://localhost:9000/users")
  console.log(resp);

  setTimeout(()=>{
    setAllUsers(resp.data)
    setLoading(false)
  },2000)
  setAllUsers(resp.data)


} catch (error) {
  setAllUsers([])
}finally{
  setLoading(false)
}
  }

  async function deleteUser(id){
    try{
let resp = await axios.delete(`http://localhost:9000/users/${id}`)
toast.success("User deleted Successfully")
console.log(resp);


    }catch(error){
console.log(error);
toast.error("Unable to delete")

    }
  }

  useEffect(()=>{
    getUsers()
  },[])

  if(loading){
    return <Loader />
  }
  return (
    <section className='pt-20'>

       {allUsers.length === 0 ? <p>No Users Available</p> : allUsers.map((user)=>{
        return (
          <div key = {user.id}>
            <p>
              <strong>Username : </strong> {user.username}
            </p>
             <p>
              <strong>email : </strong> {user.email}
            </p>
            <p>
              <strong>password : </strong> {user.password}
            </p>
            <div>
             <Link to = {`/edit-user/${user.id}`} >Edit</Link>
              <button onClick={()=> deleteUser(user.id)}>Delete</button>
            </div>
          </div>
        )
       })}
    </section>
  )
}

export default AllUserPage