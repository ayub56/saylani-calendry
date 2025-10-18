import React from 'react';

const StatCard: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <p className="text-4xl font-bold text-green-600">{value}</p>
        <p className="text-gray-500 mt-2">{label}</p>
    </div>
);

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => (
    <div className="py-6">
        <dt className="text-lg font-semibold text-gray-800">{question}</dt>
        <dd className="mt-2 text-gray-600">{answer}</dd>
    </div>
);

const RotiBankPage: React.FC = () => {
    const faqs = [
        {
            question: "How can I donate food items directly?",
            answer: "You can drop off non-perishable food items like flour, rice, lentils, and cooking oil at any of our designated collection centers. Please check the main Saylani Welfare website or contact us for the nearest location."
        },
        {
            question: "Are cash donations accepted?",
            answer: "Yes, cash donations are highly encouraged as they provide us with the flexibility to purchase fresh ingredients as needed and cover operational costs. You can donate securely through the 'Donate Now' buttons on our website."
        },
        {
            question: "Where are the Roti Bank meals distributed?",
            answer: "Our meals are distributed across more than 50 cities through a network of 300+ distribution points, including our canteens and mobile food vans that reach remote and underserved communities."
        },
        {
            question: "Is the food served at the Roti Bank hygienic?",
            answer: "Absolutely. We adhere to strict hygiene and quality standards in all our kitchens. Meals are prepared fresh daily by our dedicated staff and volunteers to ensure they are both nutritious and safe for consumption."
        }
    ];

    return (
        <div className="bg-white">
            <div className="relative h-80">
                <img src="https://picsum.photos/seed/roti-bank-banner/1200/400" alt="People receiving food" className="w-full h-full object-cover"/>
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <h1 className="text-5xl font-bold text-white text-center">Saylani Roti Bank</h1>
                </div>
            </div>

            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">Fighting Hunger, One Meal at a Time</h2>
                        <p className="text-gray-600 mb-4">
                            The Saylani Roti Bank is one of our flagship initiatives, dedicated to eradicating hunger by providing free, nutritious meals to the underprivileged, including daily wage earners, the homeless, and families in need.
                        </p>
                        <p className="text-gray-600">
                            Through a network of canteens, mobile food vans, and distribution points across the country, we ensure that help reaches those who need it most, with dignity and respect.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <StatCard value="125,000+" label="Meals Served Daily" />
                        <StatCard value="50+" label="Cities Covered" />
                        <StatCard value="300+" label="Distribution Points" />
                        <StatCard value="100%" label="Donor Supported" />
                    </div>
                </div>

                <div className="mt-20">
                    <div className="bg-gray-50 rounded-lg p-8 md:p-12">
                        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Frequently Asked Questions</h2>
                        <dl className="divide-y divide-gray-200">
                            {faqs.map((faq, index) => (
                                <FaqItem key={index} question={faq.question} answer={faq.answer} />
                            ))}
                        </dl>
                    </div>
                </div>

                <div className="mt-20 text-center">
                     <h2 className="text-3xl font-bold text-gray-800 mb-4">How You Can Help</h2>
                     <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                        Your contribution can make a significant difference. Whether it's a cash donation or food supplies, every bit of support helps us continue our mission.
                     </p>
                     <a 
                      href="https://www.saylaniwelfare.com/en/donate" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-green-600 text-white px-10 py-4 rounded-full text-xl font-semibold hover:bg-green-700 transition duration-300 transform hover:scale-105"
                     >
                        Donate to Roti Bank
                    </a>
                </div>
            </div>
        </div>
    );
};

export default RotiBankPage;