// src/components/Glimpse.jsx
import React from "react";

import firstBg from "../assets/waves_2.png";
import secondBg from "../assets/waves_1.png";

import CardImage1 from "../assets/ship.png";
import CardImage2 from "../assets/award.png";
import CardImage3 from "../assets/globe.png";
import CardImage4 from "../assets/chain.png";
import CardImage5 from "../assets/compass.png";

function Glimpse() {
    return (
        <section className="relative w-full">
            {/* First full-width background */}
            <div className="w-full max-h-[300px] overflow-hidden">
                <img src={firstBg} alt="First Background" className="w-full h-full object-cover" />
            </div>

            {/* Second full-width background overlapping the first */}
            <div className="relative -mt-24 w-full max-h-[900px] overflow-hidden">
                <img src={secondBg} alt="Second Background" className="w-full h-full object-cover" />

                {/* Top-right heading */}
                {/* <h2 className="absolute top-4 right- text-white font-bold text-2xl z-10 text-right">
                    A GLIMPSE OF THE WAVES I'VE MADE
                </h2> */}

                {/* Cards container */}
                <div className="absolute max-h-[800px]  inset-0 px-8 pt-20 pb-12 grid grid-cols-3 gap-6 max-w-[1200px] mx-auto justify-center  !mb-10">

                    <h2 className="absolute top-4 right-8 text-white font-bold text-2xl z-10 !text-right">
                        A GLIMPSE OF THE WAVES I'VE MADE
                    </h2>

                    {/* ---- First Row ---- */}
                    {/* Top-left image-only card */}
                    <div className="col-span-2 rounded-xl shadow-lg overflow-hidden h-85 max-w-[740px]">
                        <img src={CardImage1} alt="Card" className="w-full h-full object-cover" />
                    </div>

                    {/* Top-right formatted card */}
                    <div className="bg-white rounded-xl shadow-lg p-6 relative flex flex-col justify-between h-85 max-w-[440px]">
                        <h2 className="text-[60px] font-extrabold text-[#0032BF]" style={{ transform: "scaleY(2)" }}>25<sup>+</sup></h2>
                        <img src={CardImage3} alt="Small Image" className="absolute rounded-2xl top-0 right-0 w-16 h-16 object-contain" />
                        <div className="mt-auto">
                            <h4 className="text-sm font-semibold">Global Trade Routes Optimized</h4>
                            <p className="text-xs text-gray-600 mt-1">Delivered efficient, cost-saving logistics solutions worldwide.</p>
                        </div>
                    </div>

                    {/* ---- Second Row ---- */}
                    {/* Bottom-left formatted card */}
                    <div className="bg-white rounded-xl shadow-lg p-6 relative flex flex-col justify-between h-85 max-w-[440px]">
                        <h2 className="text-[60px] font-extrabold text-[#0032BF]" style={{ transform: "scaleY(2)" }}>300<sup>+</sup></h2>
                        <img src={CardImage4} alt="Small Image" className="absolute rounded-2xl top-0 right-0 w-16 h-16 object-contain" />
                        <div className="mt-auto">
                            <h4 className="text-sm font-semibold">Industry Partnerships Built</h4>
                            <p className="text-xs text-gray-600 mt-1">Our subscription-based design service gives you access to a dedicated team.</p>
                        </div>
                    </div>

                    {/* Bottom-middle image-only card */}
                    <div className="rounded-xl shadow-lg overflow-hidden h-85 max-w-[440px]">
                        <img src={CardImage2} alt="Card" className="w-full h-full object-cover" />
                    </div>

                    {/* Bottom-right formatted card */}
                    <div className="bg-white rounded-xl shadow-lg p-6 relative flex flex-col justify-between h-85 max-w-[440px]">
                        <h2 className="text-[60px] font-extrabold text-[#0032BF]" style={{ transform: "scaleY(2)" }}>15<sup>+</sup> <span className="text-[30px]">years</span></h2>
                        <img src={CardImage5} alt="Small Image" className="absolute rounded-2xl top-0 right-0 w-16 h-16 object-contain" />
                        <div className="mt-auto">
                            <h4 className="text-sm font-semibold">Leadership at Sea and Beyond</h4>
                            <p className="text-xs text-gray-600 mt-1">Proven expertise in operations, strategy, and entrepreneurship.</p>
                        </div>
                    </div>

                </div>

                {/* Bottom white gradient */}
                <div className="absolute bottom-0 w-full  h-16 bg-gradient-to-t from-white to-transparent"></div>

            </div>
        </section>
    );
}

export default Glimpse;
