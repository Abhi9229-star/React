import React, { useState } from 'react'

const ControlledForms3 = () => {
    const [formData, setFormData] = useState({
        username : "",
        email : "",
        password : ""
    })

    const handleChange = (e) => {
        let {name,value} = e.target
        setFormData({...formData,[name] : value})

    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Form Submitted");
        console.log(formData);
        
        const users = JSON.parse(localStorage.getItem("users")) || []
        console.log(users);

        const usersData = {...formData,id:Math.random()}

        users.push(usersData)

        localStorage.setItem("users", JSON.stringify(users))
        
        setFormData("")
        
    }
  return (
    <div>
        <h1>Learn Controlled Forms 3</h1>
        <h1>Multiple input with single state</h1>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder='Username' name= "username" value = {formData.username} onChange={handleChange}/>
            <br /> <br />
            <input type="text" placeholder='email' name  = "email" value={formData.email} onChange={handleChange}/>
            <br /> <br />
            <input type="text" placeholder='password' name = "password" value={formData.password} onChange={handleChange}/>
            <br /> <br />
            <button>submit </button>
        </form>
    </div>
  )
}

export default ControlledForms3