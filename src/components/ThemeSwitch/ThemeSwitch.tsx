import { useTheme } from '../../context/ThemeContext';
import Sun from '../Sun/Sun';
import Moon from '../Moon/Moon';
import './themeSwitcher.css';

export default function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-switcher"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      {theme === 'light' ? <Moon /> : <Sun />}
    </button>
  );
}
