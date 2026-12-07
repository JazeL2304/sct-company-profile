import React from 'react'
import ReactDOM from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import App from './App.jsx'
import './index.css'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
// HP: jangan refresh saat address bar muncul/hilang (penyebab pin melompat)
ScrollTrigger.config({ ignoreMobileResize: true })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
