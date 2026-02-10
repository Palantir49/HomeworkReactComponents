import { useState } from 'react'
import './App.css'
import { ApiCallComponent } from './components/ApiCallComponent'
import { jokeApi } from './services/jokeApi'
import type { Joke } from "./types/api";
import { ResponseJokesComponent } from './components/ResponseJokesComponent';
import { ErrorComponent } from './components/ErrorComponent';



function App() {

  const [jokes, setJokes] = useState<Joke[]>([])
  const [error, setError] = useState<string | null>(null) 
  const handleJokes = async(count: number) => {
    
    try{
      setError(null)
      setJokes([])
      console.log('Запрашиваем ${count} шуток')
      const data = await jokeApi.getRandomJokes(count);
      if(count > 0)
      {

      setJokes(data)
      }
      else
        {
          setError("Количестов шуток должно быть положительным числом")
          console.error('Ошибка', error)
        }
      
    }

    catch (error: any){
      setError(error.message)
      console.error('Ошибка', error)
    }

  }

  return (
   <><ApiCallComponent 
   title={'Введите количестов шуток и нажмите кнопку'} 
   buttonText={'Загрузите шутки'} 
   onButtonClick={handleJokes}/>
   <ResponseJokesComponent
     jokes = {jokes}
   />
    {error && <ErrorComponent error={error} />}
   </>
   
  )
}

export default App
