"use client";
import { useState } from "react";

const slides = [
    {
        title: "Complexion Perfection Starts Here",
        desc: "Discover your flawless look with Make Over foundation.",
        img: "/foundation.jpg",
    },
    {
        title: "Bold Lips, Bold You",
        desc: "Explore our long-lasting lipstick collection.",
        img: "/lipstick.jpg",
    },
    {
        title: "Perfect Finish Everyday",
        desc: "Get smooth skin with our powder products.",
        img: "/powder.jpg",
    },
];

export default function Hero() {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrent((prev) =>
        prev === 0 ? slides.length - 1 : prev - 1
        );
    };

    return (
        <section className="bg-gray-100 px-16 py-20 flex items-center justify-between relative">
        
        <div className="max-w-xl">
            <h1 className="text-5xl font-bold mb-6">
            {slides[current].title}
            </h1>
            <p className="text-gray-600 mb-6">
            {slides[current].desc}
            </p>
            <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition">
            Shop Now
            </button>
        </div>


        <div>
            <img
            src={slides[current].img}
            alt="product"
            className="w-[400px] object-contain"
            />
        </div>


        <button
            onClick={nextSlide}
            className="absolute right-5 top-1/2 -translate-y-1/2"
        >
            <img
            src="/arrow.png"
            alt="next"
            className="w-10 h-10 object-contain hover:scale-110 transition"
            />
        </button>

        <button
            onClick={prevSlide}
            className="absolute left-5 top-1/2 -translate-y-1/2"
        >
            <img
            src="/arrow.png"
            alt="prev"
            className="w-10 h-10 object-contain rotate-180 hover:scale-110 transition"
            />
        </button>

        </section>
    );
}