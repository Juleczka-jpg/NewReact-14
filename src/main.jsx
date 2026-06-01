import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ContactForm from './ContactForm.jsx'
import LoginForm from './LoginForm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
        <ContactForm />
        <LoginForm />
  </StrictMode>,
)
