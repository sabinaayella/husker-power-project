import './App.css';
import { useState } from 'react';
import background from './assets/background/kitchen-table.PNG';
import bowl from './assets/food/bowl.PNG';
import notepad from './assets/scrapbook/notepad.PNG';
import decorations from './assets/decorations/decorations.PNG';
import confirmButton from './assets/scrapbook/confirm_button.PNG';

function App() {
  const [selectedLetter, setSelectedLetter] = useState(null);

  const letterInfo = {
    P: { title: 'P', description: 'Put your information about P here!' },
    O: { title: 'O', description: 'Put your information about O here!' },
    W: { title: 'W', description: 'Put your information about W here!' },
    E: { title: 'E', description: 'Put your information about E here!' },
    R: { title: 'R', description: 'Put your information about R here!' },
    A: { title: 'A', description: 'Put your information about A here!' },
  };

  const letters = [
    { id: 'P', top: '46%', left: '30%', color: '#ffd95b' },
    { id: 'O', top: '43%', left: '38%', color: '#ffd95b' },
    { id: 'W', top: '56%', left: '35%', color: '#ffd95b' },
    { id: 'E', top: '46%', left: '45%', color: '#ffd95b' },
    { id: 'R', top: '53%', left: '50%', color: '#ffd95b' },
    { id: 'A', top: '55%', left: '40%', color: '#ffd95b' },
  ];

  return (
    <div className="page">
      <div
        className="kitchen-table"
        style={{ backgroundImage: `url(${background})` }}
      >
        <img src={bowl} alt="A bowl of alphabet soup" className="bowl" />

        <img src={decorations} alt="" className="decoration" />

        <img src={notepad} alt="Recipe card" className="notepad" />

         {letters.map((letter) => (
          <button
            key={letter.id}
            className="letter-button"
            style={{ top: letter.top, left: letter.left, color: letter.color }}
            onClick={() => setSelectedLetter(letter.id)}
          >
            {letter.id}

          </button>
        ))}

        {selectedLetter && (
          <div className="notepad-text">
            <h2>{letterInfo[selectedLetter].title}</h2>
            <p>{letterInfo[selectedLetter].description}</p>
          </div>
        )}

        <button
          className="confirm-button"
          onClick={() => setSelectedLetter(null)}
          aria-label="Clear notepad"
        >
          <img src={confirmButton} alt="" />
        </button>

      </div>
    </div>
  );
}

export default App;
