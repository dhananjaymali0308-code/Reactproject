import React from 'react'
import { useState } from 'react'

const tasks=[
    {id:1,title:"Fortuner"},
    {id:2,title:"BMW"},
    {id:3,title:"Audi"},
    {id:4,title:"Mercedes"}
]

const Nav_bar = ({title}) => {
    const[count, setCount] = useState(0);
  return (
    <div>
        <ul>
            {tasks.map((task)=>(
                <li key = {task.id}> {task.title} </li>
        ))}
        </ul>

      <h1>{title}</h1>
      <h1>{count}</h1>
      <button onClick={()=> setCount(count+1)}>addition</button>
    </div>
  )
}

export default Nav_bar
