// src/components/MyStory.jsx
import React from "react";
import { FaAnchor, FaBuilding, FaStar } from "react-icons/fa";
import { FaUsers } from "react-icons/fa6"; // 3 people icon
import storyImg from "../assets/storyimg_1.jpg"; // replace with actual image
import worldMap from "../assets/world_map_1.png"; // replace with actual map silhouette
import { FaRegCircle } from "react-icons/fa";

import NietzscheLogo from "../assets/nietzsche.png";
import FocalPointLogo from "../assets/focalpoint.png";
import CommandRLogo from "../assets/commandr.png";
import GlobalBankLogo from "../assets/globalbank.png";
import AltShiftLogo from "../assets/altshift.png";
import BoltshiftLogo from "../assets/boltshift.png";
import LuminousLogo from "../assets/luminous.png";

function MyStory() {

    const brands = [
        { name: "Nietzsche", logo: NietzscheLogo },
        { name: "FocalPoint", logo: FocalPointLogo },
        { name: "Command+R", logo: CommandRLogo },
        { name: "GlobalBank", logo: GlobalBankLogo },
        { name: "Alt+Shift", logo: AltShiftLogo },
        { name: "Boltshift", logo: BoltshiftLogo },
        { name: "Luminous", logo: LuminousLogo },
    ];

    return (
        <section className="relative w-full bg-white py-8  overflow-hidden">
            {/* Top Heading Row */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 mb-35 max-w-6xl mx-auto">
                {/* Left Heading */}
                <h2 className="text-5xl font-extrabold text-[#003EEE]">
                    MY STORY
                </h2>

                {/* Right Description */}
                <p className="!text-[#333333] w-[700px] leading-relaxed">
                    From growing up at sea with my father, a respected Master Mariner,
                    to leading Interport Group today, my journey has always been anchored
                    in the maritime industry. I am passionate about connecting people,
                    fostering innovation, and driving ethical, efficient shipping practices.
                </p>
            </div>

            {/* Main Content with World Map Background */}
            <div className="relative w-full">
                {/* Background World Map */}
                <div className="absolute w-full inset-0 flex items-center justify-center z-0">
                    <img
                        src={worldMap}
                        alt="World Map"
                        className="w-screen object-contain"
                    />
                </div>

                {/* Image + Four Sections */}
                <div className="relative z-10 flex items-center justify-center">
                    {/* Center Image */}
                    <div className="relative">
                        <img
                            src={storyImg}
                            alt="My Story"
                            className="w-[350px] h-[550px] object-cover bg-transparent rounded-2xl  z-10"
                        />



                        {/* Top-Left Section */}
                        <div className="absolute top-0 -left-64 w-60 text-right">
                            <div className="flex items-center justify-end space-x-3 mb-3">
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#0AAAFF] to-[#0069A1]">
                                    <FaAnchor className="text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-[#003EEE]">
                                    MARITIME LEGACY
                                </h3>
                            </div>
                            <p className="text-[#333333] text-sm leading-relaxed">
                                20+ years of Maritime Heritage. Carrying forward the legacy of my father, Capt. MAK,
                                through leadership at Interport Group.
                            </p>
                        </div>

                        {/* Bottom-Left Section */}
                        <div className="absolute bottom-0 -left-[320px] w-64 text-left">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-lg uppercase font-bold text-[#003EEE]">
                                    Industry Leadership
                                </h3>
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#B780FF] to-[#7713FB] ml-3">
                                    <FaBuilding className="text-white" />
                                </div>
                            </div>
                            <p className="text-[#333333] text-sm leading-relaxed">
                                Serving as Director of BSAA, Standing Committee Member at FBCCI, and part of MACN Bangladesh.
                            </p>
                        </div>

                        {/* Top-Right Section */}
                        <div className="absolute top-0 -right-75 w-70 text-left">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-lg font-bold text-[#003EEE]">
                                    YOUTH EMPOWERMENT
                                </h3>
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#00F895] to-[#00A261] ml-3">
                                    <FaUsers className="text-white" />
                                </div>
                            </div>
                            <p className="text-[#333333] text-sm leading-relaxed">
                                Founder of YoungShip Bangladesh. Mentoring and empowering the next generation of maritime professionals.
                            </p>
                        </div>

                        {/* Bottom-Right Section */}
                        <div className="absolute bottom-0 -right-[320px] w-64 text-right">
                            <div className="flex items-center justify-end space-x-3 mb-3">
                                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-[#FFB27D] to-[#EE6100]">
                                    <FaStar className="text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-[#003EEE]">
                                    BEYOND WORK
                                </h3>
                            </div>
                            <p className="text-[#333333] text-sm leading-relaxed">
                                A love for football and music nurtures creativity and balance in life and work.
                            </p>
                        </div>




                    </div>

                </div>





                {/* ---- New Button Section ---- */}
                <div className="w-full flex justify-center relative z-20 mt-8">
                    <div className="flex items-center rounded-full overflow-hidden bg-[#003EEE] shadow-lg">
                        {/* Left "My Journey" capsule */}
                        <button className="bg-[#1B56FF] text-white px-6 py-3 rounded-full font-medium h-full">
                            My Journey
                        </button>

                        {/* Right arrow capsule */}
                        <button className="bg-[#003EEE] px-4 py-3 flex items-center justify-center h-full">
                            <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-white">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 text-black"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M17 7l-10 10m0-10h10v10"
                                    />
                                </svg>
                            </span>
                        </button>
                    </div>
                </div>


                {/* Slider */}
                <div className="relative w-full overflow-hidden mt-12">
                    {/* Left & Right fade */}
                    <div className="absolute left-0 top-0 h-full w-32 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none"></div>
                    <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none"></div>

                    {/* Marquee */}
                    <div className="flex animate-marquee whitespace-nowrap !bg-transparent">
                        {[...brands, ...brands].map((brand, index) => (
                            <div
                                key={index}
                                className={`flex items-center space-x-3 flex-shrink-0 px-4 py-3  transition ${brand.name === "GlobalBank"
                                    ? "bg-transparent text-[#333333]"
                                    : "bg-transparent text-[#333333]"
                                    }`}
                                style={{ width: `calc((100% / 7) - 12px)` }} // 7 cards + 12px gap
                            >
                                <img
                                    src={brand.logo}
                                    alt={brand.name}
                                    className={`w-6 h-6 object-contain ${brand.name === "GlobalBank" ? "filter brightness-0" : ""
                                        }`}
                                />
                                <span className="font-medium">{brand.name}</span>
                            </div>
                        ))}
                    </div>
                </div>



            </div>
        </section>
    );
}

export default MyStory;
