
import React from 'react';

interface HomePageProps {
    setActivePage: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({setActivePage}) => {
    return (
        <div className="container mx-auto px-6 py-16">
            <div className="text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
                    Serving Humanity with <span className="text-green-600">Compassion</span>
                </h1>
                <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
                    Saylani Welfare Trust is a leading non-profit organization committed to providing essential services in healthcare, education, and social welfare to uplift communities.
                </p>
                <div className="mt-8 flex justify-center gap-4">
                    <button onClick={() => setActivePage('IT Training')} className="bg-green-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-700 transition duration-300 transform hover:scale-105">
                        Start Learning
                    </button>
                    <a 
                      href="https://www.saylaniwelfare.com/en/donate" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-white text-green-600 border-2 border-green-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-green-50 transition duration-300"
                    >
                        Donate Now
                    </a>
                </div>
            </div>

            <div className="mt-24 grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Core Initiatives</h2>
                    <p className="text-gray-600 mb-6">
                        From feeding the hungry to empowering youth with tech skills, our programs are designed to create lasting impact.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start space-x-4">
                            <div className="bg-green-100 text-green-600 p-3 rounded-full">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.28-1.25-1-1.65M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.28-1.25 1-1.65M9 9l3 3m0 0l3-3m-3 3V3"></path></svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Saylani Roti Bank</h3>
                                <p className="text-gray-500">Providing millions of free meals annually to combat hunger and ensure no one sleeps on an empty stomach.</p>
                            </div>
                        </div>
                         <div className="flex items-start space-x-4">
                            <div className="bg-green-100 text-green-600 p-3 rounded-full">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Mass IT Training</h3>
                                <p className="text-gray-500">Equipping the youth with in-demand tech skills to foster innovation and create employment opportunities.</p>
                            </div>
                        </div>
                    </div>
                </div>
                 <div className="order-1 md:order-2">
                    <img src="https://picsum.photos/seed/saylani-welfare/600/400" alt="Saylani volunteers" className="rounded-2xl shadow-xl w-full h-full object-cover"/>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
