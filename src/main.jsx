/**
=========================================================
* Material Tailwind Kit React - v2.1.0
=========================================================
* Product Page: https://www.creative-tim.com/product/material-tailwind-dashboard-react
* Copyright 2023 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/material-tailwind-dashboard-react/blob/main/LICENSE.md)
* Coded by Creative Tim
=========================================================
* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@material-tailwind/react';
import '../public/css/tailwind.css';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Toaster } from 'react-hot-toast';

import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <ThemeProvider>
          <>
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  fontWeight: 'semibold',
                  fontFamily: 'inherit',
                  borderRadius: '8px',
                  fontSize: '1.1rem',
                  padding: '1rem',
                  boxShadow: '0 4px 14px 0 rgba(0,0,0,0.10)',
                },
              }}
            />
            <App />
          </>
        </ThemeProvider>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
