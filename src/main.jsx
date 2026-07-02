import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h2 className='bg-blue-700'>hello</h2>
  </StrictMode>,
)
