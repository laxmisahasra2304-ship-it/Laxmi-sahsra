import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ... from "./ui.jsx";
import './index.css';
import { Button } from "./ui.jsx";
createRoot(document.getElementById('root')).render(<Boundary><App /></Boundary>);
