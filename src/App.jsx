import './App.css'
import UseStateInputFiled from './hooks/useState/UseStateInputFiled'
import Increment from './hooks/useState/incriment'
import UseStateColorPick from './hooks/useState/UseStateColorPick'
import UseStateCountryCapital from './hooks/useState/UseStateCountryCapital'
import UseStateLightBulb from './hooks/useState/UseStateLightBulb'
import UseStateManageList from './hooks/useState/UseStateManageList'
import UseStateFAQ from './hooks/useState/UseStateFAQ'


function App() {
 



  return (
    <>
    {/* /hooks/useState/UseStateCountryCapital.jsx */}
    {/* <<--------<UseStateCountryCapital /> ----> first import path then return the component name------->>  */}


      {/* <Increment /> */}
      <UseStateColorPick />
      {/* <UseStateCountryCapital /> */}
      {/* <UseStateLightBulb /> */}
      <UseStateManageList  />
      <UseStateInputFiled />
      <UseStateFAQ />

    </>
  )
}

export default App
