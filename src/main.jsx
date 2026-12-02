import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from "react-router";
import LoginPage from './pages/LoginPage.jsx'
import App from './App.jsx'
import RegisterPage from './pages/RegisterPage.jsx';
import AiPage from './pages/AiPage.jsx';
import AuthGuard from './componens/AuthGuard.jsx';
import UnauthGuard from './componens/UnauthGuard.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />

        <Route element={<AuthGuard />}>
          <Route path='/ai' element={<AiPage />} />
        </Route>

        <Route element={<UnauthGuard/>}>
          <Route path="/login" element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />
        </Route>
      </Routes>
    </BrowserRouter>,
  </StrictMode>,
)
