import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { Boundary } from './components/ui.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(<Boundary><App /></Boundary>);
