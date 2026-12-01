import { useState } from 'react'
import background from 'src/assets/background/kitchen-table.png';
import bowl from 'src/assets/food/bowl.png';
import p from 'src/assets/letters/P.PNG';
import o from 'src/assets/letters/O.PNG';
import w from 'src/assets/letters/W.PNG';
import e from 'src/assets/letters/E.PNG';
import r from 'src/assets/letters/R.PNG';
import notepad from 'src/assets/scrapbook/notepad.PNG';
import confirmButton from 'src/assets/scrapbook/confirm_button.PNG';
import decorations from 'src/assets/decorations/decorations.PNG';
import './App.css'

function App() {
  return (
    <div className="kitchen-table"
      style={{ backgroundImage: `url(${background})` }}>
      
      <img src={bowl} alt="A bowl of alphabet soup" className="soup" />

      <img src={notepad} alt="Recipe card" className="recipe-card" />

      <img src={decorations} alt="decoration" className="decoration" />

    </div>
  )
}

export default App
