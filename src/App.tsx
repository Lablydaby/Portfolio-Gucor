import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Shell } from './v3/Layout';
import Home from './v3/Home';
import CaseStudyPage from './v3/CaseStudyPage';
import './v3/v3.css';

// Portfolio v3. The previous layout is kept in ./AppV2.tsx.
const App: React.FC = () => (
  <Shell>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/case-study/:slug" element={<CaseStudyPage />} />
      <Route path="*" element={<Home />} />
    </Routes>
  </Shell>
);

export default App;
