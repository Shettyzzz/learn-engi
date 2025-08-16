import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import Signup from './components/Signup';
import DomainSelection from './components/DomainSelection';
import SearchPage from './components/SearchPage';
import Dashboard from './components/Dashboard';
import Loader from './components/Loader';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import Recommendations from './components/Recommendations';
import CourseDetail from './components/CourseDetail';
import FAQ from './components/FAQ';
import './App.css';


const App = () => (
  <Router>
    <Routes>
      <Route path="/" element={<Loader />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/domains" element={<DomainSelection />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/recommendations" element={<Recommendations />} />
      <Route path="/course/:id" element={<CourseDetail />} />
      <Route path="/faq" element={<FAQ />} />
    </Routes>
  </Router>
);

export default App;