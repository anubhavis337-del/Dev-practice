import { useState } from 'react'
// import './App.css'
import Home from './Components/Home'
import MainVideo from './Components/MainVideo'
import SearchBar from './Components/SearchBar'
import List from './Components/List'
import Sidebar from './Components/Sidebar'


function App(){


  return (
    <div>
      {/* <Home/> */}
      <SearchBar/> 
      {/* <Sidebar/> */}
      <MainVideo/>
      <List/>
    </div>
  )

}
 
export default App
