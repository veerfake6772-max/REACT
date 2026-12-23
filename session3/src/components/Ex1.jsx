import React, { useState } from 'react'

const Ex1 = () => {
    const [a, setA] = useState(0)
    const [title, setTitle] = useState('Click Me')
    return (
        <div>
            <h1>{a}</h1>
            <button onClick={() => setA(a + 10)}>Increment</button>
            <button onClick={() => setTitle("Clicked Me")}>{title}</button>
        </div>
    )
}

export default Ex1