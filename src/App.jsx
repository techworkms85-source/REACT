import React from 'react'
import Card from './Componentes/Card'
import Navbar from './Componentes/Navbar'
const App = () => {
  const user = 'Baat Unfiltered'
  const number = 34
  return (
    <div>
      <Navbar/>
      <Navbar/>
      <div className='card'>
        <h1>Madhav Sharma</h1>
        <h1>My channel name is {user}</h1>
        <h1>and I have {number} Subscribers</h1>
        <p>Lorem ipsum dolor sit amet.</p>
        <Card/>
      </div>
      <Card/>
    </div>
  )
}

export default App
