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

  const letters = [
    { id: 'P', image: P, top: '40%', left: '35%' },
    { id: 'O', image: O, top: '35%', left: '45%' },
    { id: 'W', image: W, top: '40%', left: '55%' },
    { id: 'E', image: E, top: '50%', left: '45%' },
    { id: 'R', image: R, top: '55%', left: '55%' },
  ];

  return (
    <div className="page">
      <div
        className="kitchen-table"
        style={{ backgroundImage: `url(${background})` }}
      >
        <img src={bowl} alt="A bowl of alphabet soup" className="bowl" />

        {letters.map((letter) => (
          <button
            key={letter.id}
            className="letter-button"
            style={{ top: letter.top, left: letter.left }}
            onClick={() => setSelectedLetter(letter.id)}
            aria-label={`Open letter ${letter.id}`}
          >
            <img src={letter.image} alt="" />
          </button>
        ))}

        <img src={decorations} alt="" className="decoration" />

        <img src={notepad} alt="Recipe card" className="notepad" />

        {selectedLetter && (
          <div className="notepad-text">
            <h2>{letterInfo[selectedLetter].title}</h2>
            <p>{letterInfo[selectedLetter].description}</p>

            <button
              className="confirm-button"
              onClick={() => setSelectedLetter(null)}
              aria-label="Confirm and close"
            >
              <img src={confirmButton} alt="" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
