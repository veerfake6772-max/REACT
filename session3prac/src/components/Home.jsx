import React from 'react'
import PropsEx from '../components1/PropsEx'
import ConditionalRender1 from '../components1/ConditionalRender1'
import ConditionalRender2 from '../components1/ConditionalRender2'
import Ex1 from '../components1/Ex1'
import ListRendering from '../components1/ListRendering'
import UseStateObject from '../components1/UseStateObject'

const Home = () => {
  return (
    <div>
      <ConditionalRender1 isLoggedIn={true} />
      <ConditionalRender2 isLoggedIn={true} />
      <PropsEx name={"Veer"} age={23} />
      <Ex1 />
      <ListRendering />
      <UseStateObject />

    </div>
  )
}

export default Home