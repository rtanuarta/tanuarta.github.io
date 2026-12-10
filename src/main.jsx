import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Projects from './Pages/Projects';
import About from './Pages/About';
import Unknown from './Pages/Unknown';
import Blog from './Pages/Blog';
import TicTacToe from './Pages/TicTacToe';

const Main = () => (
  <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/projects' element={<Projects />} />
    <Route path='/about' element={<About />} />
    <Route path='/blog' element={<Blog />} />
    <Route path='/tictactoe' element={<TicTacToe />} />
    <Route path='*' element={<Unknown />} />
  </Routes>
);

export default Main;
