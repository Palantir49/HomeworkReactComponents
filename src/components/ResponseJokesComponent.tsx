import type React from "react";
import type { Joke } from "../types/api";
import "../styles/ResponseJokes.css"

interface JokeDisplayProps {
    jokes: Joke[]
}

export const ResponseJokesComponent: React.FC<JokeDisplayProps> = ({jokes}) => {

    if(jokes.length === 0) {

        return (
            <div className = "emptyState">
                <h3>Пока нет шуток</h3>
        <p>Нажмите кнопку "Загрузить шутки", чтобы получить порцию юмора!</p>

            </div>
        )
    }

     return (
    <div className="jokesContainer">
      <div className="headerSection">
        <h2 className="sectionTitle">
          Загруженные шутки 
          <span className="counter">({jokes.length})</span>
        </h2>
      </div>
      
      <div className="jokesGrid">
        {jokes.map((joke, index) => (
          <div key={joke.id || index} className="jokeCard">
            <div className="cardHeader">
              <span className="jokeType">
                {joke.type || 'general'}
              </span>
              <span className="jokeNumber">
                #{index + 1}
              </span>
            </div>
            
            <div className="cardContent">
              <p className="setup">{joke.setup}</p>
              <div className="punchlineContainer">
                <p className="punchline">{joke.punchline}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

}