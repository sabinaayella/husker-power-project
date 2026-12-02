import './App.css';
import { useState } from 'react';
import background from './assets/background/kitchen-table.PNG';
import bowl from './assets/food/bowl.PNG';
import notepad from './assets/scrapbook/notepad.PNG';
import decorations from './assets/decorations/decorations.PNG';
import confirmButton from './assets/scrapbook/confirm_button.PNG';

function App() {
  const [selectedLetter, setSelectedLetter] = useState(null);

//   Ownership: What is one challenge you faced this semester? How did you overcome it?
// Wellbeing: What is the one most important lesson have you learned your first semester? How can you use that lesson in your future?
// Engagement: What is one way have you gotten involved in opportunities on campus and what is one way you want to get involved in the future?
// Relationships: What is the one most important relationship have you developed this semester? How has it impacted your first semester?
// Which dimension of Husker Student POWER (Purpose, Ownership, Wellbeing, Engagement, Relationships) resonated the most with you? Why?

  const letterInfo = {
    P: { title: 'P', description: 'What is one goal you have for next semester? How do you plan to work toward this goal?'
                                  + '\n\n One goal I have for the next semester is to stay on top of my studying.'
                                  + ' This first semester, I have let myself get away from focusing on my academics'
                                  + ' and towards leisure instead. I found myself doing anything to avoid studying'
                                  + ' such as doom scrolling or watching movies. For the next semester, I plan to'
                                  + ' set strict goals for myself such as studying for an hour for each credit hour'
                                  + ' per class (which I heard is a good strategy). I plan to keep up with this by'
                                  + ' implementing a blocking system into my future schedule.' },

    O: { title: 'O', description: 'What is one challenge you faced this semester? How did you overcome it?'
                                  + '\n\n One challenge I have faced this semester is initiating and staying task.'
                                  + ' Before coming to college, I feel that I was fairly motivated and would do well when it came'
                                  + ' to focusing on finishing an assignment or project. Lately, however, I have been too eager to get'
                                  + ' that dopamine rush before I do anything productive. While I have not completely overcome it, I have'
                                  + ' been working towards making it less of a problem than it is. I have been giving myself a set amount of'
                                  + ' time for each subject I want to work on and blocking out times in my day for entertainment or studying.' },

    W: { title: 'W', description: 'What is the one most important lesson have you learned your first semester? How can you use that lesson in your future?'
                                  + '\n\n One of the most important lessons I learned this semester is that it is okay to feel discouraged.'
                                  + ' Though I am not far from home at all, I have found myself missing my family and friends, feeling lonely. I have also become'
                                  + ' increasingly less attentive to my academics and have let my grades slip as a result of some mental health struggles. However,'
                                  + ' I have been told that it is normal for freshman to experience such cases in their first semester as they are still getting use to'
                                  + ' the life. I plan to use this lesson in the future by reminding myself to calm down and go at my own pace. That I do not need to'
                                  + ' know exactly what I am doing yet but I can still try.' },

    E: { title: 'E', description: 'What is one way have you gotten involved in opportunities on campus and what is one way you want to get involved in the future?'
                                  + '\n\n One way I have gotten involved in opportunities on campus is through organizations. I have joined'
                                  + ' Aerospace, Afrikan People’s Union, and Society of Women Engineers. I joined the latter two organizations for social reasons'
                                  + ' as I am African-American and a woman in the College of Engineering. As for Aerospace, I joined it as a technical club where'
                                  + ' I can use coding. However, I have not found it to be very fulfilling so I hope to find a more satisfying organization to join.' },

    R: { title: 'R', description: 'What is the one most important relationship have you developed this semester? How has it impacted your first semester?'
                                  + '\n\n The most important relationships I have developed this semester is with my friends. Being in the Raikes'
                                  + ' School, I am surrounded by likeminded peers so making friends with them comes naturally. As a result, I have been having lunch,'
                                  + ' studying, or hanging out with them for days on end. These relationships have made my first semester so much more enjoyable now'
                                  + ' that I have people I look forward to spending time with.'
                                  
                                  + '\n\n Which dimension of Husker Student POWER resonated the most with you? Why?'
                                  + ' \n\n This dimension is also the one that resonates with me the most because who you'
                                  + ' interact with influences you who you are. My friends have encouraged me to come out of'
                                  + ' my comfort zone through their qualities. As a result, I have open up to people that I'
                                  + ' had never thought of befriending before. I have really enjoyed this semester thanks to them.' },
                              
  };

  const letters = [
    { id: 'P', top: '46%', left: '32%', color: '#F4A6A6', rotation: -12 },
    { id: 'O', top: '43%', left: '40.5%', color: '#eccf73', rotation: 8 },
    { id: 'W', top: '56%', left: '36%', color: '#A8C9A0', rotation: -4 },
    { id: 'E', top: '57%', left: '45%', color: '#A9C7E8', rotation: 14 },
    { id: 'R', top: '46%', left: '49%', color: '#C5AFE0', rotation: -8 },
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
              <h2 style={{
                color: letters.find(letter => letter.id === selectedLetter).color
              }}>
                {letterInfo[selectedLetter].title}
              </h2>
              <p style={{
                color: letters.find(letter => letter.id === selectedLetter).color
              }}
              >{letterInfo[selectedLetter].description}</p>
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
