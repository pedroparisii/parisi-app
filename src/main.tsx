import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EmojiProvider } from 'react-apple-emojis'
import App from './App'
import { emojiData } from './emojis'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EmojiProvider data={emojiData}>
      <App />
    </EmojiProvider>
  </StrictMode>,
)
