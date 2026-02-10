import { useState } from "react";
import "../styles/Badge.css"
import { InputCount } from "./InputComponent";

interface BadgeProps {

        title: string;
        description?: string;
        buttonText: string;
        onButtonClick: (count: number) => void;
        variant?: 'info' | 'success' | 'warning' | 'error';
        
    }

export  const ApiCallComponent: React.FC<BadgeProps> = ({
  title,
  description,
  buttonText,
  onButtonClick,
  variant = 'info',

}) => {

  const[jokesCount, setJokesCount] = useState<number> (1);
  const handleButtonClick = () => {
    onButtonClick(jokesCount)
  }

  return (
    <div className={`badge badge--${variant}`}>
      <div className="badge-content">
        <h3 className="badge-title">{title}</h3>
        {description && <p className="badge-description">{description}</p>}

        <InputCount
         value={jokesCount}
         onChange={setJokesCount}
        />
      <div className="badge-actions">
        <button
          className="badge-button"
          onClick={handleButtonClick}
          type="button"
        >
          {buttonText}
        </button>
      </div>
    </div>
    </div>
  );
};