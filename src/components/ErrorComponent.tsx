import "../styles/Error.css"
interface ErrorComponentProps {
  error: string;
}

export function ErrorComponent ({error}: ErrorComponentProps) 
{


    return (
        
        <div className="error-container">
            <h3>В процессе получения шуток произошла ошибка:</h3>
            <p>{error}</p>
        </div>
    )

    
} 