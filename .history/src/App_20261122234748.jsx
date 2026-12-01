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
  };

  const letters = [
    { id: 'P', top: '46%', left: '32%', color: '#ffd95b', rotation: -12 },
    { id: 'O', top: '43%', left: '40.5%', color: '#ffd95b', rotation: 8 },
    { id: 'W', top: '56%', left: '36%', color: '#ffd95b', rotation: -4 },
    { id: 'E', top: '57%', left: '45%', color: '#ffd95b', rotation: 14 },
    { id: 'R', top: '46%', left: '49%', color: '#ffd95b', rotation: -8 },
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
            style={{
              top: letter.top,
              left: letter.left,
              color: letter.color,
              '--letter-rotation': `${letter.rotation}deg`,
            }}
            onClick={() => setSelectedLetter(letter.id)}
          >
            {letter.id}

          </button>
        ))}

        <div className="notepad-text">
          {!selectedLetter ? (
            <div className="welcome-text">
              <h2>Welcome!</h2>
              <p>
                Click on a letter in the alphabet soup to explore
                the different dimensions of Husker Student POWER.
              </p>
            </div>
          ) : (
            <div className="letter-info">
              <h2>{letterInfo[selectedLetter].title}</h2>
              <p>{letterInfo[selectedLetter].description}</p>
            </div>
          )}
        </div>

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
