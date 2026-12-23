import React from 'react'

const ListRendering = () => {
    const user = [
        { id: 1, name: "Veer" },
        { id: 2, name: "Vinayak" },
        { id: 3, name: "Ram" },
        { id: 4, name: "Sandeep" }
    ]
    return (
        <div>
            {
                user.map((i) => (
                    <h4 key={i.id}>Id: {i.id} Name: {i.name}</h4>
                ))
            }
        </div>
    )
}

export default ListRendering