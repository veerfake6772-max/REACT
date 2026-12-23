import React, { useState } from 'react'

const UseStateObject = () => {
    const [user, setUser] = useState({ uname: '', upass: '' })
    return (
        <div>
            <input type="text" onChange={(e) => setUser({ ...user, uname: e.target.value })} />
            <input type="text" onChange={(e) => setUser({ ...user, upass: e.target.value })} />
            <h1>{user.uname} - {user.upass}</h1>
        </div>
    )
}

export default UseStateObject