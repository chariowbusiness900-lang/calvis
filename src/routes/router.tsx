import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/layout/Layout';
import HomePage from '../pages/HomePage';
import PrivacyPage from '../pages/PrivacyPage';
import TermsPage from '../pages/TermsPage';
import LegalPage from '../pages/LegalPage';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/confidentialite', element: <PrivacyPage /> },
      { path: '/conditions', element: <TermsPage /> },
      { path: '/mentions-legales', element: <LegalPage /> },
    ],
  },
]);
