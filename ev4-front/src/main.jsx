import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './components/App.jsx'
/* Importar bs5 */
import 'bootstrap/dist/css/bootstrap.min.css';
/* Importar iconos */
import 'bootstrap-icons/font/bootstrap-icons.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
