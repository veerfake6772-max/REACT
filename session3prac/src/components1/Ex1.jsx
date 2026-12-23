import React, { useState } from 'react'

const Ex1 = () => {
    const [a, setA] = useState(0)
    const [title, setTitle] = useState('Click me')
    return (
        <div>
            <h1>{a}</h1>
            <button
                type="button"
                class="btn btn-primary"
                onClick={() => setA(a + 1)}
            >
                Incremenet
            </button>
            <button
                type="button"
                class="btn btn-primary m-2"
                onClick={() => setTitle('Clicked me')}
            >
                {title}
            </button>


        </div>
    )
}

export default Ex1