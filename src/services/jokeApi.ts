import axios, {AxiosError} from "axios"
import type { Joke } from "../types/api";

const API_URL = "https://official-joke-api.appspot.com";

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }


});

export const jokeApi = {

    async getRandomJokes(count: number = 5) : Promise<Joke[]>{

        try{
             console.log(`Запрос по адресу: ${API_URL}/jokes/random/${count}`); // Для отладки

             const response = await api.get<Joke[]>(`/jokes/random/${count}`);
             return response.data

        }

        catch (error) {
           if(axios.isAxiosError(error)) {
            const axiosError = error as AxiosError;
            throw {
                message: this.getErrorMessage,
                statusCode: axiosError.response?.status,
                isError: true
            };
           }

           throw {
            message: 'Неизвестная ошибка',
            isError: true
           };

        }

    },

    getErrorMessage(error: AxiosError): string {
    if (error.response) {
      switch (error.response.status) {
        case 404:
          return 'Данный тип шуток не найден';
        case 429:
          return 'Слишком много запросов. Попробуйте позже';
        case 500:
          return 'Ошибка сервера API';
        default:
          return `Ошибка ${error.response.status}: ${error.message}`;
      }
    }
    if (error.request) {
      return 'Нет ответа от сервера. Проверьте подключение к интернету';
    }
    return error.message || 'Неизвестная ошибка';
  }
};
    


