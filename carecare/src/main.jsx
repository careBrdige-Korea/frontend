// Import jQuery and assign it to the window object for legacy scripts
import $ from 'jquery';
window.$ = window.jQuery = $;

// Import Bootstrap JS
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <App />
)
