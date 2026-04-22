import React, { useState } from 'react'

const ControlledForms1 = () => {
    const [firstName,setFirstName] = useState("")
    const [lastName,setLastName] = useState("")
    const [message,setMessage] = useState("")
    const handleFirstName = (e)=> {
        setFirstName(e.target.value)
    }
     const handleLastName = (e)=> {
        setLastName(e.target.value)
     }
     const handleForm = (e)=>{
        e.preventDefault()
        console.log("Form Submitted");
        let data = {fullName : {firstName,lastName}}
        console.log(data);
        setMessage(`Welcome ${firstName} ${lastName}`)
        setFirstName("")
        setLastName("")
       
        
        
        
     }
  return (
    <div>
        <h1>Learn Controlled Forms 1</h1>
        <form onSubmit={handleForm}>
            <label htmlFor="firstName">First Name : </label>
            <input type="text" id = "firstName" value = {firstName} onChange={handleFirstName}/>
            <br /> <br />
            <label htmlFor="lastName">lastName : </label>
            <input type="text" id = "lastName" value = {lastName} onChange={handleLastName}/>
            <br /> <br />
            <button>Submit</button>
        </form>

        {message && <h2>{message}</h2>}
    </div>
  )
}

export default ControlledForms1