import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast'
import { Provider } from "react-redux";
import { PersistGate } from 'redux-persist/integration/react';
import AutorenewIcon from '@mui/icons-material/Autorenew';
import store, { persistor } from './reduxStore/store.ts'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={<AutorenewIcon />} persistor={persistor}>
        <BrowserRouter>
          <Toaster position="top-right" />
          <App />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </StrictMode >
)
