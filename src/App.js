import React from 'react';
import './App.css';
import './Square.css';
import User from './User';
import Collage from './Collage'
import ShowHide from './ShowHide'
import InputBox from './InputBox'
import BackgroundColor from './BackgroundColor'
import PasswordShowHide from './PasswordShowHide'
import SetCount from './SetCount'
import ShowText from './ShowText' 
import Textbox from './Textbox'
import BgColor from './BgColor'
import LightOnOff from './LightOnOff'
import Login from './Login'
import  product from './product'
function App() {
  // let collageName=['DDU','BVM','GSET','GEC','DDD'];
  // let userObject={
  //   name:"Krishna",
  //   age:23,
  //   email:"krishna@test.com"
  // }
 
  //  let userObject2={ 
  //   name:"Vamshi",
  //   age:24,
  //   email:"vamshi@test.com"
  // }
  // let collage=["DDU","BVM","GSET","GEC","DDD"]
  return (
    <div>
 
    
         <SetCount/>
         <br/>
         <br/>
         <br/>
         <ShowText/>
         <br/>
         <br/>
         <br/>
         <Textbox/>
         <br/>
         <br/>
         <br/>
         <BgColor/>
      
         <LightOnOff/>
          <br/>
         <br/>
         <Login/>
     
         <product/>
    </div>
  );
}

export default App;