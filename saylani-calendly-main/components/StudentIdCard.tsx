
import React from 'react';
import { Student } from '../types';

interface StudentIdCardProps {
    student: Student;
}

const StudentIdCard: React.FC<StudentIdCardProps> = ({ student }) => {
    const studentId = `SMIT-${Math.floor(10000 + Math.random() * 90000)}`;

    return (
        <div className="bg-white rounded-lg shadow-lg p-4 max-w-xs mx-auto border border-green-200">
            <div className="bg-green-600 text-white text-center py-2 rounded-t-md -mx-4 -mt-4 mb-4">
                <h2 className="text-xl font-bold">Student ID Card</h2>
                <p className="text-sm">Saylani Mass IT Training</p>
            </div>
            <div className="flex items-center space-x-4">
                <img
                    src={`https://picsum.photos/seed/${student.name}/100`}
                    alt="Student"
                    className="w-24 h-24 rounded-full border-4 border-green-500 object-cover"
                />
                <div>
                    <h3 className="text-lg font-semibold text-gray-800">{student.name}</h3>
                    <p className="text-gray-500 text-sm">{studentId}</p>
                </div>
            </div>
            <div className="mt-4 border-t pt-4">
                <p className="text-sm text-gray-600">
                    <span className="font-semibold">Course:</span> {student.course}
                </p>
                <p className="text-sm text-gray-600">
                    <span className="font-semibold">Contact:</span> {student.contact}
                </p>
            </div>
             <div className="mt-4 text-center">
                 <svg id="barcode" className="mx-auto"></svg>
                 {/* A simple div-based barcode placeholder */}
                 <div className="flex justify-center space-x-px h-12 mt-2" aria-label="Barcode">
                    <div className="w-0.5 bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-0.5 bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-0.5 bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-0.5 bg-black"></div>
                    <div className="w-0.5 bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-0.5 bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-0.5 bg-black"></div>
                    <div className="w-px bg-black"></div>
                    <div className="w-0.5 bg-black"></div>
                 </div>
            </div>
        </div>
    );
};

export default StudentIdCard;
