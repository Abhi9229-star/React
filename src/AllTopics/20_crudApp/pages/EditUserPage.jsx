import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

const EditUserPage = () => {
    const [formData, setformData] = useState({
        username: "", email: "", password: ""
    })

    const handlechange = (e) => {
        let { name, value } = e.target
        setformData({ ...formData, [name]: value })
    }
    const navigate = useNavigate()

    const handleUpdateUser = async (e) => {
        e.preventDefault();
        console.log(formData)
        try {
            let resp = await axios.put(`http://localhost:9000/users/${params.id}`,formData)
            toast.success("User Updated")
            navigate("/all-users")
        } catch (error) {
            console.log(error);
            toast.error("Unable to update")
            
            
        }
       

        // try {
        //     // using fetch method
        //     // let resp = await fetch("http://localhost:9000/users",{
        //     //     method : "POST",
        //     //     headers : {
        //     //         "Content-type" : "applicationl/json",
        //     //     }, body : JSON.stringify(FormData)
        //     // })

        //     // console.log(resp)
        //      let resp = await axios.post("http://localhost:9000/users",formData)
        //         console.log(resp)
        //         toast.success("user created Successfully")
        //         navigate("/all-users")


        //     // {/*

        //     //    

        //     // */}


        // } catch (error) {
        //     toast.error("Unable to create")
        //     console.log(error);

        // }
    }
     const params = useParams()

        async function getEditUser() {
            try {
                let resp = await axios.get(`http://localhost:9000/users/${params.id}`)
                console.log(resp);
           
                setformData(resp.data)
                

            } catch (error) {
                console.log(error);
                toast.error("Something Went Wrong")

            }
        }

        useEffect(()=>{
            getEditUser()
        },[])
    return (
        <section className='pt-20 px-4 min-h-screen bg-gray-100'>
            <header>
                <h1 className='grid place-items-center font-semibold'>Edit User </h1>
            </header>
            <article className="h-screen bg-gray-100 grid place-items-center">
                <form onSubmit={handleUpdateUser} className="p-10 bg-white shadow-lg rounded">
                    <div className="flex flex-col mb-5">
                        <label htmlFor="username">Username</label>
                        <input type="text" name="username" placeholder='Enter username' value={formData.username} onChange={handlechange} />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label htmlFor="email">email</label>
                        <input type="email" name="email" placeholder='Enter email' value={formData.email} onChange={handlechange} />
                    </div>
                    <div className="flex flex-col mb-5">
                        <label htmlFor="password">Password</label>
                        <input type="password" name="password" placeholder='Enter password' value={formData.password} onChange={handlechange} />
                    </div>
                    <div className="flex items-center justify-center">
                        <button className="bg-blue-500 text-white font-semibold rounded w-full py-1 cursor-pointer hover:bg-blue-700">Update</button>
                    </div>
                </form>
            </article>
        </section>
    )
}

export default EditUserPage