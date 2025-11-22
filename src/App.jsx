import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "./App.css";
import QuoteBoxModule from "./QuoteBoxModule";
import QuoteBoxStyled from "./QuoteBoxStyled";





  
    function QuoteBox() { 

 return ( 

   <div className="quote-box"> 

     <p className="quote-text">"The only limit to our realization of tomorrow is our doubts of today."</p> 

     <p className="quote-author">- Franklin D. Roosevelt</p> 

   </div> 

 ); 

} 
function App() {
  return (
    <div>
      <QuoteBox />
      <QuoteBoxModule/>
      <QuoteBoxStyled/>
    </div>
  );
}

export default App;
 


