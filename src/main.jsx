import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router/dom";
import { router } from './Router/Router.jsx';
import 'aos/dist/aos.css';
import Aos from 'aos';
import AuthProvider from './context/AuthContext/AuthProvider.jsx';

Aos.init({
  once: true,
  duration: 700,
  easing: "ease-out-cubic",
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='font-urbanist max-w-11/12 mx-auto'>
      <AuthProvider>
        <RouterProvider router={router} />,

      </AuthProvider>
    </div>
  </StrictMode>,
)
