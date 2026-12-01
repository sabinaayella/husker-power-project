import './App.css';
import { useState } from 'react';
import background from './assets/background/kitchen-table.PNG';
import bowl from './assets/food/bowl.PNG';
import notepad from './assets/scrapbook/notepad.PNG';
import decorations from './assets/decorations/decorations.PNG';
import P from './assets/letters/P.PNG';
import O from './assets/letters/O.PNG';
import W from './assets/letters/W.PNG';
import E from './assets/letters/E.PNG';
import R from './assets/letters/R.PNG';
import confirmButton from './assets/scrapbook/confirm_button.PNG';


function App() {
  const [selectedLetter, setSelectedLetter] = useState(null);

  const letterInfo = {
    P: { title: 'P', description: 'Put your information about P here!' },
    O: { title: 'O', description: 'Put your information about O here!' },
    W: { title: 'W', description: 'Put your information about W here!' },
    E: { title: 'E', description: 'Put your information about E here!' },
    R: { title: 'R', description: 'Put your information about R here!' },
  };

  return (
    <div className = "page" >
      <div className="kitchen-table"
        style={{ backgroundImage: `url(${background})`}}>

        <img src={bowl} alt = "A bowl of alphabet soup" className = "bowl" />

        <img src={notepad} alt = "Recipe card" className = "notepad" />

        <img src={confirmButton} alt = "Confirm button" className = "confirmButton" />

        <img src={decorations} alt = "decoration" className = "decoration" />

        {/* <img src={P} alt = "letter P" className = "letter" /> */}

        {/* <img src={O} alt = "letter O" className = "letter" />

        <img src={W} alt = "letter W" className = "letter" />

        <img src={E} alt = "letter E" className = "letter" />

        <img src={R} alt = "letter R" className = "letter" /> */}

        <button className="letter_P" onClick={() => setSelectedLetter('P')} >
          <img src={P} alt="Letter P" />
        </button>

        <button className="letter_O" onClick={() => setSelectedLetter('O')} >
          <img src={O} alt="Letter O" />
        </button>

        <button className="letter_W" onClick={() => setSelectedLetter('W')} >
          <img src={W} alt="Letter W" />
        </button>

        <button className="letter_E" onClick={() => setSelectedLetter('E')} >
          <img src={W} alt="Letter E" />
        </button>

        <button className="letter_R" onClick={() => setSelectedLetter('R')} >
          <img src={W} alt="Letter R" />
        </button>

        {selectedLetter && (
          <div className="letter-popup">
            <h2>{letterInfo[selectedLetter].title}</h2>

            <p>{letterInfo[selectedLetter].description}</p>

            <button
              className="confirmButton"
              onClick={() => setSelectedLetter(null)}
            >
              <img src={confirmButton} alt="Confirm" />
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
