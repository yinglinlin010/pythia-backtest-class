import {createRoot} from 'react-dom/client';
import {BacktestStudio} from './BacktestStudio';
import './style.css';
const api=import.meta.env.VITE_API_URL||(typeof window!=='undefined'&&window.location.origin.startsWith('http')?`${window.location.origin}/api`:'http://127.0.0.1:8001/api');
createRoot(document.getElementById('root')!).render(<BacktestStudio api={api}/>);
