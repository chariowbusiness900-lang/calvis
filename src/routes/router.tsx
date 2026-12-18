import { createBrowserRouter, Navigate } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { HomePage } from "@/pages/HomePage";
import LegalPage from "@/pages/LegalPage";
import PrivacyPage from "@/pages/PrivacyPage";
import TermsPage from "@/pages/TermsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "confidentialite", element: <PrivacyPage /> },
      { path: "conditions", element: <TermsPage /> },
      { path: "mentions-legales", element: <LegalPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
]);
