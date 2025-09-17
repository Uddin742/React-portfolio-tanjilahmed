// src/components/Header.jsx
import React from "react";
import { ArrowUpRight } from "lucide-react"; // arrow icon

function Header() {
    return (
        <header className="bg-[#003EEE] text-white font-sans">
            <nav className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
                {/* Left Side */}
                <div className="text-lg font-semibold flex items-center">
                    <span className="mr-1">*</span>
                    TANJIL AHMED
                </div>

                {/* Middle Nav */}
                <ul className="flex space-x-8 text-base font-medium">
                    <li className="cursor-pointer hover:underline">HOME</li>
                    <li className="cursor-pointer hover:underline">MY STORY</li>
                    <li className="cursor-pointer hover:underline">BLOG</li>
                    <li className="cursor-pointer hover:underline">EVENT</li>
                </ul>

                {/* Right Side */}
                <div className="flex items-center space-x-3 cursor-pointer">
                    <span className="text-base font-medium">GET IN TOUCH</span>
                    <div className="w-8 h-8 flex items-center justify-center rounded-full border border-white">
                        <ArrowUpRight size={18} />
                    </div>
                </div>
            </nav>
        </header>
    );
}

export default Header;
