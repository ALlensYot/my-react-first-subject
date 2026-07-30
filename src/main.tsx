import "@/styles/global.css";

import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "@/pages/home.tsx";
import AboutPage from "@/pages/about.tsx";
import ProjectPage from "@/pages/project.tsx";
import ContactPage from "@/pages/contact.tsx";


createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/project" element={<ProjectPage />} />
      <Route path="/contact" element={<ContactPage />} />



    </Routes>
  </BrowserRouter>,
)