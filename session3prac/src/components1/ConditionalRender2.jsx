import React from 'react'

const ConditionalRender2 = ({isLoggedIn}) => {
  return (
    <div>
      {
        isLoggedIn ? <h1>Welcome...</h1> : <h1> Login Failed </h1>

      }
      {/* {
            isLoggedIn && <h1>Welcome...</h1>
        } */}
    </div>
  )
}

export default ConditionalRender2