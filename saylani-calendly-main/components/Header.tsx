
import React from 'react';

interface HeaderProps {
    activePage: string;
    setActivePage: (page: string) => void;
}

const Logo: React.FC = () => (
    <div className="flex items-center space-x-2">
        <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 6v-1m0-1V4m0 2.01V6m0-1.01V5m0 6.01V11m0-1.01V10m0 2.01V12m0-1.01V11m0 4.01V15m0-1.01V14m0 2.01V16m0-1.01V15M12 21a9 9 0 110-18 9 9 0 010 18z" /></svg>
        <span className="text-2xl font-bold text-gray-800">Saylani Welfare</span>
    </div>
);


const Header: React.FC<HeaderProps> = ({ activePage, setActivePage }) => {
    const navLinks = ['Home', 'Roti Bank', 'IT Training'];

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div onClick={() => setActivePage('Home')} className="cursor-pointer">
                    <Logo />
                </div>
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => (
                        <button
                            key={link}
                            onClick={() => setActivePage(link)}
                            className={`text-gray-600 hover:text-green-600 transition duration-300 font-medium ${activePage === link ? 'text-green-600 border-b-2 border-green-600' : ''}`}
                        >
                            {link}
                        </button>
                    ))}
                </div>
                <a 
                  href="https://www.saylaniwelfare.com/en/donate" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hidden md:block bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition duration-300 transform hover:scale-105 shadow-lg"
                >
                    Donate Now
                </a>
                 <div className="md:hidden">
                    {/* Mobile menu button can be added here */}
                </div>
            </nav>
        </header>
    );
};

export default Header;
