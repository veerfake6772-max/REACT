import React from 'react'
import PropsEx from './components/PropsEx'
import ConditionalRender1 from './components/ConditionalRender1'
import ConditionalRender2 from './components/ConditionalRender2'
import Ex1 from './components/Ex1'
import ListRendering from './components/ListRendering'
import UseStateObject from './components/UseStateObject'

const App = () => {
  return (
    <div>
      <PropsEx name='Tom' age={23} />
      <ConditionalRender1 isLoggedIn={false} />
      <ConditionalRender2 isLoggedIn={true} />
      <Ex1 />
      <ListRendering />
      <UseStateObject />
    </div>
  )
}

export default App