'use client';
import React from "react";
import ReactDOM from "react-dom";

export default function Modal({ isOpen, onClose, children }) {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-opacity-50 backdrop-blur-sm">
            <div className="relative bg-gray-800 text-white p-6 rounded-lg shadow-lg w-full max-w-md">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white"
                >
                    ✕
                </button>
                {children}
            </div>
        </div>,
        document.body // Render the modal at the root of the DOM
    );
}
