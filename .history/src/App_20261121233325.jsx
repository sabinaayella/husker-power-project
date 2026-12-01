import { useState } from 'react'
import background from './assets/background/kitchen-table.png';
import bowl from './assets/bowl.png';
import p from './assets/letters/P.PNG';
import o from './assets/letters/O.PNG';
import w from './assets/letters/W.PNG';
import e from './assets/letters/E.PNG';
import r from './assets/letters/R.PNG';
import notepad from './assets/scrapbook/notepad.PNG';
import confirmButton from './assets/scrapbook/confirm_button.PNG';
import decorations from './assets/decorations/decorations.PNG';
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
