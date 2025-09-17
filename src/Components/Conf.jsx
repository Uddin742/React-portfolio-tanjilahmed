// src/components/Glimpse.jsx
import React from "react";

import firstBg from "../assets/waves_2.png";
import secondBg from "../assets/waves_1.png";

import Blog1 from "../assets/conf.png";
import Blog2 from "../assets/conf2.png";
import Blog3 from "../assets/conf3.png";

function Conf() {
    return (
        <section className="relative w-full">
            {/* First full-width background */}
            <div className="w-full max-h-[300px] overflow-hidden">
                <img src={firstBg} alt="First Background" className="w-full h-full object-cover" />
            </div>

            {/* Second full-width background overlapping the first */}
            <div className="relative -mt-24 w-full max-h-[750px] overflow-hidden">
                <img src={secondBg} alt="Second Background" className="w-full h-full object-cover" />

                {/* ---- Centered content forced on top ---- */}
                <div className="absolute inset-0 z-20 flex flex-col">
                    <div className="max-w-[1200px] mx-auto px-8 w-full">
                        {/* Heading + Button */}
                        <div className="flex items-center justify-between mb-8 mt-12">
                            <h2 className="text-3xl font-bold text-white uppercase">Conferences & Stages I’ve Joined</h2>

                            {/* ---- New Button Section ---- */}
                            <div className="relative z-20">
                                <div className="flex items-center rounded-full overflow-hidden bg-white shadow-lg">
                                    {/* Left "See All Updates" capsule */}
                                    <button className="bg-[#1B56FF] text-white px-6 py-4 rounded-full font-medium h-full">
                                        See All Updates
                                    </button>

                                    {/* Right arrow capsule */}
                                    <button className="bg-white px-4 py-3 flex items-center justify-center h-full">
                                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-white ">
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
                        </div>

                        {/* Row of three blog image cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="rounded-xl shadow-lg overflow-hidden">
                                <img src={Blog1} alt="Blog 1" className="w-full object-cover" />
                            </div>

                            <div className="rounded-xl shadow-lg overflow-hidden">
                                <img src={Blog2} alt="Blog 2" className="w-full object-cover" />
                            </div>

                            <div className="rounded-xl shadow-lg overflow-hidden">
                                <img src={Blog3} alt="Blog 3" className="w-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom white gradient */}
                <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-white to-transparent"></div>
            </div>
        </section>
    );
}

export default Conf;
