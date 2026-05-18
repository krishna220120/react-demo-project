import React from 'react';
import './App.css';
import "./Square.css";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import About from './About';
import Contact from './Contact';
import Home from './Home';
import Krishna from './Krishna';
import Webpage from './Webpage';
import Button from './Button';
import Profile from './Profile';
import Square from './Square';
import Header from './Header';
import Counter from './CounterApp';
import InputName from './InputName';
import LikeButton from './LikeButton';

function App() {


    return (





        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/home" element={<Home />} />
                <Route path="/krishna" element={<Krishna />} />
                <Route path="/webpage" element={<Webpage />} />
                <Route path="/button" element={<Button />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/square" element={<Square />} />
                <Route path="/counterapp" element={<Counter />} />
                <Route path="/inputname" element={<InputName />} />
                <Route path="/likebutton" element={<LikeButton />} />


            </Routes>
        </Router>
    );
}

export default App;
