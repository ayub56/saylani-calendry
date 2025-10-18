
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import HomePage from './pages/HomePage';
import RotiBankPage from './pages/RotiBankPage';
import ITTrainingPage from './pages/ITTrainingPage';
import { Message } from './types';

const App: React.FC = () => {
    const [activePage, setActivePage] = useState('Home');

    return (
        <div className="bg-gray-50 min-h-screen flex flex-col">
            <Header activePage={activePage} setActivePage={setActivePage} />
            <main className="flex-grow">
                {activePage === 'Home' && <HomePage setActivePage={setActivePage}/>}
                {activePage === 'Roti Bank' && <RotiBankPage />}
                {activePage === 'IT Training' && <ITTrainingPage />}
            </main>
            <Footer />
            <Chatbot />
        </div>
    );
};

export default App;
