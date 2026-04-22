import React from 'react'

function ChildrenProps() {
    let name = ["Abhishek","Unish","Raja","Amit"]
  return (
    <div>
        <h1>Learn children Props</h1>
        {/* <Card>Abhishek Yadav</Card>
        <Card>Amit Pajapati</Card>
        <Card>Sachidanand Prajapati</Card>
        <Card>Raja Singh</Card> */}

        {
            name.map((user,idx)=>{
                return <Card key = {idx}>{user}</Card>
            })
        }
        
    </div>
  )
}

export default ChildrenProps

const Card = (props)=>{

    return(
        <div>
            <h1>I am Card</h1>
            <p>welcome {props.children}</p>
        </div>
    )
}