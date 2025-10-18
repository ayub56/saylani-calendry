
import React from 'react';
import { Course } from './types';

const WebDevIcon = () => <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>;
const AIIcon = () => <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
const GraphicDesignIcon = () => <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" /></svg>;


export const COURSES: Course[] = [
    {
        id: 'web',
        title: 'Web & Mobile App Development',
        description: 'Master front-end and back-end technologies to build modern, responsive websites and mobile applications.',
        icon: <WebDevIcon />,
    },
    {
        id: 'ai',
        title: 'AI & Chatbot Development',
        description: 'Dive into the world of Artificial Intelligence, Machine Learning, and build intelligent chatbots.',
        icon: <AIIcon />,
    },
    {
        id: 'design',
        title: 'Graphic Design & Video Editing',
        description: 'Unleash your creativity using industry-standard tools for stunning visuals and professional video content.',
        icon: <GraphicDesignIcon />,
    }
];
