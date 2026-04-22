import React from 'react'
import SearchBar from '../components/SearchBar'
import { useState } from 'react'
import Sorting from '../components/Sorting'
import Pagination from '../components/Pagination'
import { usePost } from '../hooks/usePost'
import { useDebounce } from '../hooks/useDebounce'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const [query,setQuery] = useState("")
  const [sortBy,setSortBy] = useState("")
  const [skip,setSkip] = useState(0)
  console.log(query)
let debouncedQuery = useDebounce(query,2000)

  const {post,loading} = usePost({query : debouncedQuery,sortBy,skip})
  return (
    <section className='pt-20 px-10'>
      <header className='font-bold my-5 flex items-center justify-between'>
        <h1>My Dashboard</h1>
{/* create users and all users links */}
        <nav>
    
        </nav>
      </header>
      {/* SEARCH BAR */}
      <SearchBar query = {query} setQuery = {setQuery}/>
      {/* SORTING */}
      <Sorting sortBy={sortBy} setSortBy={setSortBy}/>
{loading? <p>Loading...</p> : <>
<table>
  <thead className='bg-gray-400'>
    <tr>
      <th className='p-2'>ID</th>
      <th className='p-2'>TITLE</th>
      <th className='p-2'>VIEWS</th>
    </tr>
  </thead>

<tbody>
{post.map((item)=> {
  return (
    <tr key={item.id} className='hover:bg-gray-100 cursor-pointer'>
      <td className='border border-gray-300 p-2'>{item.id}</td>
      <td className='border border-gray-300 p-2'>{item.title}</td>
      <td className='border border-gray-300 p-2'>{item.views}</td>
    </tr>
  )
})}
</tbody>

</table>

<Pagination skip={skip} setSkip = {setSkip}/>


</>}
      {/* DISPLAY POST FROM API */}
      {/* PAGINATION */}
      
    </section>
  )
}

export default Dashboard