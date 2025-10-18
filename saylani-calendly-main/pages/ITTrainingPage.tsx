
import React from 'react';
import { COURSES } from '../constants';

const CourseCard: React.FC<{ course: typeof COURSES[0] }> = ({ course }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
        <div className="p-6 bg-green-600 flex justify-center items-center h-24">
            {course.icon}
        </div>
        <div className="p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
            <p className="text-gray-600">{course.description}</p>
        </div>
    </div>
);


const ITTrainingPage: React.FC = () => {
    return (
        <div className="bg-gray-50 py-16">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800">Saylani Mass IT Training Program</h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Empowering the youth with cutting-edge technical skills to build a brighter future for Pakistan and the world. Our courses are designed to meet industry demands and foster innovation.
                    </p>
                </div>
                
                <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {COURSES.map(course => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>

                <div className="mt-20 text-center bg-white p-10 rounded-xl shadow-lg border">
                     <h2 className="text-3xl font-bold text-gray-800 mb-4">Ready to Start Your Tech Journey?</h2>
                     <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                        Register now through our chatbot assistant to get your student ID and begin the admission process. Our team will guide you through the next steps.
                     </p>
                     <button className="bg-green-600 text-white px-10 py-4 rounded-full text-xl font-semibold hover:bg-green-700 transition duration-300 transform hover:scale-105">
                        Register via Chatbot
                    </button>
                    <p className="text-sm mt-4 text-gray-500">
                        Click the chat icon at the bottom-right of your screen to begin.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ITTrainingPage;
