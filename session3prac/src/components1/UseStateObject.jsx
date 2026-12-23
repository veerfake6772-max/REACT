import React, { useState } from 'react'

const UseStateObject = () => {
    const [user, setUser] = useState({ uname: "", upass: "" })
    return (
        <div>
            <div class="mb-3">
                <input type="text" onChange={(e) => setUser({ ...user, uname: e.target.value })} />
                <input type="text" onChange={(e) => setUser({ ...user, upass: e.target.value })} />
                <h2>{user.uname} - {user.upass}</h2>
            </div>

        </div>
    )
}

export default UseStateObject