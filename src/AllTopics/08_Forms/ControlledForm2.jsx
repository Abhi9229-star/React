import React, { useState } from 'react'

const ControlledForm2 = () => {
    const [firstName,setFirsName] = useState("")
    const [lastName, setLastName] = useState("")
    const [dob,setDob] = useState("")
    const [email,setEmail] = useState("")
    const [number,setNumber] = useState("")
const handleFirstName = (e) => {
    setFirsName(e.target.value)
}
const handleLastName = (e) => {
    setLastName(e.target.value)
}
const handleEmail = (e) => {
    setEmail(e.target.value)
}
const handleDob = (e) => {
    setDob(e.target.value)
}
const handleNumber = (e) => {
    setNumber(e.target.value)
}

const handleReset = () => {
    setFirsName("")
    setLastName("")
    setDob("")
    setEmail("")
    setNumber("")
}
    const handleForm = (e) => {
        e.preventDefault();
        let data = {fullDetails : {firstName,lastName,dob,email,number}}
        console.log("Form Submitted");
        console.log(data);
        
        

    }

  return (
    <div>
        <h1>HTML Form</h1>
       <form onSubmit={handleForm}>
         <label htmlFor="firstName">First Name  : </label>
        <input type="text" id="firstName" value = {firstName} onChange={handleFirstName}/>
        <br /> <br />
          <label htmlFor="lastName">last Name : </label>
        <input type="text" id="lastName" value={lastName} onChange={handleLastName}/>
        <br /> <br />
          <label htmlFor="dob">Date of Birth : </label>
        <input type="date" id="dob" value={dob} onChange={handleDob}/>
        <br /><br />
          <label htmlFor="email">Email : </label>
        <input type="email" id="email" value={email} onChange={handleEmail}/>
        <br /> <br />
          <label htmlFor="mobile">Mobile : </label>
        <input type="number" id="mobile" value={number} onChange={handleNumber}/>
<br /><br />
        <button>Submit</button>
        
       </form>
<button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default ControlledForm2