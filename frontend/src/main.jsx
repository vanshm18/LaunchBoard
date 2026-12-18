import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(         //create the div of index.html root element. (the id of that div element is also "root").
  <App />
)
