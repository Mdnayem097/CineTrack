import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router/dom";
import { createBrowserRouter } from 'react-router-dom';
import './index.css'
import MainLayout from './layout/MainLayout';
import HomePage from './pages/homepage/HomePage'
import MovieSection from './components/shared/movieSection/MovieSection';
import AboutPage from './pages/aboutpage/AboutPage';
import AddMoviePage from './components/shared/AddMoviePage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        element: <HomePage></HomePage>
      },
      {
        path: '/movies',
        element: <MovieSection></MovieSection>
      },
      {
        path: '/about',
        element: <AboutPage></AboutPage>
      },
      {
        path: '/add-movie',
        element: <AddMoviePage></AddMoviePage>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
