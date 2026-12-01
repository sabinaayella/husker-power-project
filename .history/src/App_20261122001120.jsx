import './App.css';
import background from './assets/background/kitchen-table.PNG';
import bowl from './assets/food/bowl.PNG';
import notepad from './assets/scrapbook/notepad.PNG';
import decorations from './assets/decorations/decorations.PNG';
import P from './assets/letters/P.PNG';
import O from './assets/letters/O.PNG';
import W from './assets/letters/W.PNG';
import E from './assets/letters/E.PNG';
import R from './assets/letters/R.PNG';
import confirmButton from '.assets/scrapbook/confirm_button.PNG';


function App() {
  return (
    <div className="kitchen-table"
      style={{ backgroundImage: `url(${background})`}}>
      
      <img
        src={bowl}
        alt = "A bowl of alphabet soup"
        className = "bowl"
      />

      <img
        src={notepad}
        alt = "Recipe card"
        className = "notepad"
      />

      <img
        src={confirmButton}
        alt = "Confirm button"
        className = "confirmButton"
      />

      <img
        src={decorations}
        alt = "decoration"
        className = "decoration"
      />

      <img
        src={P}
        alt = "letter P"
        className = "letter_P"
      />

      <img
        src={O}
        alt = "letter O"
        className = "letter_O"
      />

      <img
        src={W}
        alt = "letter W"
        className = "letter_W"
      />

      <img
        src={E}
        alt = "letter E"
        className = "letter_E"
      />

      <img
        src={R}
        alt = "letter R"
        className = "letter_R"
      />

    </div>
  )
}

export default App
