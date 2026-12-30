import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { FirebaseAppProvider } from 'reactfire';
import { firebaseConfig } from './config/firebase.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FirebaseAppProvider 
      firebaseConfig={firebaseConfig}
    >


    </FirebaseAppProvider>
    <App />
  </StrictMode>,
)
