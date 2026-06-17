import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

// I will find the root div from index.html.
const rootElement = document.getElementById('root');

// I will create a React root.
const root = createRoot(rootElement);

// I will render the App component into the root div.
root.render(<App />);
