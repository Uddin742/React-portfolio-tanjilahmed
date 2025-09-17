// src/components/Front.jsx
import React from "react";
import frontImg from "../assets/tanjil_front_1.png"; // adjust path if needed
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6"; // for X (Twitter)

function Front() {
    return (
        <section className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#003EEE] via-[#6089FF] to-white">
            {/* Back Layer: Huge TANJIL */}
            <div className="absolute inset-0 top-[-5%] flex items-center justify-center z-0">
                <h1
                    className="w-full text-center font-extrabold text-[27vw] leading-none text-white opacity-10"
                    style={{ backdropFilter: "blur(2.5px)", transform: "scaleY(2)" }}
                >
                    TANJIL
                </h1>
            </div>

            {/* Middle Layer: TANJIL AHMED */}
            <div className="absolute top-[-5%] left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center justify-center h-[45%] w-[100%]">
                <h2
                    className="text-white text-[10vw] font-extrabold text-center"
                    style={{ transform: "scaleY(1.5)" }}
                >
                    TANJIL AHMED
                </h2>

                {/* Social Icons */}
                <div className="flex space-x-4 mt-4 justify-end w-full pr-50">
                    <FaFacebookF className="text-white text-lg cursor-pointer hover:opacity-80" />
                    <FaInstagram className="text-white text-lg cursor-pointer hover:opacity-80" />
                    <FaLinkedinIn className="text-white text-lg cursor-pointer hover:opacity-80" />
                    <FaXTwitter className="text-white text-lg cursor-pointer hover:opacity-80" />
                </div>
            </div>

            {/* Front Layer: Image + Side Text */}
            <div className="absolute inset-0 flex items-end justify-center z-20">
                {/* Image */}
                <img
                    src={frontImg}
                    alt="Tanjil"
                    className="h-[80%] object-contain relative z-20"
                />

                {/* Left Text */}
                <div className="absolute left-45 top-1/2 -translate-y-1/2 w-[25%] text-sm uppercase leading-relaxed text-white font-medium z-30">
                    <p className="whitespace-pre-line ">
                        // I’M TANJIL, A CONNECTOR and passionate about
                    </p>
                    <p className="ml-6">
                        linking
                        people and ideas to create value.
                    </p>
                    <p>
                        Networking is at
                        the core of my work.
                    </p>
                </div>

                {/* Right Text */}
                <div className="absolute right-55 top-1/2 -translate-y-1/2 w-[25%] text-sm leading-relaxed text-white  z-30 text-right">
                    <p className="whitespace-pre-line mr-6">
                        // NAVIGATING THE SEAS OF{"\n"}
                    </p>
                    <p>
                        MARITIME EXCELLENCE
                    </p>
                </div>
            </div>

            {/* White Gradient Overlay at Bottom (to blend image into background) */}
            <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-white to-transparent z-30"></div>
        </section>
    );
}

export default Front;
