import './searchInput.css';

export interface InputProps {
  readonly value: string;
  readonly autoComplete?: string;
  readonly onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  readonly error?: string;
}

export default function SearchInput({ value, autoComplete, onChange, error }: InputProps) {
  return (
    <div className="search-input">
      <label htmlFor="search-input" className="search-input__label">
        Search city
      </label>
      <input
        type="search"
        className="search-input__input"
        id="search-input"
        name="search-input"
        value={value}
        placeholder="Enter city name"
        autoComplete={autoComplete}
        onChange={onChange}
      />
      <p className="search-input__error">{error}</p>
    </div>
  );
}
