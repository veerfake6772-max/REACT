import React from 'react'

const ConditionalRender1 = ({ isLoggedIn }) => {



    if (isLoggedIn) {
        return (
            <h1>Welcome...</h1>
        )
    } else {
        return (
            <h1>Login Failed...</h1>
        )
    }


}

export default ConditionalRender1