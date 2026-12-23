import React from 'react'

const ListRendering = () => {
    const arr=[
        {id:1,name:"tom"},
        {id:2,name:"Harry"},
        {id:3,name:"Peter"},
        {id:4,name:"Jerry"}
    ]
    return (
    <div>
        <ul>
            {
                arr.map((emp) =>(
                    <li key={emp.id}>Id: {emp.id} Name: {emp.name}</li>
                ))
            }
        </ul>
    </div>
  )
}

export default ListRendering