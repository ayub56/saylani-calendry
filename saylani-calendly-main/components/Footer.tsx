import React, { useState } from 'react';
import { MailIcon, PhoneIcon } from './Icons';

const Footer: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Contact Form Submission:", { name, email, message });

        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);

        setName('');
        setEmail('');
        setMessage('');
    };

    return (
        <footer className="bg-gray-800 text-white">
            <div className="container mx-auto px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* About & Contact Info Section */}
                    <div className="lg:col-span-2">
                        <h3 className="text-xl font-bold mb-4 text-green-400">Saylani Welfare Trust</h3>
                        <p className="text-gray-400 mb-6">
                            A leading non-profit organization dedicated to serving humanity with compassion and integrity.
                        </p>
                        <ul className="space-y-3 text-gray-400">
                             <li className="flex items-center space-x-3">
                                <PhoneIcon className="w-5 h-5 text-green-400" />
                                <span>(111-729-526)</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <MailIcon className="w-5 h-5 text-green-400" />
                                <span>info@saylaniwelfare.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Appointments Section */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-green-400">Appointments</h3>
                         <p className="text-gray-400 mb-4">
                            Schedule a meeting with our team for collaborations or inquiries.
                        </p>
                        <a
                            href="https://calendly.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition duration-300"
                        >
                            Schedule with Calendly
                        </a>
                    </div>

                    {/* Contact Form Section */}
                    <div className="md:col-span-2 lg:col-span-2">
                        <h3 className="text-xl font-bold mb-4 text-green-400">Get in Touch</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <div className="flex-1">
                                    <label htmlFor="footer-name" className="sr-only">Name</label>
                                    <input
                                        type="text"
                                        id="footer-name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Your Name"
                                        required
                                        className="w-full bg-gray-700 text-white px-4 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label htmlFor="footer-email" className="sr-only">Email</label>
                                    <input
                                        type="email"
                                        id="footer-email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your Email"
                                        required
                                        className="w-full bg-gray-700 text-white px-4 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="footer-message" className="sr-only">Message</label>
                                <textarea
                                    id="footer-message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Your Message"
                                    rows={3}
                                    required
                                    className="w-full bg-gray-700 text-white px-4 py-2 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                                disabled={submitted}
                            >
                                {submitted ? 'Message Sent!' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-6 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Saylani Welfare Trust. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;