// src/components/Footer.jsx
import React from "react";
import FooterBg from "../assets/footerbg.png"; // replace with your actual background image

function Footer() {
    return (
        <footer className="relative w-full">
            {/* Background with gradients */}
            <div
                className="absolute inset-0 w-full h-[500px]"
                style={{
                    backgroundImage: `linear-gradient(to bottom, white, #6089FF, #003EEE), url(${FooterBg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundBlendMode: "overlay",
                }}
            ></div>

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row justify-between text-white pt-50">
                {/* Left Side */}
                <div className="max-w-lg">
                    <h2 className="text-[60px] font-bold leading-tight "
                        style={{ transform: "scaleY(1.2)" }}>
                        <span className="block">TANJIL</span>
                        <span className="block">AHMED</span>
                    </h2>
                    <p className="mt-4 text-base leading-relaxed">
                        An entrepreneur and connector navigating the world of marine logistics to build lasting opportunities.
                    </p>
                </div>

                {/* Right Side */}
                <div className="mt-10 md:mt-0 flex flex-col items-start">
                    <ul className="space-y-3 text-lg font-medium">
                        <li className="hover:text-gray-200 cursor-pointer">My Story</li>
                        <li className="hover:text-gray-200 cursor-pointer">Blog</li>
                        <li className="hover:text-gray-200 cursor-pointer">Events</li>
                        <li className="hover:text-gray-200 cursor-pointer">Contact</li>
                    </ul>

                    {/* Copyright */}
                    <p className="mt-8 text-sm text-gray-200">
                        Copyright © 2025 Tanjil Hasan. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
