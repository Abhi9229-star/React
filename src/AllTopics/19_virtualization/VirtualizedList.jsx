import React, { useEffect, useState } from 'react'
import { Virtuoso } from 'react-virtuoso'
const [users, setUsers] = useState([])

const VirtualizedList = () => {
    async function getUsers() {
        let resp = await fetch("https://dummyjson.com/users?limit=1000")
        let data1 = await resp.json()
        console.log(data1);
        setUsers(data1.users)


    }

    useEffect(() => {
        getUsers()
    }, [])
    return (
        <div className='p-5 text-center'>
            <h1 className='my-10 font-bold text-4xl'>Learn Virtualization</h1>
            {
                users.length > 0 ?
                    <Virtuoso

                        style={{ height: "400vh", width: "400vh", border: "1px solidblack ", margin: "0 auto" }}
                        totalCount={users.length}
                        itemContent={(index) => {
                            console.log(index);
                            let user = users[index]
                            return <div style={{ padding: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <h1>{user.userName}</h1>
                                <button>Hire me</button>
                            </div>

                        }}
                    />


                    : <p>Loading...</p>
            }

        </div>
    )
}

export default VirtualizedList