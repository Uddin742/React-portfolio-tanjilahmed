
import React from "react";

import CollabBg from "../assets/collab.png";   // Top background image
import CollabBottom from "../assets/collab1.png"; // Bottom image inside container

function Collabs() {
    return (
        <section className="relative w-full bg-white py-16">
            <div className="max-w-[1200px] mx-auto px-8">
                {/* Background picture container */}
                <div className="relative w-full h-[500px]">
                    <img
                        src={CollabBg}
                        alt="Background"
                        className="w-full h-full object-cover rounded-2xl"
                    />

                    {/* Overlay content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                        <h2 className="text-4xl font-bold text-white"> COLLABORATE WITH ME</h2>
                        <p className="text-white mt-3 text-lg">
                            Connecting ideas, people, and ventures for lasting impact.
                        </p>

                        {/* Button */}
                        <div className="mt-6">
                            <div className="flex items-center rounded-full overflow-hidden bg-white shadow-lg">
                                <button className="bg-[#1B56FF] text-white px-6 py-4 rounded-full font-medium h-full">
                                    Reach out to me
                                </button>
                                <button className="bg-white px-4 py-3 flex items-center justify-center">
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
                    </div>

                    {/* Bottom image inside the container */}
                    <div className="absolute bottom-0 left-0 w-full">
                        <img
                            src={CollabBottom}
                            alt="Bottom Overlay"
                            className="w-full object-cover rounded-b-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Collabs;
