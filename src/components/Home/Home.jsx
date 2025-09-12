import React from 'react';
import { Outlet } from 'react-router';
import About from '../About/About';
import Contact from '../Contact/Contact';
import Header from '../Header/Header';

const Home = () => {
  return (
    <div>
      <h2>This is the home component.</h2> 
      <Header/>     
      <Outlet></Outlet>
    </div>
  );
};

export default Home;
